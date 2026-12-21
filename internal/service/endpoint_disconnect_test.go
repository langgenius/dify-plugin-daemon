package service

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/alicebob/miniredis/v2"
	"github.com/alicebob/miniredis/v2/server"
	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"

	"github.com/langgenius/dify-plugin-daemon/internal/core/dify_invocation"
	"github.com/langgenius/dify-plugin-daemon/internal/core/dify_invocation/mock"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/access_types"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/backwards_invocation/transaction"
	"github.com/langgenius/dify-plugin-daemon/internal/core/serverless_runtime"
	"github.com/langgenius/dify-plugin-daemon/internal/core/session_manager"
	"github.com/langgenius/dify-plugin-daemon/internal/types/app"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/requests"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/cache"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/routine"
)

const (
	sseHeaders = `{"status":200,"headers":{"content-type":"text/event-stream; charset=utf-8"}}`
	sseData    = `{"result":"646174613a20310a0a"}` // data: 1\n\n
)

type brokenEndpointWriter struct{ gin.ResponseWriter }

func (brokenEndpointWriter) Write([]byte) (int, error) { return 0, io.ErrClosedPipe }

// Use real HTTP connections on both sides of the daemon. The test controls
// individual Lambda frames, including long pauses with no response body.
type endpointStreamTest struct {
	redis          *miniredis.Miniredis
	session        *session_manager.Session
	httpCtx        context.Context
	cancel         context.CancelFunc
	frames         chan string
	flushed        chan struct{}
	lambdaCanceled chan struct{}
	response       chan *http.Response
	done           chan struct{}
	status         int
}

func startEndpointStream(t *testing.T, method, path string, policy plugin_entities.EndpointDisconnectPolicy, failWrite bool) *endpointStreamTest {
	t.Helper()
	routine.InitPool(16)
	h := &endpointStreamTest{
		redis:  miniredis.RunT(t),
		frames: make(chan string), flushed: make(chan struct{}, 1),
		lambdaCanceled: make(chan struct{}), response: make(chan *http.Response, 1), done: make(chan struct{}),
	}
	require.NoError(t, cache.InitRedisClient(h.redis.Addr(), cache.RedisCredentials{}, false, 0, nil))
	t.Cleanup(func() { _ = cache.Close() })
	ids := make(chan string, 1)
	stop := make(chan struct{})
	lambda := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		_, _ = io.Copy(io.Discard, r.Body)
		id := r.Header.Get("Dify-Plugin-Session-ID")
		ids <- id
		w.Header().Set("x-amzn-RequestId", "aws-test-id")
		w.(http.Flusher).Flush()
		for {
			select {
			case <-stop:
				return
			case <-r.Context().Done():
				close(h.lambdaCanceled)
				return
			case frame, ok := <-h.frames:
				if !ok {
					fmt.Fprintf(w, `{"session_id":%q,"event":"session","data":{"type":"end","data":{}}}`+"\n", id)
					return
				}
				fmt.Fprintf(w, `{"session_id":%q,"event":"session","data":{"type":"stream","data":%s}}`+"\n", id, frame)
				w.(http.Flusher).Flush()
				h.flushed <- struct{}{}
			}
		}
	}))
	t.Cleanup(lambda.Close)

	cfg := &app.Config{PluginMaxExecutionTimeout: 15, EndpointCancelGETSSEOnDisconnect: true}
	runtime := &serverless_runtime.ServerlessPluginRuntime{
		Client: lambda.Client(), LambdaURL: lambda.URL, MaxRequestBytes: 1 << 20,
		RuntimeBufferSize: 1024, RuntimeMaxBufferSize: 1 << 20,
	}
	runtime.InnerChecksum = endpointPlugin.Checksum()
	runtime.Config.Author, runtime.Config.Name, runtime.Config.Version = "author", "plugin", "1.0.0"
	runtime.Config.Endpoint = &plugin_entities.EndpointProviderDeclaration{Endpoints: []plugin_entities.EndpointDeclaration{
		{Path: path, Method: plugin_entities.EndpointMethod(method), OnClientDisconnect: policy},
	}}
	router := gin.New()
	started := make(chan struct{})
	router.Handle(method, path, func(c *gin.Context) {
		h.httpCtx = c.Request.Context()
		close(started)
		if failWrite {
			c.Writer = brokenEndpointWriter{c.Writer}
		}
		serveEndpointSession(c, cfg, path, runtime, session_manager.NewSessionPayload{
			PluginUniqueIdentifier: endpointPlugin, Declaration: runtime.Configuration(),
			InvokeFrom:          access_types.PLUGIN_ACCESS_TYPE_ENDPOINT,
			Action:              access_types.PLUGIN_ACCESS_ACTION_INVOKE_ENDPOINT,
			BackwardsInvocation: mock.NewMockedDifyInvocation(),
		}, &requests.RequestInvokeEndpoint{})
		h.status = c.Writer.Status()
		close(h.done) // skipped if the handler panics
	})
	daemon := httptest.NewServer(router)
	clientCtx, cancel := context.WithCancel(context.Background())
	h.cancel = cancel
	t.Cleanup(func() { cancel(); close(stop); daemon.Close() })
	request, err := http.NewRequestWithContext(clientCtx, method, daemon.URL+path, nil)
	require.NoError(t, err)
	go func() {
		response, _ := daemon.Client().Do(request)
		h.response <- response
	}()
	select {
	case id := <-ids:
		<-started
		h.session, err = session_manager.GetSession(id)
		require.NoError(t, err)
	case <-time.After(3 * time.Second):
		t.Fatal("Lambda was not invoked")
	}
	return h
}

