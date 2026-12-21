package plugin_entities

import (
	"encoding/json"
	"testing"

	"github.com/langgenius/dify-plugin-daemon/pkg/utils/parser"
	"github.com/langgenius/dify-plugin-daemon/pkg/validators"
	"github.com/stretchr/testify/require"
	"gopkg.in/yaml.v3"
)

func TestEndpointDisconnectPolicy(t *testing.T) {
	for _, policy := range []EndpointDisconnectPolicy{"", EndpointDisconnectPolicyContinue, EndpointDisconnectPolicyCancel} {
		t.Run("policy="+string(policy), func(t *testing.T) {
			provider := EndpointProviderDeclaration{Endpoints: []EndpointDeclaration{{
				Path: "/sse", Method: EndpointMethodGet, OnClientDisconnect: policy,
			}}}
			require.NoError(t, validators.GlobalEntitiesValidator.Struct(provider))
			for _, format := range []struct {
				marshal   func(any) ([]byte, error)
				unmarshal func([]byte, any) error
			}{{yaml.Marshal, yaml.Unmarshal}, {json.Marshal, json.Unmarshal}} {
				data, err := format.marshal(provider)
				require.NoError(t, err)
				if policy == "" {
					require.NotContains(t, string(data), "on_client_disconnect")
				}
				var got EndpointProviderDeclaration
				require.NoError(t, format.unmarshal(data, &got))
				require.Equal(t, provider.Endpoints, got.Endpoints)
			}
			data, err := parser.MarshalCBOR(provider)
			require.NoError(t, err)
			cached, err := parser.UnmarshalCBOR[EndpointProviderDeclaration](data)
			require.NoError(t, err)
			require.Equal(t, provider.Endpoints, cached.Endpoints)
		})
	}
	invalid := EndpointDeclaration{Path: "/sse", Method: EndpointMethodGet, OnClientDisconnect: "abort"}
	require.Error(t, validators.GlobalEntitiesValidator.Struct(invalid))
	_, err := parser.UnmarshalYaml[EndpointDeclaration]("path: /sse\nmethod: GET\non_client_disconnect: abort")
	require.Error(t, err)
	_, err = parser.UnmarshalYaml[EndpointProviderDeclaration]("endpoints:\n  - {path: /sse, method: GET, on_client_disconnect: abort}")
	require.Error(t, err)
	require.Error(t, json.Unmarshal([]byte(`{"endpoints":[{"path":"/sse","method":"GET","on_client_disconnect":"abort"}]}`), &EndpointProviderDeclaration{}))
}

func TestUnmarshalEndpointDeclarationFromYaml(t *testing.T) {
	const data = `settings:
  - name: api_key
    type: secret-input
    required: true
    label:
      en_US: API key
      zh_Hans: API key
      pt_BR: API key
    placeholder:
      en_US: Please input your API key
      zh_Hans: 请输入你的 API key
      pt_BR: Please input your API key
endpoints:
  - endpoints/duck.yaml
  - endpoints/neko.yaml
`

	dec, err := parser.UnmarshalYamlBytes[EndpointProviderDeclaration]([]byte(data))
	if err != nil {
		t.Fatalf("Failed to unmarshal EndpointProviderDeclaration: %v", err)
	}

	if len(dec.EndpointFiles) != 2 {
		t.Fatalf("Failed to unmarshal EndpointProviderDeclaration: %v", err)
	}
}

func TestUnmarshalEndpointDeclarationFromYaml2(t *testing.T) {
	const data = `settings:
  - name: api_key
    type: secret-input
    required: true
    label:
      en_US: API key
      zh_Hans: API key
      pt_BR: API key
    placeholder:
      en_US: Please input your API key
      zh_Hans: 请输入你的 API key
      pt_BR: Please input your API key
endpoints:
  - path: "/duck/<app_id>"
    method: "GET"`

	dec, err := parser.UnmarshalYamlBytes[EndpointProviderDeclaration]([]byte(data))
	if err != nil {
		t.Fatalf("Failed to unmarshal EndpointProviderDeclaration: %v", err)
	}

	if len(dec.Endpoints) != 1 {
		t.Fatalf("Failed to unmarshal EndpointProviderDeclaration: %v", err)
	}
}

func TestUnmarshalEndpointDeclarationFromJSON(t *testing.T) {
	const data = `{
		"settings": [
			{
				"name": "api_key",
				"type": "secret-input",
				"required": true,
				"label": {
					"en_US": "API key",
					"zh_Hans": "API key",
					"pt_BR": "API key"
				},
				"placeholder": {
					"en_US": "Please input your API key",
					"zh_Hans": "请输入你的 API key",
					"pt_BR": "Please input your API key"
				}
			}
		],
		"endpoints": [
			"endpoints/duck.yaml",
			"endpoints/neko.yaml"
		]
	}`

	dec, err := parser.UnmarshalJsonBytes[EndpointProviderDeclaration]([]byte(data))
	if err != nil {
		t.Fatalf("Failed to unmarshal EndpointProviderDeclaration from JSON: %v", err)
	}

	if len(dec.EndpointFiles) != 2 {
		t.Fatalf("Failed to unmarshal EndpointProviderDeclaration from JSON: expected 1 endpoint, got %d", len(dec.Endpoints))
	}

	if len(dec.Settings) != 1 {
		t.Fatalf("Failed to unmarshal EndpointProviderDeclaration from JSON: expected 1 setting, got %d", len(dec.Settings))
	}
}

func TestUnmarshalEndpointDeclarationFromJSON2(t *testing.T) {
	const data = `{
		"settings": [
			{
				"name": "api_key",
				"type": "secret-input",
				"required": true,
				"label": {
					"en_US": "API key",
					"zh_Hans": "API key",
					"pt_BR": "API key"
				},
				"placeholder": {
					"en_US": "Please input your API key",
					"zh_Hans": "请输入你的 API key",
					"pt_BR": "Please input your API key"
				}
			}
		],
		"endpoints": [
			{
				"path": "/duck/<app_id>",
				"method": "GET"
			}
		]
	}`

	dec, err := parser.UnmarshalJsonBytes[EndpointProviderDeclaration]([]byte(data))
	if err != nil {
		t.Fatalf("Failed to unmarshal EndpointProviderDeclaration from JSON: %v", err)
	}

	if len(dec.Endpoints) != 1 {
		t.Fatalf("Failed to unmarshal EndpointProviderDeclaration from JSON: expected 1 endpoint, got %d", len(dec.Endpoints))
	}

	if len(dec.Settings) != 1 {
		t.Fatalf("Failed to unmarshal EndpointProviderDeclaration from JSON: expected 1 setting, got %d", len(dec.Settings))
	}
}
