// Package audit mirrors explicitly selected identifiers, states and measurements
// to the daemon JSON sink and OTel. Never pass payloads, errors or free text.
package audit

import (
	"context"
	"errors"
	"log/slog"
	"regexp"
	"runtime"
	"strings"
	"sync"
	"time"

	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"go.opentelemetry.io/otel"
	"go.opentelemetry.io/otel/attribute"
	"go.opentelemetry.io/otel/codes"
	"go.opentelemetry.io/otel/propagation"
	"go.opentelemetry.io/otel/trace"
)

const Unknown = "unknown"

var identifier = regexp.MustCompile(`^[a-zA-Z0-9_-]{1,128}$`)

// ID is for protocol identifiers only, never an arbitrary string sanitizer.
func ID(value string) string {
	if !identifier.MatchString(value) || strings.HasPrefix(strings.ToLower(value), "sk-") {
		return Unknown
	}
	return value
}

func UID(uid plugin_entities.PluginUniqueIdentifier) string {
	if _, err := plugin_entities.NewPluginUniqueIdentifier(uid.String()); err != nil {
		return Unknown
	}
	return uid.String()
}

func Source(source string) string {
	switch source {
	case "marketplace", "github", "package", "local", "bundle", "custom":
		return source
	default:
		return Unknown
	}
}

type uploadSourceKey struct{}

// WithUploadSource is set only by the authenticated management entry point.
func WithUploadSource(ctx context.Context, source string) context.Context {
	return context.WithValue(ctx, uploadSourceKey{}, Source(source))
}

type requestKey struct{}

func WithRequestID(ctx context.Context, id string) context.Context {
	return context.WithValue(ctx, requestKey{}, ID(id))
}

func Identity(ctx context.Context, tenant, user string) context.Context {
	return log.WithIdentity(ctx, log.Identity{TenantID: ID(tenant), UserID: ID(user)})
}

// Restore uses the serialized session parent, even if the callback HTTP request
// arrived with a different trace. Keep cancellation on the receiving request.
func Restore(ctx context.Context, tc log.TraceContext) context.Context {
	ctx = log.WithTrace(ctx, tc)
	return propagation.TraceContext{}.Extract(ctx, propagation.MapCarrier{"traceparent": tc.Traceparent()})
}

type Operation struct {
	Context context.Context
	name    string
	start   time.Time
	caller  uintptr
	span    trace.Span
	base    []attribute.KeyValue
	once    sync.Once
}

func Start(ctx context.Context, name string, fields ...attribute.KeyValue) *Operation {
	if ctx == nil {
		ctx = context.Background()
	}
	if !trace.SpanContextFromContext(ctx).IsValid() {
		if tc, ok := log.TraceFromContext(ctx); ok && tc.TraceFlags != "" {
			ctx = Restore(ctx, tc)
		}
	}
	identity, _ := log.IdentityFromContext(ctx)
	ctx = Identity(ctx, identity.TenantID, identity.UserID)
	fields = append(fields, attribute.String("tenant_id", ID(identity.TenantID)), attribute.String("user_id", ID(identity.UserID)))
	if source, ok := ctx.Value(uploadSourceKey{}).(string); ok {
		fields = append(fields, attribute.String("source", source))
	}
	if rid, ok := ctx.Value(requestKey{}).(string); ok {
		fields = append(fields, attribute.String("request_id", rid))
	}
	parent := trace.SpanContextFromContext(ctx)
	ctx, span := otel.Tracer("dify-plugin-daemon/audit").Start(ctx, name, trace.WithAttributes(fields...))
	// A no-op provider returns the parent unchanged. Generate a distinct local
	// correlation ID without converting an unsampled request to a sampled one.
	tc, ok := log.SpanTrace(ctx)
	if !ok || tc.TraceID == "" {
		tc.TraceID = log.GenerateTraceID()
	}
	if !span.SpanContext().IsValid() || span.SpanContext().Equal(parent) {
		tc.SpanID = log.GenerateSpanID()
		if tc.TraceFlags == "" {
			tc.TraceFlags = "00"
		}
		ctx = Restore(ctx, tc)
	}
	var pcs [1]uintptr
	runtime.Callers(2, pcs[:])
	op := &Operation{caller: pcs[0], Context: log.WithTrace(ctx, tc), name: name, span: span, start: time.Now(), base: fields}
	op.emit("started", "pending", "none", nil)
	return op
}

func (op *Operation) emit(stage, outcome, class string, fields []attribute.KeyValue) {
	fields = append(fields, attribute.String("stage", stage), attribute.String("outcome", outcome),
		attribute.String("error_class", class), attribute.Int64("duration_ms", time.Since(op.start).Milliseconds()))
	attrs := make([]slog.Attr, 0, len(op.base)+len(fields))
	for _, kv := range op.base {
		attrs = append(attrs, slog.Any(string(kv.Key), kv.Value.AsInterface()))
	}
	for _, kv := range fields {
		attrs = append(attrs, slog.Any(string(kv.Key), kv.Value.AsInterface()))
	}
	log.Audit(op.Context, op.name, op.caller, attrs)
	op.span.AddEvent(stage, trace.WithAttributes(fields...))
	op.span.SetAttributes(fields...)
}

func (op *Operation) Stage(stage string, fields ...attribute.KeyValue) {
	op.emit(stage, "pending", "none", fields)
}

func (op *Operation) Finish(outcome, class string, fields ...attribute.KeyValue) {
	op.once.Do(func() {
		stage := "completed"
		if class != "none" {
			stage = "failed"
			op.span.SetStatus(codes.Error, class)
		} else {
			op.span.SetStatus(codes.Ok, "")
		}
		op.emit(stage, outcome, class, fields)
		op.span.End()
	})
}

func (op *Operation) Fail(err error, class string, fields ...attribute.KeyValue) {
	switch {
	case errors.Is(err, context.Canceled):
		op.Finish("canceled", "canceled", fields...)
	case errors.Is(err, context.DeadlineExceeded):
		op.Finish("canceled", "deadline_exceeded", fields...)
	default:
		op.Finish("error", class, fields...)
	}
}
