package app

import (
	"encoding/json"
	"fmt"
	"io"
	"regexp"
	"strings"

	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/validators"
)

type endpointRoute struct {
	plugin, method, path string
}

type EndpointDisconnectPolicyOverrides map[endpointRoute]plugin_entities.EndpointDisconnectPolicy

var endpointPluginID = regexp.MustCompile(`^(?:[a-z0-9_-]{1,64}/)?[a-z0-9_-]{1,255}$`)

// NormalizeEndpointPath accepts paths relative to the hook. Preserve trailing
// slashes, case and path segments, which can distinguish different SDK routes.
func NormalizeEndpointPath(path string) string {
	return "/" + strings.TrimPrefix(path, "/")
}

// Decode implements envconfig.Decoder so malformed overrides fail at startup.
func (o *EndpointDisconnectPolicyOverrides) Decode(value string) error {
	if strings.TrimSpace(value) == "" {
		*o = nil
		return nil
	}
	var rules []struct {
		PluginID   string                                   `json:"plugin_id"`
		Identifier plugin_entities.PluginUniqueIdentifier   `json:"plugin_unique_identifier"`
		Method     plugin_entities.EndpointMethod           `json:"method" validate:"required,is_available_endpoint_method"`
		Path       string                                   `json:"path" validate:"required"`
		Policy     plugin_entities.EndpointDisconnectPolicy `json:"policy" validate:"required,oneof=continue cancel"`
	}
	decoder := json.NewDecoder(strings.NewReader(value))
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(&rules); err != nil {
		return err
	}
	if rules == nil || decoder.Decode(new(any)) != io.EOF {
		return fmt.Errorf("expected a single JSON array of endpoint disconnect rules")
	}
	overrides := make(EndpointDisconnectPolicyOverrides, len(rules))
	for i, rule := range rules {
		if err := validators.GlobalEntitiesValidator.Struct(rule); err != nil {
			return fmt.Errorf("rule %d: %w", i, err)
		}
		plugin := rule.PluginID
		if rule.Identifier != "" {
			if plugin != "" || rule.Identifier.Validate() != nil {
				return fmt.Errorf("rule %d: specify only a valid plugin_unique_identifier or plugin_id", i)
			}
			plugin = rule.Identifier.String()
		} else if !endpointPluginID.MatchString(plugin) {
			return fmt.Errorf("rule %d: invalid or missing plugin_id", i)
		}
		if strings.ContainsAny(rule.Path, "?#*<> {}") {
			return fmt.Errorf("rule %d: expected a literal endpoint path", i)
		}
		key := endpointRoute{plugin, string(rule.Method), NormalizeEndpointPath(rule.Path)}
		if _, exists := overrides[key]; exists {
			return fmt.Errorf("rule %d: duplicate endpoint disconnect override", i)
		}
		overrides[key] = rule.Policy
	}
	*o = overrides
	return nil
}

func (o EndpointDisconnectPolicyOverrides) Lookup(id plugin_entities.PluginUniqueIdentifier, method, path string) plugin_entities.EndpointDisconnectPolicy {
	if policy := o[endpointRoute{id.String(), method, path}]; policy != "" {
		return policy
	}
	return o[endpointRoute{id.PluginID(), method, path}]
}
