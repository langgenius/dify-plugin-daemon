package log

import (
	"context"

	"go.opentelemetry.io/otel/trace"
)

type traceContextKey struct{}
type identityContextKey struct{}

type TraceContext struct {
	// Empty on older cached sessions, which historically propagated 01.
	TraceFlags string `json:"trace_flags,omitempty"`
	TraceID    string `json:"trace_id"`
	SpanID     string `json:"span_id"`
}

type Identity struct {
	TenantID string `json:"tenant_id"`
	UserID   string `json:"user_id"`
	UserType string `json:"user_type"`
}

func WithTrace(ctx context.Context, tc TraceContext) context.Context {
	return context.WithValue(ctx, traceContextKey{}, tc)
}

func WithIdentity(ctx context.Context, id Identity) context.Context {
	return context.WithValue(ctx, identityContextKey{}, id)
}

func TraceFromContext(ctx context.Context) (TraceContext, bool) {
	if ctx == nil {
		return TraceContext{}, false
	}
	tc, ok := ctx.Value(traceContextKey{}).(TraceContext)
	return tc, ok
}

func IdentityFromContext(ctx context.Context) (Identity, bool) {
	if ctx == nil {
		return Identity{}, false
	}
	id, ok := ctx.Value(identityContextKey{}).(Identity)
	return id, ok
}

func EnsureTrace(ctx context.Context) context.Context {
	if ctx == nil {
		ctx = context.Background()
	}
	if _, ok := TraceFromContext(ctx); !ok {
		ctx = WithTrace(ctx, TraceContext{
			TraceID: GenerateTraceID(),
			SpanID:  GenerateSpanID(),
		})
	}
	return ctx
}

// SpanTrace captures the current OTel span for log correlation and session caching.
func SpanTrace(ctx context.Context) (TraceContext, bool) {
	if ctx != nil {
		if sc := trace.SpanContextFromContext(ctx); sc.IsValid() {
			return TraceContext{TraceID: sc.TraceID().String(), SpanID: sc.SpanID().String(), TraceFlags: sc.TraceFlags().String()}, true
		}
	}
	return TraceFromContext(ctx)
}
