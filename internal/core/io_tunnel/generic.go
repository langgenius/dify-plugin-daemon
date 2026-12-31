package io_tunnel

import (
	"context"
	"errors"
	"fmt"
	"sync"
	"time"

	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/backwards_invocation"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/backwards_invocation/transaction"
	"github.com/langgenius/dify-plugin-daemon/internal/core/local_runtime"
	"github.com/langgenius/dify-plugin-daemon/internal/core/session_manager"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/parser"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/stream"
)

const (
	writeRetryBudget   = 6 * time.Second
	writeRetryInterval = 300 * time.Millisecond
)

func isRecoverableWriteErr(err error) bool {
	return errors.Is(err, local_runtime.ErrNoProperInstance) || local_runtime.IsInstanceDeadErr(err)
}

func pluginInvocationLogLabels(session *session_manager.Session) (pluginID string, runtimeType string) {
	pluginID = "unknown"
	runtimeType = "unknown"
	if session == nil || session.Runtime() == nil {
		return pluginID, runtimeType
	}
	runtime := session.Runtime()
	if identity, err := runtime.Identity(); err == nil {
		pluginID = identity.String()
	}
	runtimeType = string(runtime.Type())
	return pluginID, runtimeType
}

func GenericInvokePlugin[Req any, Rsp any](
	session *session_manager.Session,
	request *Req,
	response_buffer_size int,
) (*stream.Stream[Rsp], error) {
	return invokeAudited[Req, Rsp](session, request, response_buffer_size, session.StartAudit("plugin.invoke"))
}

func invokeAudited[Req, Rsp any](
	session *session_manager.Session,
	request *Req,
	responseBufferSize int,
	op *audit.Operation,
) (*stream.Stream[Rsp], error) {
	recorder := newPluginInvocationRecorder(session)
	outcome := &pluginInvocationOutcomeTracker{}

	response, err := invokePluginOnce[Req, Rsp](
		op.Context,
		session,
		request,
		responseBufferSize,
		outcome,
		func() {
			recorder.record(outcome.outcome())
			finishInvocation(op, outcome)
		},
	)
	if err != nil {
		recorder.record(pluginInvocationOutcomeError)
		op.Fail(err, "dispatch")
		return nil, err
	}
	return response, nil
}

func finishInvocation(op *audit.Operation, outcome *pluginInvocationOutcomeTracker) {
	switch outcome.outcome() {
	case pluginInvocationOutcomeSuccess:
		if outcome.streamed.Load() {
			op.Finish("stream_completed", "none")
		} else {
			op.Finish("success", "none")
		}
	case pluginInvocationOutcomeError:
		op.Finish("error", "plugin_response")
	default:
		op.Finish("canceled", "canceled")
	}
}

