package transaction

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http/httptest"
	"sync"
	"sync/atomic"
	"testing"
	"testing/synctest"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/backwards_invocation"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/parser"
	"github.com/stretchr/testify/require"
)

func TestServerlessTransactionHeartbeatStops(t *testing.T) {
	for _, exit := range []string{"completed", "timeout", "canceled"} {
		t.Run(exit, func(t *testing.T) {
			synctest.Test(t, func(t *testing.T) {
				ctx, cancel := context.WithCancel(context.Background())
				defer cancel()
				recorder := httptest.NewRecorder()
				w := &serverlessTransactionWriteCloser{
					done: make(chan bool), writer: recorder.Write, flush: recorder.Flush,
				}
				h := NewServerlessTransactionHandler(40 * time.Second)
				returned := make(chan struct{})
				go func() {
					defer close(returned)
					h.wait(ctx, w, 25*time.Second)
				}()
				time.Sleep(26 * time.Second)
				synctest.Wait()
				require.Equal(t, "\n\n", recorder.Body.String())
				require.True(t, recorder.Flushed)
				switch exit {
				case "completed":
					require.NoError(t, w.Close())
				case "canceled":
					cancel()
				case "timeout":
					time.Sleep(15 * time.Second)
				}
				synctest.Wait()
				select {
				case <-returned:
				default:
					t.Fatal("transaction still active")
				}
				require.ErrorIs(t, w.WriteAndFlush([]byte("late")), io.ErrClosedPipe)
				w.Flush()
				time.Sleep(time.Minute)
				synctest.Wait()
				require.Equal(t, "\n\n", recorder.Body.String())
			})
		})
	}
}

func TestServerlessTransactionWaitsForActiveWriter(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	started, release := make(chan struct{}), make(chan struct{})
	w := &serverlessTransactionWriteCloser{
		done: make(chan bool), flush: func() {},
		writer: func(b []byte) (int, error) {
			close(started)
			<-release
			return len(b), nil
		},
	}
	go w.WriteAndFlush([]byte("response"))
	<-started
	cancel()
	returned := make(chan struct{})
	go func() {
		defer close(returned)
		NewServerlessTransactionHandler(time.Minute).wait(ctx, w, 25*time.Second)
	}()
	select {
	case <-returned:
		close(release)
		t.Fatal("returned during an in-flight write")
	case <-time.After(20 * time.Millisecond):
	}
	close(release)
	select {
	case <-returned:
	case <-time.After(time.Second):
		t.Fatal("handler did not exit after write completed")
	}
	_, err := w.Write(nil)
	require.ErrorIs(t, err, io.ErrClosedPipe)
}

func TestHandle_SessionNotFound_WritesErrorResponse(t *testing.T) {
	gin.SetMode(gin.TestMode)

	// Arrange: craft a valid PluginUniversalEvent that will trigger the session handler path
	// with a backwards_request_id extracted from SessionMessage.Data
	const (
		testSessionID      = "test-session-not-exist"
		testBackwardsReqID = "req-123"
	)

	invokePayload := map[string]any{
		"backwards_request_id": testBackwardsReqID,
		"request":              json.RawMessage(`{"opaque_body":{"id":1e400}}`),
	}
	invokePayloadBytes := parser.MarshalJsonBytes(invokePayload)

	sessionMsg := plugin_entities.SessionMessage{
		Type: plugin_entities.SESSION_MESSAGE_TYPE_INVOKE,
		Data: invokePayloadBytes,
	}
	sessionMsgBytes := parser.MarshalJsonBytes(sessionMsg)

	event := plugin_entities.PluginUniversalEvent{
		SessionId: testSessionID,
		Event:     plugin_entities.PLUGIN_EVENT_SESSION,
		Data:      json.RawMessage(sessionMsgBytes),
	}
	body := bytes.NewReader(parser.MarshalJsonBytes(event))

	recorder := httptest.NewRecorder()
	ctx, _ := gin.CreateTestContext(recorder)
	ctx.Request = httptest.NewRequest("POST", "/serverless", body)

	h := NewServerlessTransactionHandler(2 * time.Second)

	// Act: handle the request; since no session exists in memory and the cache client
	// is not initialized in tests, session_manager.GetSession will fail and the
	// error branch should write a BackwardsInvocationResponseEvent to the response.
	h.Handle(ctx, "ignored")

	// Assert
	if recorder.Code != 400 {
		t.Fatalf("expected status code 400, got %d", recorder.Code)
	}

	var resp backwards_invocation.BackwardsInvocationResponseEvent
	if err := json.Unmarshal(recorder.Body.Bytes(), &resp); err != nil {
		t.Fatalf("response should be JSON BackwardsInvocationResponseEvent, got error: %v, body: %s", err, recorder.Body.String())
	}

	if resp.Event != backwards_invocation.REQUEST_EVENT_ERROR {
		t.Fatalf("expected event=error, got %q", resp.Event)
	}
	if resp.Message != "failed to get session info from cache" {
		t.Fatalf("expected message 'failed to get session info from cache', got %q", resp.Message)
	}
	if resp.BackwardsRequestId != testBackwardsReqID {
		t.Fatalf("expected backwards_request_id=%q, got %q", testBackwardsReqID, resp.BackwardsRequestId)
	}

	// Data should include error_type, detail, and session_id
	m, ok := resp.Data.(map[string]any)
	if !ok {
		// json.Unmarshal into interface{} yields map[string]any by default; if not, re-marshal and unmarshal to map
		raw := parser.MarshalJsonBytes(resp.Data)
		var tmp map[string]any
		if err := json.Unmarshal(raw, &tmp); err == nil {
			m = tmp
		} else {
			t.Fatalf("response data should be an object: %v", err)
		}
	}

	if v, _ := m["error_type"].(string); v != "SessionNotFound" {
		t.Fatalf("expected data.error_type=SessionNotFound, got %v", m["error_type"])
	}
	if v, _ := m["session_id"].(string); v != testSessionID {
		t.Fatalf("expected data.session_id=%q, got %v", testSessionID, m["session_id"])
	}
	if v, _ := m["detail"].(string); v == "" {
		t.Fatalf("expected non-empty data.detail, got empty")
	}
}

