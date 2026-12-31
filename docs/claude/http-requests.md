# HTTP Requests

The codebase provides utilities for HTTP operations (`internal/utils/http_requests/`).

**Related Documentation:**
- [Stream Operations](stream.md) - Stream handling for HTTP responses
- [Generic Types](generics.md) - Type-safe HTTP parsing
- [Database Operations](database.md) - HTTP-based backwards invocation to Dify API

## Basic Requests

```go
// JSON request with typed response
resp, err := http_requests.RequestAndParse[ResponseType](
    client,
    "https://api.example.com/endpoint",
    "POST",
    http_requests.HttpHeader(map[string]string{
        "Authorization": "Bearer token",
    }),
    http_requests.HttpPayloadJson(map[string]any{
        "key": "value",
    }),
    http_requests.HttpWriteTimeout(30),
    http_requests.HttpReadTimeout(60),
)
```

## Stream Responses

Returns a [Stream](stream.md) for SSE or chunked responses:

```go
// For SSE or chunked responses
stream, err := http_requests.RequestAndParseStream[ChunkType](
    client,
    url,
    "GET",
    http_requests.HttpUsingLengthPrefixed(true),
)

for stream.Next() {
    chunk, err := stream.Read()
    // Process chunk
}
```

When the stream buffer is full, the producer waits for space instead of dropping frames. Closing the stream or reaching a read timeout interrupts the wait.

Use `RequestAndMapStream` to transform each decoded frame before it enters the stream buffer. If the mapping function returns an error, the consumer receives that error after reading the queued frames.

## HTTP Client Setup

```go
client := &http.Client{
    Transport: &http.Transport{
        Dial: (&net.Dialer{
            Timeout:   5 * time.Second,
            KeepAlive: 120 * time.Second,
        }).Dial,
        IdleConnTimeout: 120 * time.Second,
    },
}
```

## Request Options

### Headers and Parameters
```go
HttpHeader(map[string]string)     // Set headers
HttpParams(map[string]string)     // Query parameters
HttpDirectReferer()                // Set referer to request URL
```

### Payload Types
```go
HttpPayloadJson(any)               // JSON body
HttpPayloadText(string)            // Plain text
HttpPayloadMultipart(files, data)  // Multipart form
HttpPayloadReader(io.ReadCloser)   // Custom reader
```

### Timeouts
```go
HttpWriteTimeout(seconds)          // Write timeout
HttpReadTimeout(seconds)           // Read timeout (legacy fixed budget)
HttpStreamTimeouts(timeouts)       // Streaming timeout policy (opt-in)
```

For streaming APIs, `HttpStreamTimeouts` provides fine-grained timeout control as an opt-in alternative to the legacy `HttpReadTimeout` behavior:

```go
// Separate budgets for different phases of streaming
http_requests.HttpStreamTimeouts(http_requests.StreamTimeouts{
    FirstResponse: 600 * time.Second,  // Time to first decoded frame
    ReadIdle:      240 * time.Second,  // Max inactivity between reads
    Total:         600 * time.Second,  // Overall request budget
})
```

**When to use HttpStreamTimeouts:**
- Long-running LLM streaming calls where you need to distinguish network issues (idle timeout) from legitimately slow responses
- Scenarios where the legacy fixed read deadline prematurely closes slow but active streams

**When to use HttpReadTimeout:**
- Non-streaming requests
- Backward compatibility (when `HttpStreamTimeouts` is not set, `HttpReadTimeout` behavior is preserved)
- Simple timeout requirements that don't need separate phase budgets

The `StreamTimeouts` policy separates three independent budgets:
- **FirstResponse**: Time to wait for the first response byte/frame (ends at first decoded frame, not first LLM token)
- **IdleTimeout**: Maximum time between successive read operations (resets on incoming bytes or frames)
- **TotalTimeout**: Overall time budget for the entire stream (includes connection, headers, and body)

Caller cancellation and earlier parent deadlines remain effective. See [`stream_timeouts.go`](https://github.com/langgenius/dify-plugin-daemon/blob/main/pkg/utils/http_requests/stream_timeouts.go) for implementation details.

### Special Options
```go
HttpUsingLengthPrefixed(bool)      // For length-prefixed protocols
```

## Backwards Invocation Example

From `internal/core/dify_invocation/real/`:

```go
func Request[T any](i *RealBackwardsInvocation, method, path string, options ...HttpOptions) (*T, error) {
    options = append(options,
        HttpHeader(map[string]string{
            "X-Inner-Api-Key": i.difyInnerApiKey,
        }),
        HttpWriteTimeout(i.writeTimeout),
        HttpReadTimeout(i.readTimeout),
    )
    
    req, err := http_requests.RequestAndParse[BaseResponse[T]](
        i.client,
        i.difyPath(path),
        method,
        options...,
    )
    
    if err != nil {
        return nil, err
    }
    
    return req.Data, nil
}
```