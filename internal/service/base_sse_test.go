package service

import (
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"

	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/access_types"
	"github.com/langgenius/dify-plugin-daemon/internal/core/serverless_runtime"
	"github.com/langgenius/dify-plugin-daemon/internal/types/exception"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/routine"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/stream"
)

type timeoutRecorder struct {
	*httptest.ResponseRecorder
}

func (timeoutRecorder) CloseNotify() <-chan bool { return nil }

func TestBaseSSEServiceExecutionTimeout(t *testing.T) {
	routine.InitPool(16)
	recorder := timeoutRecorder{httptest.NewRecorder()}
	ctx, _ := gin.CreateTestContext(recorder)
	chunks := stream.NewStream[string](1)
	defer chunks.Close()

	// Leave the stream open and expire the timer immediately.
	baseSSEService(func() (*stream.Stream[string], error) {
		return chunks, nil
	}, ctx, 0, pluginExecutionTimeout, nil)

	payload, ok := strings.CutPrefix(recorder.Body.String(), "data: ")
	require.True(t, ok)
	var response entities.Response
	require.NoError(t, json.Unmarshal([]byte(payload), &response))
	require.Equal(t, -500, response.Code)
	var outer, inner plugin_entities.ErrorResponse
	require.NoError(t, json.Unmarshal([]byte(response.Message), &outer))
	require.Equal(t, exception.PluginInvokeError, outer.ErrorType)
	require.NoError(t, json.Unmarshal([]byte(outer.Message), &inner))
	require.Equal(t, "PluginExecutionTimeoutError", inner.ErrorType)
	require.Contains(t, inner.Message, "PLUGIN_MAX_EXECUTION_TIMEOUT (0s)")
	require.Equal(t, float64(0), inner.Args["timeout_seconds"])
}

func TestBaseSSEServiceOversizedLLMRequest(t *testing.T) {
	recorder := httptest.NewRecorder()
	ctx, _ := gin.CreateTestContext(recorder)
	var outcome string
	baseSSEService(func() (*stream.Stream[string], error) {
		return nil, errors.Join(&serverless_runtime.ServerlessPayloadTooLargeError{
			Action:          access_types.PLUGIN_ACCESS_ACTION_INVOKE_LLM,
			PayloadBytes:    7340032,
			MaxRequestBytes: 5 << 20,
		}, errors.New("failed to write request: private details"))
	}, ctx, 1, pluginExecutionTimeout, func(status string, _ float64) {
		outcome = status
	})

	require.Equal(t, "error", outcome)
	require.Equal(t, http.StatusOK, recorder.Code)
	require.Equal(t, "text/event-stream", recorder.Header().Get("Content-Type"))
	data, ok := strings.CutPrefix(recorder.Body.String(), "data: ")
	require.True(t, ok)
	require.NotContains(t, data, "private details")
	var response entities.Response
	require.NoError(t, json.Unmarshal([]byte(data), &response))
	require.Equal(t, -500, response.Code)
	var daemonErr plugin_entities.ErrorResponse
	require.NoError(t, json.Unmarshal([]byte(response.Message), &daemonErr))
	require.Equal(t, exception.PluginInvokeError, daemonErr.ErrorType)
	require.JSONEq(t, `{
		"error_type": "InvokeBadRequestError",
		"message": "The request exceeds the size limit of 5 MiB. Use smaller attachments or shorten the conversation history.",
		"args": {"reason": "ServerlessPayloadTooLarge", "payload_bytes": 7340032, "max_request_bytes": 5242880}
	}`, daemonErr.Message)
}

func TestSSEErrorResponseOversizedBatchItem(t *testing.T) {
	index := 0
	response := sseErrorResponse(&serverless_runtime.ServerlessPayloadTooLargeError{
		Action:          access_types.PLUGIN_ACCESS_ACTION_INVOKE_TEXT_EMBEDDING,
		PayloadBytes:    1025,
		MaxRequestBytes: 1024,
		ItemIndex:       &index,
	}, exception.InvokePluginError)

	var daemonErr plugin_entities.ErrorResponse
	require.NoError(t, json.Unmarshal([]byte(response.Message), &daemonErr))
	require.Equal(t, exception.PluginInvokeError, daemonErr.ErrorType)
	require.JSONEq(t, `{
		"error_type": "InvokeBadRequestError",
		"message": "The request exceeds the size limit of 1024 bytes. Reduce the input size and try again.",
		"args": {"reason": "ServerlessPayloadTooLarge", "payload_bytes": 1025, "max_request_bytes": 1024, "item_index": 0}
	}`, daemonErr.Message)
}

func TestSSEErrorResponsePreservesOtherErrors(t *testing.T) {
	err := errors.New("ServerlessPayloadTooLarge: private details")
	response := sseErrorResponse(err, exception.InternalServerError)
	require.JSONEq(t, `{"error_type":"PluginDaemonInternalServerError","message":"Internal Server Error","args":null}`, response.Message)

	pluginErr := &plugin_entities.ErrorResponse{ErrorType: "InvokeRateLimitError", Message: "slow down"}
	require.Equal(t, exception.InvokePluginError(pluginErr).ToResponse(), sseErrorResponse(pluginErr, exception.InvokePluginError))
}

func TestGetPluginMetricLabels(t *testing.T) {
	t.Run("nil session", func(t *testing.T) {
		pluginID, runtimeType := getPluginMetricLabels(nil)
		assert.Equal(t, "unknown", pluginID)
		assert.Equal(t, "unknown", runtimeType)
	})

	t.Run("session with nil runtime", func(t *testing.T) {
		// This test would require creating a mock session
		// For now, we just verify the function handles nil gracefully
		pluginID, runtimeType := getPluginMetricLabels(nil)
		assert.Equal(t, "unknown", pluginID)
		assert.Equal(t, "unknown", runtimeType)
	})
}
