package transaction

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"sync"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/backwards_invocation"
	"github.com/langgenius/dify-plugin-daemon/internal/core/plugin_manager"
	"github.com/langgenius/dify-plugin-daemon/internal/core/session_manager"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/parser"
)

type ServerlessTransactionHandler struct {
	maxTimeout time.Duration
}

func NewServerlessTransactionHandler(maxTimeout time.Duration) *ServerlessTransactionHandler {
	return &ServerlessTransactionHandler{
		maxTimeout: maxTimeout,
	}
}

type serverlessTransactionWriteCloser struct {
	done   chan bool
	closed bool
	mu     sync.Mutex

	writer func([]byte) (int, error)
	flush  func()
}

// Drive heartbeats on the handler goroutine. Close waits for any concurrent
// response write and prevents late transaction results from touching Gin.
func (h *ServerlessTransactionHandler) wait(ctx context.Context, w *serverlessTransactionWriteCloser, interval time.Duration) {
	defer w.Close()
	timeout := time.NewTimer(h.maxTimeout)
	defer timeout.Stop()
	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	for {
		select {
		case <-w.done:
			return
		case <-ctx.Done():
			return
		case <-timeout.C:
			return
		case <-ticker.C:
			if err := w.WriteAndFlush([]byte("\n\n")); err != nil {
				return
			}
		}
	}
}

func (w *serverlessTransactionWriteCloser) Write(data []byte) (n int, err error) {
	w.mu.Lock()
	defer w.mu.Unlock()

	if w.closed {
		return 0, io.ErrClosedPipe
	}

	defer func() {
		if recovered := recover(); recovered != nil {
			n = 0
			err = fmt.Errorf("serverless transaction write panic: %v", recovered)
			w.closeLocked()
		}
	}()

	return w.writer(data)
}

func (w *serverlessTransactionWriteCloser) WriteAndFlush(data []byte) (err error) {
	w.mu.Lock()
	defer w.mu.Unlock()

	if w.closed {
		return io.ErrClosedPipe
	}

	defer func() {
		if recovered := recover(); recovered != nil {
			err = fmt.Errorf("serverless transaction write panic: %v", recovered)
			w.closeLocked()
		}
	}()

	if _, err := w.writer(data); err != nil {
		return err
	}
	w.flush()
	return nil
}

func (w *serverlessTransactionWriteCloser) Flush() {
	w.mu.Lock()
	defer w.mu.Unlock()

	if w.closed {
		return
	}

	defer func() {
		if recover() != nil {
			w.closeLocked()
		}
	}()

	w.flush()
}

func (w *serverlessTransactionWriteCloser) Close() error {
	w.mu.Lock()
	defer w.mu.Unlock()
	w.closeLocked()
	return nil
}

func (w *serverlessTransactionWriteCloser) closeLocked() {
	if !w.closed {
		w.closed = true
		close(w.done)
	}
}

func (h *ServerlessTransactionHandler) Handle(ctx *gin.Context, sessionId string) {
	writer := &serverlessTransactionWriteCloser{
		writer: ctx.Writer.Write,
		flush:  ctx.Writer.Flush,
		done:   make(chan bool),
	}

	body := ctx.Request.Body
	// read at most 6MB
	bytes, err := io.ReadAll(io.LimitReader(body, 6*1024*1024))
	if err != nil {
		ctx.Writer.WriteHeader(http.StatusBadRequest)
		_, _ = ctx.Writer.Write([]byte(err.Error()))
		_ = writer.Close()
		return
	}

	plugin_entities.ParsePluginUniversalEvent(
		bytes,
		"",
		func(sessionId string, data []byte) {
			// parse the data
			sessionMessage, err := parser.UnmarshalJsonBytes[plugin_entities.SessionMessage](data)
			if err != nil {
				ctx.Writer.WriteHeader(http.StatusBadRequest)
				_, _ = ctx.Writer.Write([]byte(err.Error()))
				_ = writer.Close()
				return
			}

			shared, err := session_manager.GetSession(sessionId)
			if err != nil {
				ctx.Writer.WriteHeader(http.StatusBadRequest)
				var invokePayload struct {
					BackwardsRequestID string `json:"backwards_request_id"`
				}
				marshalErr := json.Unmarshal(sessionMessage.Data, &invokePayload)
				var backwardsRequestId string
				if marshalErr == nil {
					backwardsRequestId = invokePayload.BackwardsRequestID
				}

				cacheErrorKind := session_manager.SessionCacheErrorKind(err)
				log.WarnContext(
					ctx.Request.Context(),
					"failed to get session info from cache",
					"session_id", sessionId,
					"backwards_request_id", backwardsRequestId,
					"cache_key", session_manager.SessionCacheKey(sessionId),
					"cache_error_kind", cacheErrorKind,
					"cache_error_hint", session_manager.SessionCacheErrorHint(cacheErrorKind),
					"error", err,
				)

				respData := backwards_invocation.BackwardsInvocationResponseEvent{
					BackwardsRequestId: backwardsRequestId,
					Event:              backwards_invocation.REQUEST_EVENT_ERROR,
					Message:            "failed to get session info from cache",
					Data: map[string]any{
						"error_type": "SessionNotFound",
						"detail":     err.Error(), // 保留“key not found”作为 detail
						"session_id": sessionId,
					},
				}
				_, writeErr := ctx.Writer.Write(parser.MarshalJsonBytes(respData))
				if writeErr != nil {
					log.ErrorContext(
						ctx.Request.Context(),
						"failed to write serverless transaction error response",
						"session_id", sessionId,
						"backwards_request_id", backwardsRequestId,
						"error", writeErr,
					)
				}
				_ = writer.Close()
				return
			}

			ctx.Writer.Header().Set("Content-Type", "text/event-stream")

			// Bind the backwards invocation on a transaction-local copy.
			// Concurrent requests may share the same in-memory session.
			session := *shared
			ctxRequestContext := ctx.Request.Context()
			ctxRequestContext = log.WithTrace(ctxRequestContext, session.TraceContext)
			ctxRequestContext = log.WithIdentity(ctxRequestContext, session.IdentityContext)
			ctx.Request = ctx.Request.WithContext(ctxRequestContext)

			// bind the backwards invocation
			pluginManager := plugin_manager.Manager()
			session.BindBackwardsInvocation(pluginManager.BackwardsInvocation())
			serverlessResponseWriter := NewServerlessTransactionWriter(&session, writer)

			if err := backwards_invocation.InvokeDify(
				session.Declaration,
				session.InvokeFrom,
				&session,
				serverlessResponseWriter,
				sessionMessage.Data,
			); err != nil {
				_ = writer.Close()
				if !ctx.Writer.Written() {
					ctx.Writer.WriteHeader(http.StatusInternalServerError)
					_, _ = ctx.Writer.Write([]byte("failed to parse request"))
				}
				return
			}
			h.wait(ctx.Request.Context(), writer, 25*time.Second)
		},
		func() {},
		func(err string) {
			log.WarnContext(
				ctx.Request.Context(),
				"invoke dify failed, received errors",
				"session_id", sessionId,
				"error", err,
			)
		},
		func(plugin_entities.PluginLogEvent) {}, //log
	)
}
