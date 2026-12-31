package audit_test

import (
	"bytes"
	"context"
	"encoding/json"
	"log/slog"
	"strings"
	"sync"
	"testing"

	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/internal/audit/audittest"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"github.com/stretchr/testify/require"
	"go.opentelemetry.io/otel"
	"go.opentelemetry.io/otel/trace/noop"
)

func TestUnconfiguredTracerStillWritesJSON(t *testing.T) {
	var buf bytes.Buffer
	oldLogger, oldTP := slog.Default(), otel.GetTracerProvider()
	t.Cleanup(func() { slog.SetDefault(oldLogger); otel.SetTracerProvider(oldTP) })
	otel.SetTracerProvider(noop.NewTracerProvider())
	slog.SetDefault(slog.New(log.NewHandler(log.Options{Level: slog.LevelError, Service: log.ServiceName, Out: &buf})))
	op := audit.Start(audit.Identity(context.Background(), "tenant", ""), "plugin.test")
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() { op.Finish("success", "none") })
	}
	wg.Wait()
	lines := strings.Split(strings.TrimSpace(buf.String()), "\n")
	require.Len(t, lines, 2)
	for _, line := range lines {
		var row map[string]any
		require.NoError(t, json.Unmarshal([]byte(line), &row))
		for _, key := range []string{"ts", "severity", "service", "caller", "trace_id", "span_id", "identity", "message", "attributes"} {
			require.NotEmpty(t, row[key])
		}
	}
}

func TestRestoredTracePreservesSampling(t *testing.T) {
	c := audittest.Start(t, true)
	tc := log.TraceContext{TraceID: strings.Repeat("1", 32), SpanID: strings.Repeat("2", 16), TraceFlags: "00"}
	for _, flag := range []string{"00", "01"} {
		tc.TraceFlags = flag
		op := audit.Start(audit.Restore(context.Background(), tc), "plugin.test")
		require.True(t, strings.HasSuffix(log.GetTraceparentHeader(op.Context), "-"+flag))
		op.Finish("success", "none")
	}
	require.Len(t, c.Ended(), 1)
	require.Equal(t, tc.SpanID, c.Ended()[0].Parent().SpanID().String())
	for _, event := range c.Events(t, "plugin.test") {
		require.Equal(t, tc.TraceID, event.Trace)
		require.NotEqual(t, tc.SpanID, event.Span)
	}
}
