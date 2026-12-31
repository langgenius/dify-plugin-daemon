package transaction

import (
	"context"
	"errors"
	"fmt"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/langgenius/dify-plugin-daemon/internal/audit/audittest"
	"github.com/langgenius/dify-plugin-daemon/internal/core/dify_invocation"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/access_types"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/backwards_invocation"
	"github.com/langgenius/dify-plugin-daemon/internal/core/session_manager"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/model_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/routine"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/stream"
	"github.com/stretchr/testify/require"
)

type auditCallback struct {
	dify_invocation.BackwardsInvocation
}

func (*auditCallback) SetContext(context.Context)                                        {}
func (i *auditCallback) WithContext(context.Context) dify_invocation.BackwardsInvocation { return i }
func (*auditCallback) InvokeTextEmbedding(*dify_invocation.InvokeTextEmbeddingRequest) (*model_entities.TextEmbeddingResult, error) {
	return &model_entities.TextEmbeddingResult{}, nil
}
func (*auditCallback) InvokeLLM(req *dify_invocation.InvokeLLMRequest) (*stream.Stream[model_entities.LLMResultChunk], error) {
	s := stream.NewStream[model_entities.LLMResultChunk](1)
	s.Write(model_entities.LLMResultChunk{Model: audittest.Secret})
	if req.Model == "fail" {
		s.CloseWithError(errors.New(audittest.Secret))
	} else {
		s.Close()
	}
	return s, nil
}

type auditRuntime struct {
	plugin_entities.PluginRuntimeSessionIOInterface
}

func (*auditRuntime) Write(string, access_types.PluginAccessAction, []byte) error { return nil }

type fullWriter struct {
	*FullDuplexTransactionWriter
	done chan struct{}
}

func (w *fullWriter) Done() { close(w.done) }

func TestCallbackAuditConcurrent(t *testing.T) {
	gin.SetMode(gin.TestMode)
	routine.InitPool(8)
	c := audittest.Start(t, true)
	tc := log.TraceContext{TraceID: strings.Repeat("1", 32), SpanID: strings.Repeat("2", 16), TraceFlags: "01"}
	declaration := &plugin_entities.PluginDeclaration{}
	declaration.Resource.Permission = &plugin_entities.PluginPermissionRequirement{Model: &plugin_entities.PluginPermissionModelRequirement{Enabled: true, LLM: true, TextEmbedding: true}}
	app := "app"
	s := session_manager.NewSession(session_manager.NewSessionPayload{TenantID: "tenant", UserID: "user", AppID: &app, PluginUniqueIdentifier: audittest.UID,
		InvokeFrom: access_types.PLUGIN_ACCESS_TYPE_TOOL, Action: access_types.PLUGIN_ACCESS_ACTION_INVOKE_TOOL, IgnoreCache: true,
		Declaration: declaration, RequestContext: log.WithTrace(context.Background(), tc), BackwardsInvocation: &auditCallback{}})
	defer s.Close(session_manager.CloseSessionPayload{IgnoreCache: true})
	s.BindRuntime(&auditRuntime{})
	h := NewServerlessTransactionHandler(5 * time.Second)
	h.newInvocation = func() dify_invocation.BackwardsInvocation { return &auditCallback{} }
	var wg sync.WaitGroup
	want := map[string]string{}
	for _, transport := range []string{"serverless", "full_duplex"} {
		for _, outcome := range []string{"success", "error", "stream_completed", "canceled"} {
			id := transport + "-" + outcome
			want[id] = outcome
			wg.Go(func() {
				ctx, cancel := context.WithCancel(s.RequestContext())
				defer cancel()
				kind, model := "llm", "model"
				switch outcome {
				case "success":
					kind = "text_embedding"
				case "error":
					model = "fail"
				case "canceled":
					cancel()
				}
				payload := fmt.Sprintf(`{"type":"%s","backwards_request_id":"%s","request":{"model":"%s","mode":"chat","provider":"p","input_type":"query","texts":["%s"],"prompt_messages":[{"role":"user","content":"%s"}]}}`, kind, id, model, audittest.Secret, audittest.Secret)
				if transport == "serverless" {
					body := fmt.Sprintf(`{"event":"session","session_id":"%s","data":{"type":"invoke","data":%s}}`, s.ID, payload)
					g, _ := gin.CreateTestContext(httptest.NewRecorder())
					g.Request = httptest.NewRequestWithContext(ctx, "POST", "/backwards-invocation", strings.NewReader(body))
					h.Handle(g, s.ID)
				} else {
					local := s.WithRequestContext(ctx)
					writer := &fullWriter{NewFullDuplexEventWriter(local), make(chan struct{})}
					if err := backwards_invocation.InvokeDify(declaration, s.InvokeFrom, local, writer, []byte(payload)); err != nil {
						t.Error(err)
						return
					}
					select {
					case <-writer.done:
					case <-time.After(5 * time.Second):
						t.Error("timeout")
					}
				}
			})
		}
	}
	wg.Wait()
	require.Eventually(t, func() bool { return len(c.Ended()) == len(want) }, time.Second, time.Millisecond)
	events := c.Events(t, "plugin.backwards")
	require.Len(t, events, len(want)*2)
	for _, event := range events {
		a := event.Attr
		require.Equal(t, tc.TraceID, event.Trace)
		require.Equal(t, s.ID, a["session_id"])
		require.Equal(t, audittest.UID, a["plugin_unique_identifier"])
		require.Equal(t, "tenant", event.Identity["tenant_id"])
		require.Equal(t, "user", event.Identity["user_id"])
		id := a["backwards_request_id"].(string)
		require.True(t, strings.HasPrefix(id, a["transport"].(string)))
		if a["stage"] != "started" {
			require.Equal(t, want[id], a["outcome"])
			delete(want, id)
		}
	}
	require.Empty(t, want)
	for _, span := range c.Ended() {
		require.Equal(t, tc.SpanID, span.Parent().SpanID().String())
	}
}

func TestCallbackAuditCacheMiss(t *testing.T) {
	c := audittest.Start(t, false)
	g, _ := gin.CreateTestContext(httptest.NewRecorder())
	payload := fmt.Sprintf(`{"event":"session","session_id":"missing","data":{"type":"invoke","data":{"backwards_request_id":"req-1","request":{"token":"%s"}}}}`, audittest.Secret)
	g.Request = httptest.NewRequest("POST", "/", strings.NewReader(payload))
	NewServerlessTransactionHandler(time.Second).Handle(g, "missing")
	events := c.Events(t, "plugin.backwards")
	require.Len(t, events, 2)
	for _, e := range events {
		require.Equal(t, "req-1", e.Attr["backwards_request_id"])
		require.Equal(t, "unknown", e.Identity["tenant_id"])
		require.Equal(t, "unknown", e.Attr["plugin_unique_identifier"])
		require.NotEmpty(t, e.Attr["cache_error_kind"])
	}
}
