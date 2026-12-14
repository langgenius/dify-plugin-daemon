package service

import (
	"mime"
	"net/http"
	"strings"

	"github.com/langgenius/dify-plugin-daemon/internal/types/app"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
)

// An empty decision means only the plugin's response can decide: cancel for
// an unambiguous 200 event stream, continue for everything else.
func endpointDisconnectPolicy(
	config *app.Config,
	id plugin_entities.PluginUniqueIdentifier,
	endpoints []plugin_entities.EndpointDeclaration,
	request *http.Request,
	path string,
) plugin_entities.EndpointDisconnectPolicy {
	path = app.NormalizeEndpointPath(path)
	if policy := config.EndpointDisconnectPolicyOverrides.Lookup(id, request.Method, path); policy != "" {
		return policy
	}
	if policy := declaredDisconnectPolicy(endpoints, request.Method, path); policy != "" {
		return policy
	}
	if !config.EndpointCancelGETSSEOnDisconnect || request.Method != http.MethodGet {
		return plugin_entities.EndpointDisconnectPolicyContinue
	}
	for name, values := range request.Header {
		if strings.EqualFold(name, "Last-Event-ID") {
			for _, value := range values {
				if strings.TrimSpace(value) != "" {
					return plugin_entities.EndpointDisconnectPolicyContinue
				}
			}
		}
	}
	return ""
}

func declaredDisconnectPolicy(endpoints []plugin_entities.EndpointDeclaration, method, path string) plugin_entities.EndpointDisconnectPolicy {
	var policy plugin_entities.EndpointDisconnectPolicy
	matched := false
	for _, endpoint := range endpoints {
		if string(endpoint.Method) != method {
			continue
		}
		route := app.NormalizeEndpointPath(endpoint.Path)
		// The SDK owns dynamic routing. A possible overlap invalidates even
		// a literal match. Don't try to reproduce its converter precedence.
		if i := strings.IndexAny(route, "<*{:"); i >= 0 {
			if strings.HasPrefix(path, route[:i]) {
				return ""
			}
			continue
		}
		if route == path {
			if matched {
				return ""
			}
			matched = true
			policy = endpoint.OnClientDisconnect
		}
	}
	return policy
}

func isEndpointEventStream(status int, headers http.Header) bool {
	if status != http.StatusOK {
		return false
	}
	found := false
	for name, values := range headers {
		if !strings.EqualFold(name, "Content-Type") {
			continue
		}
		for _, value := range values {
			if strings.TrimSpace(value) == "" {
				continue
			}
			mediaType, _, err := mime.ParseMediaType(value)
			if err != nil || !strings.EqualFold(mediaType, "text/event-stream") {
				return false
			}
			found = true
		}
	}
	return found
}
