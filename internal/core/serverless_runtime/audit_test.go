package serverless_runtime

import (
	"context"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/langgenius/dify-plugin-daemon/internal/audit/audittest"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/access_types"
	"github.com/langgenius/dify-plugin-daemon/internal/core/session_manager"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/routine"
	"github.com/stretchr/testify/require"
)

func TestConcurrentLambdaAudit(t *testing.T) {
	routine.InitPool(8)
	capture := audittest.Start(t, true)
	var mu sync.Mutex
	counts := map[string]int{}
	headers := map[string]string{}
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		sid := r.Header.Get("Dify-Plugin-Session-ID")
		mu.Lock()
		counts[sid]++
		index := counts[sid]
		headers[r.Header.Get("Dify-Plugin-Attempt-ID")] = r.Header.Get("traceparent")
		mu.Unlock()
		w.Header().Set("Content-Type", "text/plain; private="+audittest.Secret)
		if index == 1 {
			w.Header().Set("x-amzn-RequestId", "retry-"+sid)
			w.Header().Set("x-amzn-ErrorType", audittest.Secret)
			w.WriteHeader(502)
			return
		}
		if sid != "missing" {
			w.Header().Set("x-amzn-RequestId", "final-"+sid)
		}
		if sid == "rejected" {
			w.WriteHeader(403)
			fmt.Fprintf(w, `{"errorMessage":"%s"}`, audittest.Secret)
			return
		}
		fmt.Fprintf(w, `{"event":"log","data":{"level":"error","message":"%s","args":{"api_key":"%s"}}}`+"\n", audittest.Secret, audittest.Secret)
		if sid == "stream-error" {
			fmt.Fprintf(w, `{"event":"session","data":{"type":"error","data":{"message":"%s"}}}`+"\n", audittest.Secret)
			return
		}
		fmt.Fprintln(w, `{"event":"session","data":{"type":"end","data":{}}}`)
	}))
	defer srv.Close()
	sessions := []string{"success", "missing", "stream-error", "rejected"}
	done := make(chan struct{}, len(sessions))
	for _, sid := range sessions {
		r := &ServerlessPluginRuntime{LambdaName: "logical-group", LambdaURL: srv.URL + "/" + sid + "?token=" + audittest.Secret, Client: srv.Client(), MaxRequestBytes: 4096, MaxRetryTimes: 2, RuntimeBufferSize: 512, RuntimeMaxBufferSize: 4096}
		l, err := r.Listen(sid)
		require.NoError(t, err)
		l.OnClose(func() { done <- struct{}{} })
		app := "app-" + sid
		s := session_manager.Session{ID: sid, TenantID: "tenant-" + sid, UserID: "user", AppID: &app, PluginUniqueIdentifier: audittest.UID}
		require.NoError(t, r.WriteContext(s.AuditContext(session_manager.WithUpstreamAWSID(context.Background(), "upstream-"+sid)), sid, access_types.PLUGIN_ACCESS_ACTION_INVOKE_LLM, []byte(audittest.Secret)))
	}
	for range sessions {
		select {
		case <-done:
		case <-time.After(5 * time.Second):
			t.Fatal("missing invocation terminal")
		}
	}
	capture.Excludes(t, "logical-group")
	attempts := capture.Events(t, "plugin.lambda.attempt")
	require.Len(t, attempts, 4*len(sessions))
	bySession := map[string]string{}
	seen := map[string]bool{}
	mu.Lock()
	defer mu.Unlock()
	for _, event := range attempts {
		a := event.Attr
		if a["stage"] == "started" {
			continue
		}
		sid := a["session_id"].(string)
		id := a["attempt_id"].(string)
		require.False(t, seen[id])
		seen[id] = true
		require.Equal(t, "00-"+event.Trace+"-"+event.Span+"-01", headers[id])
		require.Equal(t, "tenant-"+sid, event.Identity["tenant_id"])
		require.Equal(t, "app-"+sid, a["app_id"])
		require.Equal(t, "upstream-"+sid, a["upstream_aws_request_id"])
		require.Equal(t, audittest.UID, a["plugin_unique_identifier"])
		require.Equal(t, "unknown", a["lambda_name"])
		require.Equal(t, targetDigest(srv.URL+"/"+sid+"/invoke"), a["target_sha256"])
		if a["retry_index"] == float64(0) {
			require.Equal(t, "retry-"+sid, a["aws_request_id"])
			require.EqualValues(t, 502, a["http_status"])
			bySession[sid] = a["invocation_id"].(string)
		} else {
			require.Equal(t, bySession[sid], a["invocation_id"])
			require.EqualValues(t, 1, a["retry_index"])
			if sid == "missing" {
				require.Equal(t, "unknown", a["aws_request_id"])
			} else {
				require.Equal(t, "final-"+sid, a["aws_request_id"])
			}
		}
	}
	require.Len(t, seen, 2*len(sessions))
	dispatches := capture.Events(t, "plugin.lambda.dispatch")
	require.Len(t, dispatches, 2*len(sessions))
	for _, event := range dispatches {
		a := event.Attr
		if a["stage"] == "started" {
			continue
		}
		require.True(t, seen[a["attempt_id"].(string)])
		switch a["session_id"] {
		case "stream-error":
			require.EqualValues(t, 200, a["http_status"])
			require.Equal(t, "error", a["stream_outcome"])
		case "rejected":
			require.EqualValues(t, 403, a["http_status"])
			require.Equal(t, "error", a["stream_outcome"])
		default:
			require.Equal(t, "completed", a["stream_outcome"])
		}
	}
	for _, span := range capture.Ended() {
		require.Contains(t, fmt.Sprint(span.Attributes()), "aws_request_id")
		if strings.HasSuffix(span.Name(), "attempt") {
			require.True(t, span.Parent().IsValid())
		}
	}
}
