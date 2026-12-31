# Dify Plugin Daemon

## Overview

Dify Plugin Daemon is a service that manages the lifecycle of plugins. It's responsible for 3 types of runtimes:

1. Local runtime: runs on the same machine as the Dify server.
2. Debug runtime: listens to a port to wait for a debugging plugin to connect.
3. Serverless runtime: runs on a serverless platform such as AWS Lambda.

Dify api server will communicate with the daemon to get all the status of plugins like which plugin was installed to which workspace, and receive requests from Dify api server to invoke a plugin like a serverless function.

All requests from Dify api based on HTTP protocol, but depends on the runtime type, the daemon will forward the request to the corresponding runtime in different ways.

- For local runtime, daemon will start plugin as the subprocess and communicate with the plugin via STDIN/STDOUT.
- For debug runtime, daemon wait for a plugin to connect and communicate in full-duplex way, it's TCP based.
- For serverless runtime, plugin will be packaged to a third-party service like AWS Lambda and then be invoked by the daemon via HTTP protocol. You may refer to [SRI Docs](./docs/runtime/sri.md) for more detailed information.

For more detailed introduction about Dify plugin, please refer to our docs [https://docs.dify.ai/plugins/introduction](https://docs.dify.ai/plugins/introduction).

## CLI

A CLI tool is provided for plugin development on local environment.

- Install via `brew`

Both Linux and MacOS on either arm64 or amd64 architecture are supported.

1. Tapping the [Homebrew tap for Dify CLI](https://github.com/langgenius/homebrew-dify)
2. Install Dify cli with brew

```bash
brew tap langgenius/dify
brew install dify
```

- Install with the binary file

Download the binary file from the assets' list in [the release page](https://github.com/langgenius/dify-plugin-daemon/releases).

## Development

### Run daemon

Firstly copy the `.env.example` file to `.env` and set the correct environment variables like `DB_HOST` etc.

```bash
cp .env.example .env
```

Run the daemon with the following command. It uses `godotenv` to load environment variables from the `.env` file.

```bash
go run github.com/joho/godotenv/cmd/godotenv@latest -f .env go run cmd/server/main.go
```

If you were using a non-AWS S3 storage before version 0.1.2, you need to manually set the S3_USE_AWS environment variable to false in the .env file.

Attention that the `PYTHON_INTERPRETER_PATH` is the path to the python interpreter, please specify the correct path according to your python installation and make sure the python version is 3.11 or higher, as dify-plugin-sdk requires.

We recommend you to use `vscode` to debug the daemon,  and a `launch.json` file is provided in the `.vscode` directory.


### Run db migration

```bash
go run ./cmd/commandline/ migrate
```

### Python environment
#### UV
Daemon uses `uv` to manage the dependencies of plugins, before you start the daemon, you need to install [uv](https://github.com/astral-sh/uv) by yourself. 

#### Interpreter
There is a possibility that you have multiple python versions installed on your machine, a variable `PYTHON_INTERPRETER_PATH` is provided to specify the python interpreter path for you.

## Deployment

Currently, the daemon only supports Linux and MacOS, lots of adaptions are needed for Windows, feel free to contribute if you need it.

### Docker

> **NOTE:** Since the daemon depends on a shared `cwd` directory for running plugins, it's not recommended to use network-based volumes or bind mounts from outside the host machine. This could result in poor performance, such as plugins not launching in a timely manner.

uses docker volume to share the directory with the host machine, it's better for performance.

### Kubernetes

For now, Daemon community edition does not support smoothly scale out with the number of replicas, If you are interested in this feature, please contact us. we have a more production-ready version for enterprise users.

### Local plugin runtime proxy

`HTTP_PROXY`, `HTTPS_PROXY`, and `NO_PROXY` configure the daemon and `uv` dependency installation. Local plugin subprocesses do not inherit these settings. Configure their outbound proxy separately in the daemon's environment:

- `PLUGIN_RUNTIME_HTTP_PROXY` sets `HTTP_PROXY` and `http_proxy` in the plugin subprocess.
- `PLUGIN_RUNTIME_HTTPS_PROXY` sets `HTTPS_PROXY` and `https_proxy` in the plugin subprocess.
- `PLUGIN_RUNTIME_NO_PROXY` sets `NO_PROXY` and `no_proxy` in the plugin subprocess.

Each setting applies independently. If a runtime setting is empty or unset, the corresponding proxy variables are not passed to the subprocess. If your deployment relied on the daemon's proxy settings for plugin traffic, set the corresponding `PLUGIN_RUNTIME_*` variables explicitly. Keep the daemon settings if the daemon or `uv` still needs them.

### Redis namespacing

Enterprise deployments often share Redis across multiple systems or subsystems. The
daemon supports a global Redis prefix via `REDIS_KEY_PREFIX`.

- Default value: `plugin_daemon`
- Applies to Redis keys and pub/sub channels used by the daemon
- Safe for Redis Cluster logical keys that already use hash tags such as
  `{remote:key:manager}`
- Changing the prefix changes the active namespace; existing cache and coordination
  data under the old prefix is not migrated automatically

### Plugin execution timeout

If an Agent node reports `plugin execution exceeded PLUGIN_MAX_EXECUTION_TIMEOUT (600s)`,
check `PLUGIN_MAX_EXECUTION_TIMEOUT` on the daemon. The default is 600 seconds.
All iterations of one strategy run share that time, including model and tool
calls. Receiving another chunk does not restart the timer.

An error with `phase=first_response`, `phase=read_idle` or `phase=total` and
`timeout_ms` points to a [backwards LLM invocation](docs/backwards-llm-timeouts.md).
Those settings are in milliseconds and apply to one model call.

### Endpoint disconnect policy

When an HTTP client disconnects, `cancel` stops the endpoint session and `continue` lets it run within the existing execution deadline.

The daemon applies the first matching rule:

1. `ENDPOINT_DISCONNECT_POLICY_OVERRIDES`: an optional JSON array of rules matching the plugin, HTTP method, and exact path relative to the endpoint hook. Each rule specifies either `plugin_id` or `plugin_unique_identifier`, plus `method`, `path`, and `policy` (`continue` or `cancel`). A matching `plugin_unique_identifier` rule takes precedence over a `plugin_id` rule. For example: `[{"plugin_id":"author/plugin","method":"GET","path":"/sse","policy":"cancel"}]`.
2. The optional `on_client_disconnect` field (`continue` or `cancel`) on a uniquely matching static route in the plugin's endpoint declaration. If a dynamic route could also match, the daemon skips this rule.
3. `ENDPOINT_CANCEL_GET_SSE_ON_DISCONNECT` (default: `true`): cancel a `GET` request with no non-empty `Last-Event-ID` header when the endpoint responds with HTTP `200` and `Content-Type: text/event-stream`. Set it to `false` to disable this rule without affecting explicit overrides or declarations.
4. Otherwise, continue the session. This includes `POST` webhooks and `POST` SSE requests unless an explicit rule applies.

### Security audit logs

The daemon writes security audit events as JSON to its regular log output, even when diagnostic logs use text format or the diagnostic log level is above `INFO`. Audit records cover instrumented plugin actions, Lambda dispatch and retry attempts, package uploads, install and upgrade tasks, and backwards invocations.

Use `trace_id` and `span_id` to correlate audit records with OpenTelemetry spans when available. The event name is in `message`, and fields such as `stage`, `outcome`, `error_class`, and `duration_ms` are under `attributes`. For Lambda retries, group records by `invocation_id` and distinguish individual attempts by `attempt_id`. An attempt's HTTP success does not imply that the plugin stream completed successfully; check the dispatch record's `stream_outcome`.

Audit records use allowlisted metadata rather than raw request or response payloads, package contents, or raw errors.

## HTTP Error Responses (unreleased)

Responses produced by `InternalServerError` now use the fixed message `Internal Server Error` across invocation, management, and cluster forwarding APIs.
The HTTP status, response code, error type, and JSON structure are preserved. Diagnostic logs can retain original errors and stack traces, but some failures, such as serverless transport failures, are logged with an error class rather than the raw error.
Clients must use status and error codes instead of matching internal exception text.

Endpoint stream failures return a generic HTTP 500 before response headers are sent.
After headers are sent, the daemon interrupts the response without appending an error message, including through other daemon nodes.
Clients must handle response-body read errors and discard incomplete results.
Explicit HTTP responses returned by plugins retain their status, headers, and body.
Webhook plugins can still finish backwards invocations after the HTTP client disconnects, within the existing execution deadline, unless the [endpoint disconnect policy](#endpoint-disconnect-policy) specifies cancellation.

Deploy this fix to every daemon node, then rebuild and deploy plugins with the [SDK HTTP error fix](https://github.com/langgenius/dify-plugin-sdks/issues/398) in SDK 0.11.0 (unreleased).
Both updates are required: older SDKs can include exception details in otherwise ordinary plugin responses.

## Documentation

- [Backwards LLM invocation timeouts](docs/backwards-llm-timeouts.md)

### Development Guide

For developers working on this codebase, see our comprehensive development documentation:

- **[CLAUDE.md](CLAUDE.md)** - Main development guide with architecture, code style, and setup
- **[Database Operations](docs/claude/database.md)** - Query builder patterns, models, and transactions
- **[Cache Operations](docs/claude/cache.md)** - Redis caching, pub/sub, and distributed locks
- **[Stream Operations](docs/claude/stream.md)** - Async streaming patterns and SSE handling
- **[Generic Types](docs/claude/generics.md)** - Type-safe patterns used throughout the codebase
- **[HTTP Requests](docs/claude/http-requests.md)** - HTTP client utilities and request handling

### Runtime Documentation

- **[SRI Docs](docs/runtime/sri.md)** - Serverless Runtime Interface documentation


## Recommend env config

```shell
PYTHON_COMPILE_ALL_EXTRA_ARGS="-x \.venv"
```

Using PYTHON_COMPILE_ALL_EXTRA_ARGS="-x \.venv" prevents compileall from compiling files within the virtual environment, which reduces CPU usage during plugin initialization.

```shell
PLUGIN_IGNORE_UV_LOCK=true
PIP_MIRROR_AUTO_DETECT=true
PIP_MIRROR_URL=
```

Setting PLUGIN_IGNORE_UV_LOCK=true allows uv to ignore the uv.lock file and use the selected PyPI mirror for dependency resolution.

PIP_MIRROR_AUTO_DETECT is enabled by default. When enabled, the daemon probes official PyPI and each candidate mirror in parallel at startup, then selects the fastest candidate. If official PyPI responds faster than all candidates, no mirror is used.

PIP_MIRROR_URL manually specifies the PyPI mirror. When it is set, it takes precedence over auto-detection.

PIP_MIRROR_CANDIDATES is an optional comma-separated list of mirror URLs to probe. When unset, the built-in defaults (`https://mirrors.aliyun.com/pypi/simple/` and `https://pypi.tuna.tsinghua.edu.cn/simple/`) are used.

## Benchmark

Refer to [Benchmark](https://langgenius.github.io/dify-plugin-daemon/benchmark-data/)

## LICENSE

Dify Plugin Daemon is released under the [Apache-2.0 license](LICENSE).
