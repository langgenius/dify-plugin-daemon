package plugin_entities

import (
	"encoding/json"
	"strings"
	"testing"

	"github.com/stretchr/testify/require"
	"gopkg.in/yaml.v3"

	"github.com/langgenius/dify-plugin-daemon/pkg/validators"
)

func TestI18nObjectFrFrYAMLRoundTrip(t *testing.T) {
	source := []byte("en_US: Temperature\nfr_FR: Température\n")

	var object I18nObject
	require.NoError(t, yaml.Unmarshal(source, &object))
	require.Equal(t, "Temperature", object.EnUS)
	require.Equal(t, "Température", object.FrFr)

	encoded, err := yaml.Marshal(object)
	require.NoError(t, err)
	require.Contains(t, string(encoded), "fr_FR: Température")

	var decoded I18nObject
	require.NoError(t, yaml.Unmarshal(encoded, &decoded))
	require.Equal(t, object, decoded)
}

func TestI18nObjectFrFrJSONRoundTrip(t *testing.T) {
	source := []byte(`{"en_US":"Max Tokens","fr_FR":"Nombre maximal de jetons"}`)

	var object I18nObject
	require.NoError(t, json.Unmarshal(source, &object))
	require.Equal(t, "Nombre maximal de jetons", object.FrFr)

	encoded, err := json.Marshal(object)
	require.NoError(t, err)
	require.JSONEq(t, string(source), string(encoded))
}

func TestI18nObjectFrFrOmittedWhenEmpty(t *testing.T) {
	encodedJSON, err := json.Marshal(I18nObject{EnUS: "Label"})
	require.NoError(t, err)
	require.NotContains(t, string(encodedJSON), "fr_FR")

	encodedYAML, err := yaml.Marshal(I18nObject{EnUS: "Label"})
	require.NoError(t, err)
	require.NotContains(t, string(encodedYAML), "fr_FR")
}

func TestI18nObjectFrFrValidation(t *testing.T) {
	valid := I18nObject{EnUS: "Label", FrFr: strings.Repeat("é", 1023)}
	require.NoError(t, validators.GlobalEntitiesValidator.Struct(valid))

	tooLong := I18nObject{EnUS: "Label", FrFr: strings.Repeat("é", 1024)}
	err := validators.GlobalEntitiesValidator.Struct(tooLong)
	require.Error(t, err)
	require.Contains(t, err.Error(), "FrFr")
}

func TestNewI18nObjectFillsFrFr(t *testing.T) {
	object := NewI18nObject("Default")
	require.Equal(t, "Default", object.FrFr)
	require.Equal(t, "Default", object.EnUS)
}

func TestParameterRuleTemplateHasFrFrWherePtBrExists(t *testing.T) {
	for name, rule := range PARAMETER_RULE_TEMPLATE {
		for _, object := range []*I18nObject{rule.Label, rule.Help} {
			if object == nil || object.PtBr == "" {
				continue
			}
			require.NotEmpty(t, object.FrFr, "missing fr_FR translation for %s", name)
		}
	}
	require.Equal(t, "Température", PARAMETER_RULE_TEMPLATE[TEMPERATURE].Label.FrFr)
	require.Equal(t, "Nombre maximal de jetons", PARAMETER_RULE_TEMPLATE[MAX_TOKENS].Label.FrFr)
}
