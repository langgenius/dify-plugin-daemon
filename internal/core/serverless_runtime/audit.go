package serverless_runtime

import (
	"context"
	"crypto/sha256"
	"fmt"
	"net/http"
	"net/url"
	"strings"

	"github.com/google/uuid"
	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/access_types"
	"github.com/langgenius/dify-plugin-daemon/internal/core/session_manager"
	"go.opentelemetry.io/otel/attribute"
)

// State belongs to one WriteContext goroutine, never to the shared runtime or
// listener. Serial embedding batches can reuse the very same session ID.
type lambdaDispatch struct {
	op                                     *audit.Operation
	fields                                 []attribute.KeyValue
	invocationID, attemptID, awsID, target string
	index, status                          int
}

func targetDigest(raw string) string {
	u, err := url.Parse(raw)
	if err != nil || u.Host == "" {
		return audit.Unknown
	}
	return fmt.Sprintf("%x", sha256.Sum256([]byte(strings.ToLower(u.Host)+u.EscapedPath())))
}

func newDispatch(ctx context.Context, sessionID string, action access_types.PluginAccessAction, target string) *lambdaDispatch {
	c := session_manager.CorrelationFrom(ctx)
	d := &lambdaDispatch{invocationID: uuid.NewString(), target: targetDigest(target), attemptID: audit.Unknown, awsID: audit.Unknown, index: -1}
	d.fields = []attribute.KeyValue{
		attribute.String("session_id", audit.ID(sessionID)),
		attribute.String("action", audit.ID(string(action))),
		attribute.String("upstream_aws_request_id", session_manager.UpstreamAWSID(ctx)),
		attribute.String("app_id", c.AppID), attribute.String("plugin_unique_identifier", c.PluginUID),
		attribute.String("invocation_id", d.invocationID), attribute.String("lambda_name", audit.Unknown),
	}
	d.op = audit.Start(ctx, "plugin.lambda.dispatch", append(d.fields, attribute.String("configured_target_sha256", d.target))...)
	return d
}

func (d *lambdaDispatch) begin(ctx context.Context, index int) *audit.Operation {
	d.index, d.attemptID, d.awsID, d.status = index, uuid.NewString(), audit.Unknown, 0
	fields := append(d.fields,
		attribute.String("attempt_id", d.attemptID),
		attribute.Int("retry_index", d.index),
		attribute.String("requested_target_sha256", d.target))
	return audit.Start(ctx, "plugin.lambda.attempt", fields...)
}

func (d *lambdaDispatch) attributes() []attribute.KeyValue {
	return []attribute.KeyValue{
		attribute.String("attempt_id", d.attemptID), attribute.Int("retry_index", d.index),
		attribute.String("target_sha256", d.target), attribute.Int("http_status", d.status), attribute.String("aws_request_id", d.awsID),
	}
}

func (d *lambdaDispatch) response(attempt *audit.Operation, resp *http.Response, err error) {
	if err != nil {
		attempt.Fail(err, "transport", attribute.String("target_sha256", d.target), attribute.Int("http_status", 0), attribute.String("aws_request_id", audit.Unknown))
		return
	}
	d.status = resp.StatusCode
	d.awsID = audit.ID(resp.Header.Get("x-amzn-RequestId"))
	if resp.Request != nil && resp.Request.URL != nil {
		d.target = targetDigest(resp.Request.URL.String())
	}
	fields := []attribute.KeyValue{attribute.Int("http_status", d.status), attribute.String("aws_request_id", d.awsID), attribute.String("target_sha256", d.target)}
	if d.status >= 200 && d.status < 300 {
		attempt.Finish("http_success", "none", fields...)
	} else {
		attempt.Finish("error", "http_status", fields...)
	}
}
