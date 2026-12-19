package service

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/langgenius/dify-plugin-daemon/internal/types/app"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/stretchr/testify/require"
)

const endpointPlugin = plugin_entities.PluginUniqueIdentifier("author/plugin:1.0.0@0123456789abcdef0123456789abcdef")

func TestEndpointDisconnectPolicy(t *testing.T) {
	const (
		cancel = plugin_entities.EndpointDisconnectPolicyCancel
		keep   = plugin_entities.EndpointDisconnectPolicyContinue
	)
	cfg := &app.Config{EndpointCancelGETSSEOnDisconnect: true}
	require.NoError(t, cfg.EndpointDisconnectPolicyOverrides.Decode(`[
		{"plugin_id":"author/plugin","method":"GET","path":"keep","policy":"continue"},
		{"plugin_id":"author/plugin","method":"POST","path":"/stop","policy":"cancel"},
		{"plugin_id":"other/plugin","method":"GET","path":"/sse","policy":"continue"}
	]`))
	routes := []plugin_entities.EndpointDeclaration{
		{Method: "GET", Path: "/keep", OnClientDisconnect: cancel},
		{Method: "POST", Path: "/stop", OnClientDisconnect: keep},
		{Method: "GET", Path: "/explicit", OnClientDisconnect: keep},
		{Method: "POST", Path: "explicit", OnClientDisconnect: cancel},
		{Method: "GET", Path: "/duplicate"},
		{Method: "GET", Path: "/duplicate", OnClientDisconnect: cancel},
		{Method: "GET", Path: "/items/<id>", OnClientDisconnect: cancel},
		{Method: "GET", Path: "/items/all", OnClientDisconnect: keep},
		{Method: "POST", Path: "/hooks/*"},
		{Method: "POST", Path: "/hooks/a", OnClientDisconnect: cancel},
	}
	for _, tc := range []struct {
		method, path     string
		resume, disabled bool
		want             plugin_entities.EndpointDisconnectPolicy
	}{
		{"GET", "/keep", false, false, keep},
		{"POST", "/stop", false, true, cancel},
		{"GET", "/stop", false, false, ""},
		{"GET", "/keep/", false, false, ""},
		{"GET", "/explicit", false, false, keep},
		{"POST", "/explicit", true, true, cancel},
		{"GET", "/duplicate", false, false, ""},
		{"GET", "/items/all", false, false, ""},
		{"GET", "/items/42", false, false, ""},
		{"POST", "/hooks/a", false, false, keep},
		{"GET", "/sse", false, false, ""},
		{"GET", "/sse", false, true, keep},
		{"GET", "/sse", true, false, keep},
		{"HEAD", "/sse", false, false, keep},
		{"PUT", "/sse", false, false, keep},
		{"DELETE", "/sse", false, false, keep},
		{"POST", "/sse", false, false, keep},
		{"POST", "/messages/", false, false, keep},
		{"POST", "/mcp", false, false, keep},
	} {
		request := httptest.NewRequest(tc.method, tc.path+"?ignored=1", nil)
		request.Header.Add("Last-Event-ID", "")
		if tc.resume {
			request.Header.Add("Last-Event-ID", "42")
		}
		cfg.EndpointCancelGETSSEOnDisconnect = !tc.disabled
		require.Equal(t, tc.want, endpointDisconnectPolicy(cfg, endpointPlugin, routes, request, tc.path), "%+v", tc)
	}
}

func TestIsEndpointEventStream(t *testing.T) {
	const sse = "text/event-stream"
	for _, tc := range []struct {
		status int
		types  []string
		want   bool
	}{
		{200, []string{sse}, true},
		{200, []string{"", "Text/Event-Stream; charset=utf-8", sse}, true},
		{200, nil, false},
		{200, []string{"", " "}, false},
		{200, []string{"application/json"}, false},
		{200, []string{sse, "text/plain"}, false},
		{200, []string{sse + "; charset"}, false},
		{200, []string{sse + ", " + sse}, false},
		{201, []string{sse}, false},
		{500, []string{sse}, false},
	} {
		require.Equal(t, tc.want, isEndpointEventStream(tc.status, http.Header{"Content-Type": tc.types}), "%+v", tc)
	}
}
