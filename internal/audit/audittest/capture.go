// Package audittest captures the real daemon JSON handler and SDK spans in
// non-parallel tests. Reads may run while asynchronous workers are finishing.
package audittest

import (
	"bytes"
	"encoding/json"
	"fmt"
	"log/slog"
	"sync"
	"testing"

	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"github.com/stretchr/testify/require"
	"go.opentelemetry.io/otel"
	sdk "go.opentelemetry.io/otel/sdk/trace"
	"go.opentelemetry.io/otel/sdk/trace/tracetest"
)

const Secret = "sk-audit-synthetic-secret"
const UID = "author/plugin:1.2.3@0123456789abcdef0123456789abcdef"

type Event struct {
	Message  string            `json:"message"`
	Trace    string            `json:"trace_id"`
	Span     string            `json:"span_id"`
	Identity map[string]string `json:"identity"`
	Attr     map[string]any    `json:"attributes"`
}

type Capture struct {
	mu  sync.Mutex
	buf bytes.Buffer
	*tracetest.SpanRecorder
}

func (c *Capture) Write(b []byte) (int, error) {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.buf.Write(b)
}

func Start(t *testing.T, sampled bool) *Capture {
	t.Helper()
	c := &Capture{SpanRecorder: tracetest.NewSpanRecorder()}
	oldLogger, oldProvider := slog.Default(), otel.GetTracerProvider()
	sampler := sdk.AlwaysSample()
	if !sampled {
		sampler = sdk.NeverSample()
	}
	provider := sdk.NewTracerProvider(sdk.WithSampler(sdk.ParentBased(sampler)), sdk.WithSpanProcessor(c.SpanRecorder))
	otel.SetTracerProvider(provider)
	slog.SetDefault(slog.New(log.NewHandler(log.Options{JSON: true, Out: c, Service: log.ServiceName})))
	t.Cleanup(func() {
		slog.SetDefault(oldLogger)
		otel.SetTracerProvider(oldProvider)
		c.Excludes(t, Secret)
	})
	return c
}

func (c *Capture) Logs() string {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.buf.String()
}

func (c *Capture) Excludes(t *testing.T, secret string) {
	t.Helper()
	require.NotContains(t, c.Logs(), secret)
	for _, s := range c.Ended() {
		require.NotContains(t, fmt.Sprint(s.Name(), s.Status(), s.Attributes(), s.Events(), s.Links()), secret)
	}
}

func (c *Capture) Events(t *testing.T, name string) []Event {
	t.Helper()
	var events []Event
	for line := range bytes.Lines([]byte(c.Logs())) {
		var event Event
		require.NoError(t, json.Unmarshal(line, &event))
		if event.Message == name {
			events = append(events, event)
		}
	}
	return events
}
