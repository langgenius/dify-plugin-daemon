package io_tunnel

import (
	"context"
	"encoding/json"
	"errors"
	"testing"

	"github.com/langgenius/dify-plugin-daemon/internal/audit/audittest"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/access_types"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/stretchr/testify/require"
)

func TestActionAudit(t *testing.T) {
	for _, action := range []access_types.PluginAccessAction{
		access_types.PLUGIN_ACCESS_ACTION_INVOKE_LLM, access_types.PLUGIN_ACCESS_ACTION_INVOKE_TEXT_EMBEDDING,
		access_types.PLUGIN_ACCESS_ACTION_INVOKE_AGENT_STRATEGY, access_types.PLUGIN_ACCESS_ACTION_INVOKE_TOOL,
		access_types.PLUGIN_ACCESS_ACTION_VALIDATE_MODEL_CREDENTIALS, access_types.PLUGIN_ACCESS_ACTION_VALIDATE_PROVIDER_CREDENTIALS,
	} {
		for _, outcome := range []string{"success", "stream_completed", "error", "canceled", "dispatch_error", "unsampled"} {
			t.Run(string(action)+"/"+outcome, func(t *testing.T) {
				logs := audittest.Start(t, outcome != "unsampled")
				l := entities.NewCallbackHandler[plugin_entities.SessionMessage]()
				r := &fakePluginRuntime{listener: l, runtimeType: plugin_entities.PLUGIN_RUNTIME_TYPE_LOCAL, uniqueIdentifier: testPluginUniqueIdentifier}
				s := newTestSession(t, r, access_types.PLUGIN_ACCESS_TYPE_MODEL, action)
				app := "app-1"
				s.AppID = &app
				s.Context = map[string]any{"workflow_run_id": audittest.Secret, "credential_id": audittest.Secret}
				ctx, cancel := context.WithCancel(s.RequestContext())
				defer cancel()
				s = s.WithRequestContext(ctx)
				r.writeFn = func(string, access_types.PluginAccessAction, []byte) error {
					switch outcome {
					case "canceled":
						cancel()
						return nil
					case "dispatch_error":
						return errors.New(audittest.Secret)
					case "error":
						data, _ := json.Marshal(plugin_entities.ErrorResponse{Message: audittest.Secret, ErrorType: audittest.Secret, Args: map[string]any{"token": "Bearer " + audittest.Secret}})
						l.Send(plugin_entities.SessionMessage{Type: plugin_entities.SESSION_MESSAGE_TYPE_ERROR, Data: data})
						return nil
					case "stream_completed":
						data, _ := json.Marshal(map[string]string{"reply": audittest.Secret})
						l.Send(plugin_entities.SessionMessage{Type: plugin_entities.SESSION_MESSAGE_TYPE_STREAM, Data: data})
					}
					l.Send(plugin_entities.SessionMessage{Type: plugin_entities.SESSION_MESSAGE_TYPE_END})
					return nil
				}
				payload := map[string]any{"prompt": audittest.Secret, "credentials": audittest.Secret, "api_key": audittest.Secret}
				response, err := GenericInvokePlugin[map[string]any, map[string]string](s, &payload, 2)
				expected := outcome
				if outcome == "dispatch_error" {
					require.Error(t, err)
					expected = "error"
				} else {
					require.NoError(t, err)
					for response.Next() {
						_, _ = response.Read()
					}
				}
				events := logs.Events(t, "plugin.invoke")
				require.Len(t, events, 2)
				require.Equal(t, "started", events[0].Attr["stage"])
				if outcome == "unsampled" {
					require.Empty(t, logs.Ended())
					expected = "success"
				} else {
					require.Len(t, logs.Ended(), 1)
					require.Equal(t, logs.Ended()[0].SpanContext().SpanID().String(), events[1].Span)
				}
				require.Equal(t, expected, events[1].Attr["outcome"])
				for _, e := range events {
					require.Equal(t, "tenant-1", e.Identity["tenant_id"])
					require.Equal(t, "user-1", e.Identity["user_id"])
					require.Equal(t, s.ID, e.Attr["session_id"])
					require.Equal(t, testPluginUniqueIdentifier.String(), e.Attr["plugin_unique_identifier"])
					require.Equal(t, string(action), e.Attr["action"])
					require.Equal(t, app, e.Attr["app_id"])
					require.Contains(t, e.Attr, "duration_ms")
					require.NotContains(t, e.Attr, "workflow_run_id")
				}
			})
		}
	}
}

func TestEmbeddingBatchAuditHasOneLogicalTerminal(t *testing.T) {
	c := audittest.Start(t, false)
	request := newTextEmbeddingRequest([]string{audittest.Secret, audittest.Secret, audittest.Secret})
	runtime := &embeddingBatchRuntime{}
	session := newTestSession(t, runtime, access_types.PLUGIN_ACCESS_TYPE_MODEL, access_types.PLUGIN_ACCESS_ACTION_INVOKE_TEXT_EMBEDDING)
	runtime.maxRequestBytes = maxTextEmbeddingSingleItemPayloadSize(session, request)
	response, err := invokeTextEmbeddingServerlessAware(session, request)
	require.NoError(t, err)
	readAllStreamValues(t, response)
	events := c.Events(t, "plugin.invoke")
	require.Len(t, events, 2)
	require.Equal(t, "success", events[1].Attr["outcome"])
	require.Equal(t, session.ID, events[1].Attr["session_id"])
}
