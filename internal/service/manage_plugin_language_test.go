package service

import (
	"testing"

	"github.com/stretchr/testify/require"

	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
)

func TestLocalizedPluginListTextLanguages(t *testing.T) {
	value := plugin_entities.I18nObject{
		EnUS:   "Weather",
		ZhHans: "天气",
		JaJp:   "天気",
		PtBr:   "Clima",
		FrFr:   "Météo",
	}

	cases := map[string]string{
		"en_US":   "Weather",
		"zh_Hans": "天气",
		"ja_JP":   "天気",
		"pt_BR":   "Clima",
		"fr_FR":   "Météo",
		"de_DE":   "Weather",
		"":        "Weather",
	}
	for language, expected := range cases {
		require.Equal(t, expected, localizedPluginListText(value, language), language)
	}
}

func TestLocalizedPluginListTextFrFrFallsBackToEnUS(t *testing.T) {
	value := plugin_entities.I18nObject{EnUS: "Weather", PtBr: "Clima"}
	require.Equal(t, "Weather", localizedPluginListText(value, "fr_FR"))
}
