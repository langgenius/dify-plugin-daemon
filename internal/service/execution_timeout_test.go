package service

import (
	"encoding/json"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/routine"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/stream"
	"github.com/stretchr/testify/require"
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
	require.Equal(t, "PluginInvokeError", outer.ErrorType)
	require.NoError(t, json.Unmarshal([]byte(outer.Message), &inner))
	require.Equal(t, "PluginExecutionTimeoutError", inner.ErrorType)
	require.Contains(t, inner.Message, "PLUGIN_MAX_EXECUTION_TIMEOUT (0s)")
	require.Equal(t, float64(0), inner.Args["timeout_seconds"])
}