func (h *endpointStreamTest) send(t *testing.T, frame string) {
	t.Helper()
	select {
	case h.frames <- frame:
	case <-time.After(time.Second):
		t.Fatal("Lambda stopped reading frames")
	}
	awaitEndpointResponse(t, h.flushed)
}

func (h *endpointStreamTest) body(t *testing.T) io.ReadCloser {
	t.Helper()
	select {
	case r := <-h.response:
		require.NotNil(t, r)
		require.Equal(t, 200, r.StatusCode)
		t.Cleanup(func() { _ = r.Body.Close() })
		return r.Body
	case <-time.After(3 * time.Second):
		t.Fatal("no response")
		return nil
	}
}

func (h *endpointStreamTest) readFirst(t *testing.T) {
	t.Helper()
	h.send(t, sseHeaders)
	h.send(t, sseData)
	buf := make([]byte, len("data: 1\n\n"))
	_, err := io.ReadFull(h.body(t), buf)
	require.NoError(t, err)
	require.Equal(t, "data: 1\n\n", string(buf))
}

func (h *endpointStreamTest) assertCanceled(t *testing.T) {
	t.Helper()
	awaitEndpointResponse(t, h.session.RequestContext().Done())
	require.ErrorIs(t, h.session.RequestContext().Err(), context.Canceled)
	awaitEndpointResponse(t, h.lambdaCanceled)
	awaitEndpointResponse(t, h.done)
	require.NotEqual(t, http.StatusInternalServerError, h.status)
	_, err := session_manager.GetSession(h.session.ID)
	require.ErrorIs(t, err, cache.ErrNotFound)
}

func TestEndpointServerlessDisconnectInvalidatesStorageSession(t *testing.T) {
	h := startEndpointStream(t, "GET", "/sse", "", false)
	h.readFirst(t)
	key := session_manager.SessionCacheKey(h.session.ID)
	cached, err := cache.Get[session_manager.Session](key)
	require.NoError(t, err)
	require.Equal(t, h.session.ID, cached.ID)
	var deletes atomic.Int32
	h.redis.Server().SetPreHook(func(peer *server.Peer, cmd string, args ...string) bool {
		if strings.EqualFold(cmd, "del") && deletes.Add(1) == 1 {
			peer.WriteError("ERR transient delete failure")
			return true
		}
		return false
	})
	h.cancel()
	h.assertCanceled(t)
	require.EqualValues(t, 2, deletes.Load())
	_, err = cache.Get[session_manager.Session](key)
	require.ErrorIs(t, err, cache.ErrNotFound)

	body := fmt.Sprintf(`{"session_id":%q,"event":"session","data":{"type":"invoke","data":{"backwards_request_id":"poll","type":"storage","request":{"opt":"exist","key":"mcp"}}}}`, h.session.ID)
	recorder := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(recorder)
	c.Request = httptest.NewRequest(http.MethodPost, "/backwards-invocation/transaction", strings.NewReader(body))
	transaction.NewServerlessTransactionHandler(time.Second).Handle(c, h.session.ID)
	require.Equal(t, 400, recorder.Code)
	var result struct {
		ID   string `json:"backwards_request_id"`
		Data struct {
			ErrorType string `json:"error_type"`
		} `json:"data"`
	}
	require.NoError(t, json.Unmarshal(recorder.Body.Bytes(), &result))
	require.Equal(t, "poll", result.ID)
	require.Equal(t, "SessionNotFound", result.Data.ErrorType)
}