func TestServerlessTransactionWriteCloser_WriteRecoversFromPanic(t *testing.T) {
	w := &serverlessTransactionWriteCloser{
		done: make(chan bool),
		writer: func([]byte) (int, error) {
			panic("boom")
		},
		flush: func() {},
	}

	n, err := w.Write([]byte("payload"))
	if err == nil {
		t.Fatal("expected write error after panic")
	}
	if n != 0 {
		t.Fatalf("expected zero bytes written, got %d", n)
	}
	if got := err.Error(); got != "serverless transaction write panic: boom" {
		t.Fatalf("unexpected error: %q", got)
	}
	if !w.closed {
		t.Fatal("expected writer to be closed after panic")
	}
}

func TestServerlessTransactionWriteCloser_FlushRecoversFromPanic(t *testing.T) {
	w := &serverlessTransactionWriteCloser{
		done:   make(chan bool),
		writer: func(data []byte) (int, error) { return len(data), nil },
		flush: func() {
			panic("boom")
		},
	}

	w.Flush()

	if !w.closed {
		t.Fatal("expected writer to be closed after flush panic")
	}
}

func TestServerlessTransactionWriteCloser_WriteAndFlushHoldsLock(t *testing.T) {
	var mu sync.Mutex
	var nestedStarted atomic.Bool
	events := make([]string, 0, 3)
	firstWriteEntered := make(chan struct{})
	allowFirstWriteReturn := make(chan struct{})
	nestedWriteDone := make(chan struct{})
	writeAndFlushDone := make(chan error)

	var w *serverlessTransactionWriteCloser
	w = &serverlessTransactionWriteCloser{
		done: make(chan bool),
		writer: func(data []byte) (int, error) {
			mu.Lock()
			events = append(events, "write")
			mu.Unlock()

			if nestedStarted.CompareAndSwap(false, true) {
				close(firstWriteEntered)
				go func() {
					_, _ = w.Write([]byte("nested"))
					close(nestedWriteDone)
				}()
				<-allowFirstWriteReturn
			}
			return len(data), nil
		},
		flush: func() {
			mu.Lock()
			events = append(events, "flush")
			mu.Unlock()
		},
	}

	go func() {
		writeAndFlushDone <- w.WriteAndFlush([]byte("payload"))
	}()

	<-firstWriteEntered
	select {
	case <-nestedWriteDone:
		t.Fatal("nested write completed while WriteAndFlush still held the lock")
	case <-time.After(20 * time.Millisecond):
	}

	close(allowFirstWriteReturn)
	if err := <-writeAndFlushDone; err != nil {
		t.Fatalf("write and flush failed: %v", err)
	}
	select {
	case <-nestedWriteDone:
	case <-time.After(time.Second):
		t.Fatal("nested write did not complete")
	}

	mu.Lock()
	defer mu.Unlock()
	if len(events) != 3 {
		t.Fatalf("expected exactly three events, got %v", events)
	}
	if events[0] != "write" || events[1] != "flush" || events[2] != "write" {
		t.Fatalf("expected nested write after write and flush, got %v", events)
	}
}

func TestServerlessTransactionWriteCloser_WriteAfterClose(t *testing.T) {
	w := &serverlessTransactionWriteCloser{
		done:   make(chan bool),
		writer: func(data []byte) (int, error) { return len(data), nil },
		flush:  func() {},
	}

	if err := w.Close(); err != nil {
		t.Fatalf("close failed: %v", err)
	}

	_, err := w.Write([]byte("payload"))
	if err == nil {
		t.Fatal("expected closed pipe error")
	}
	if err != io.ErrClosedPipe {
		t.Fatalf("expected io.ErrClosedPipe, got %v", err)
	}
}
