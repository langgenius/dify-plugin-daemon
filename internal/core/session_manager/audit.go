package session_manager

import (
	"context"

	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"go.opentelemetry.io/otel/attribute"
)

// WithRequestContext isolates a concurrent callback from the shared session.
func (s *Session) WithRequestContext(ctx context.Context) *Session {
	copy := *s
	copy.requestContext = ctx
	return &copy
}

type upstreamAWSKey struct{}

// WithUpstreamAWSID keeps an authenticated caller's AWS ID distinct from
// the ID returned by the actual outbound invocation.
func WithUpstreamAWSID(ctx context.Context, id string) context.Context {
	return context.WithValue(ctx, upstreamAWSKey{}, audit.ID(id))
}

func UpstreamAWSID(ctx context.Context) string {
	id, _ := ctx.Value(upstreamAWSKey{}).(string)
	return audit.ID(id)
}

type correlationKey struct{}
type Correlation struct{ PluginUID, AppID string }

func CorrelationFrom(ctx context.Context) Correlation {
	if c, ok := ctx.Value(correlationKey{}).(Correlation); ok {
		return c
	}
	return Correlation{audit.Unknown, audit.Unknown}
}

func optionalID(id *string) string {
	if id == nil {
		return audit.Unknown
	}
	return audit.ID(*id)
}

func (s *Session) AuditContext(ctx context.Context) context.Context {
	tenant, user := s.TenantID, s.UserID
	if tenant == "" {
		tenant = s.IdentityContext.TenantID
	}
	if user == "" {
		user = s.IdentityContext.UserID
	}
	if _, ok := log.SpanTrace(ctx); !ok && s.TraceContext.TraceID != "" {
		ctx = audit.Restore(ctx, s.TraceContext)
	}
	return context.WithValue(audit.Identity(ctx, tenant, user), correlationKey{}, Correlation{audit.UID(s.PluginUniqueIdentifier), optionalID(s.AppID)})
}

func (s *Session) StartAudit(name string, extra ...attribute.KeyValue) *audit.Operation {
	fields := []attribute.KeyValue{
		attribute.String("session_id", audit.ID(s.ID)),
		attribute.String("plugin_unique_identifier", audit.UID(s.PluginUniqueIdentifier)),
		attribute.String("action", audit.ID(string(s.Action))),
		attribute.String("app_id", optionalID(s.AppID)),
		attribute.String("conversation_id", optionalID(s.ConversationID)),
		attribute.String("message_id", optionalID(s.MessageID)),
		attribute.String("endpoint_id", optionalID(s.EndpointID)),
	}
	return audit.Start(s.AuditContext(s.RequestContext()), name, append(fields, extra...)...)
}