func invokePluginOnce[Req any, Rsp any](
	ctx context.Context,
	session *session_manager.Session,
	request *Req,
	responseBufferSize int,
	outcome *pluginInvocationOutcomeTracker,
	onClose func(),
) (*stream.Stream[Rsp], error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}

	runtime := session.Runtime()
	if runtime == nil {
		return nil, errors.New("plugin runtime not found")
	}

	pluginMap := GetInvokePluginMap(
		session,
		request,
	)

	isLocal := runtime.Type() == plugin_entities.PLUGIN_RUNTIME_TYPE_LOCAL
	deadline := time.Now().Add(writeRetryBudget)
	for {
		attemptOutcome := &pluginInvocationOutcomeTracker{}

		response := stream.NewStream[Rsp](responseBufferSize)
		stopCloseOnCancel := context.AfterFunc(ctx, response.Close)
		response.OnClose(func() {
			stopCloseOnCancel()
		})

		onChunk := func(chunk plugin_entities.SessionMessage) {
			switch chunk.Type {
			case plugin_entities.SESSION_MESSAGE_TYPE_STREAM:
				chunk, err := parser.UnmarshalJsonBytes[Rsp](chunk.Data)
				if err != nil {
					attemptOutcome.markError()
					response.CloseWithError(errors.New(parser.MarshalJson(map[string]string{
						"error_type": "unmarshal_error",
						"message":    fmt.Sprintf("unmarshal json failed: %s", err.Error()),
					})))
					return
				} else {
					attemptOutcome.streamed.Store(true)
					response.WriteBlocking(chunk)
				}
			case plugin_entities.SESSION_MESSAGE_TYPE_INVOKE:
				if runtime.Type() == plugin_entities.PLUGIN_RUNTIME_TYPE_SERVERLESS {
					attemptOutcome.markError()
					response.CloseWithError(errors.New(parser.MarshalJson(map[string]string{
						"error_type": "serverless_event_not_supported",
						"message":    "serverless event is not supported by full duplex",
					})))
					return
				}
				callback := session.WithRequestContext(ctx)
				if err := backwards_invocation.InvokeDify(
					runtime.Configuration(),
					session.InvokeFrom,
					callback,
					transaction.NewFullDuplexEventWriter(callback),
					chunk.Data,
				); err != nil {
					attemptOutcome.markError()
					response.CloseWithError(errors.New(parser.MarshalJson(map[string]string{
						"error_type": "invoke_dify_error",
						"message":    fmt.Sprintf("invoke dify failed: %s", err.Error()),
					})))
					return
				}
			case plugin_entities.SESSION_MESSAGE_TYPE_END:
				attemptOutcome.markSuccess()
				response.Close()
			case plugin_entities.SESSION_MESSAGE_TYPE_ERROR:
				attemptOutcome.markError()
				e, err := parser.UnmarshalJsonBytes[plugin_entities.ErrorResponse](chunk.Data)
				if err != nil {
					break
				}
				pluginID, runtimeType := pluginInvocationLogLabels(session)
				log.ErrorContext(
					ctx,
					"plugin returned error response",
					"session_id", session.ID,
					"action", session.Action,
					"plugin", pluginID,
					"runtime_type", runtimeType,
					"error_class", "plugin_response",
				)
				response.CloseWithError(errors.New(e.Error()))
			default:
				attemptOutcome.markError()
				response.CloseWithError(errors.New(parser.MarshalJson(map[string]string{
					"error_type": "unknown_stream_message_type",
					"message":    "unknown stream message type: " + string(chunk.Type),
				})))
			}
		}

		listener, err := runtime.Listen(session.ID)
		if err == nil {
			var closeOnce sync.Once
			closeListener := func() {
				closeOnce.Do(listener.Close)
			}

			listener.Listen(onChunk)
			if err := ctx.Err(); err != nil {
				closeListener()
				response.Close()
				return nil, err
			}

			err = session.WriteContext(
				ctx,
				session_manager.PLUGIN_IN_STREAM_EVENT_REQUEST,
				session.Action,
				pluginMap,
			)
			if err == nil {
				response.OnClose(closeListener)
				// Only the accepted attempt contributes to the invocation outcome.
				// OnClose also runs when the response closed during WriteContext.
				response.OnClose(func() {
					switch attemptOutcome.outcome() {
					case pluginInvocationOutcomeSuccess:
						outcome.streamed.Store(attemptOutcome.streamed.Load())
						outcome.markSuccess()
					case pluginInvocationOutcomeError:
						outcome.markError()
					}
					if onClose != nil {
						onClose()
					}
				})
				return response, nil
			}

			closeListener()
		}

		// Discard this attempt before retrying, including its context callback.
		response.Close()

		if !isLocal || !isRecoverableWriteErr(err) || time.Now().After(deadline) {
			return nil, errors.Join(err, errors.New("failed to write request"))
		}

		retryTimer := time.NewTimer(writeRetryInterval)
		select {
		case <-ctx.Done():
			retryTimer.Stop()
			return nil, ctx.Err()
		case <-retryTimer.C:
		}
	}
}