func TestEndpointDisconnectBeforeFirstChunk(t *testing.T) {
	t.Run("headers first", func(t *testing.T) {
		h := startEndpointStream(t, "GET", "/sse", "", false)
		h.send(t, sseHeaders)
		h.cancel()
		h.assertCanceled(t)
	})
	t.Run("disconnect first", func(t *testing.T) {
		h := startEndpointStream(t, "GET", "/sse", "", false)
		h.cancel()
		awaitEndpointResponse(t, h.httpCtx.Done())
		require.NoError(t, h.session.RequestContext().Err())
		h.send(t, sseHeaders)
		h.assertCanceled(t)
	})
	t.Run("explicit cancel without headers", func(t *testing.T) {
		h := startEndpointStream(t, "GET", "/sse", "cancel", false)
		h.cancel()
		h.assertCanceled(t)
	})
	t.Run("failed write", func(t *testing.T) {
		h := startEndpointStream(t, "GET", "/sse", "", true)
		h.send(t, sseHeaders)
		h.send(t, sseData)
		h.assertCanceled(t)
	})
}

func TestEndpointAlreadyDisconnectedSkipsInvocation(t *testing.T) {
	redis := miniredis.RunT(t)
	require.NoError(t, cache.InitRedisClient(redis.Addr(), cache.RedisCredentials{}, false, 0, nil))
	t.Cleanup(func() { _ = cache.Close() })
	before := redis.CommandCount()
	c, _ := gin.CreateTestContext(httptest.NewRecorder())
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	c.Request = httptest.NewRequestWithContext(ctx, "GET", "/sse", nil)
	config := &app.Config{PluginMaxExecutionTimeout: 15}
	require.NoError(t, config.EndpointDisconnectPolicyOverrides.Decode(`[{"plugin_id":"author/plugin","method":"GET","path":"/sse","policy":"cancel"}]`))
	serveEndpointSession(c, config, "/sse", nil, session_manager.NewSessionPayload{
		PluginUniqueIdentifier: endpointPlugin,
		Declaration:            &plugin_entities.PluginDeclaration{Endpoint: &plugin_entities.EndpointProviderDeclaration{}},
	}, &requests.RequestInvokeEndpoint{})
	require.False(t, c.Writer.Written())
	require.Equal(t, 200, c.Writer.Status())
	require.Equal(t, before, redis.CommandCount(), "no session was created")
}

func TestEndpointConflictingHeadersKeepSession(t *testing.T) {
	h := startEndpointStream(t, "GET", "/sse", "", false)
	h.send(t, sseHeaders)
	h.send(t, `{"headers":{"Content-Type":"text/plain"},"result":"41"}`)
	data := make([]byte, 1)
	_, err := io.ReadFull(h.body(t), data)
	require.NoError(t, err)
	h.cancel()
	awaitEndpointResponse(t, h.httpCtx.Done())
	h.send(t, sseData)
	require.NoError(t, h.session.RequestContext().Err())
	close(h.frames)
	awaitEndpointResponse(t, h.done)
}

func TestEndpointDisconnectKeepsBackwardsInvocationAlive(t *testing.T) {
	for _, tc := range []struct {
		method, path string
		policy       plugin_entities.EndpointDisconnectPolicy
	}{
		{"POST", "/webhook", ""},
		{"POST", "/messages/", ""},
		{"POST", "/mcp", ""},
		{"GET", "/sse", "continue"},
	} {
		t.Run(tc.method+tc.path, func(t *testing.T) {
			h := startEndpointStream(t, tc.method, tc.path, tc.policy, false)
			if tc.path == "/webhook" {
				time.Sleep(20 * time.Millisecond)
			} else {
				h.readFirst(t)
			}
			h.cancel()
			awaitEndpointResponse(t, h.httpCtx.Done())
			if tc.path == "/webhook" {
				result, err := h.session.BackwardsInvocation().InvokeApp(&dify_invocation.InvokeAppRequest{})
				require.NoError(t, err)
				ended := false
				for result.Next() {
					event, err := result.Read()
					require.NoError(t, err)
					ended = ended || event["event"] == "message_end"
				}
				require.True(t, ended)
				h.send(t, `{"status":200,"headers":{"Content-Type":"text/plain"},"result":"6f6b"}`)
			}
			h.send(t, sseData)
			session, err := session_manager.GetSession(h.session.ID)
			require.NoError(t, err)
			require.Same(t, h.session, session)
			require.NoError(t, h.session.RequestContext().Err())
			close(h.frames)
			awaitEndpointResponse(t, h.done)
			require.Equal(t, http.StatusOK, h.status)
		})
	}
}

func TestEndpointActiveSSEDeliversAllEvents(t *testing.T) {
	h := startEndpointStream(t, "GET", "/sse", "", false)
	h.send(t, sseHeaders)
	for range 300 {
		h.send(t, sseData)
	}
	close(h.frames)
	data, err := io.ReadAll(h.body(t))
	require.NoError(t, err)
	require.Equal(t, strings.Repeat("data: 1\n\n", 300), string(data))
	awaitEndpointResponse(t, h.done)
}
