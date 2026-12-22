package decoder

import (
	"testing"

	"github.com/stretchr/testify/require"

	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
)

type assetsOnlyDecoder struct {
	PluginDecoder
	declaration plugin_entities.PluginDeclaration
	assets      map[string][]byte
}

func (d *assetsOnlyDecoder) Manifest() (plugin_entities.PluginDeclaration, error) {
	return d.declaration, nil
}

func (d *assetsOnlyDecoder) Assets() (map[string][]byte, error) {
	return d.assets, nil
}

func modelDeclarationWithIcons(small, large plugin_entities.I18nObject) plugin_entities.PluginDeclaration {
	return plugin_entities.PluginDeclaration{
		Model: &plugin_entities.ModelProviderDeclaration{
			IconSmall: &small,
			IconLarge: &large,
		},
	}
}

func TestCheckAssetsValidAcceptsFrFrModelIcons(t *testing.T) {
	decoder := &assetsOnlyDecoder{
		declaration: modelDeclarationWithIcons(
			plugin_entities.I18nObject{EnUS: "small.svg", FrFr: "small_fr.svg"},
			plugin_entities.I18nObject{EnUS: "large.svg", FrFr: "large_fr.svg"},
		),
		assets: map[string][]byte{
			"small.svg":    []byte("<svg/>"),
			"small_fr.svg": []byte("<svg/>"),
			"large.svg":    []byte("<svg/>"),
			"large_fr.svg": []byte("<svg/>"),
		},
	}

	require.NoError(t, (&PluginDecoderHelper{}).CheckAssetsValid(decoder))
}

func TestCheckAssetsValidRejectsMissingFrFrModelIconSmall(t *testing.T) {
	decoder := &assetsOnlyDecoder{
		declaration: modelDeclarationWithIcons(
			plugin_entities.I18nObject{EnUS: "small.svg", FrFr: "missing_fr.svg"},
			plugin_entities.I18nObject{EnUS: "large.svg"},
		),
		assets: map[string][]byte{
			"small.svg": []byte("<svg/>"),
			"large.svg": []byte("<svg/>"),
		},
	}

	err := (&PluginDecoderHelper{}).CheckAssetsValid(decoder)
	require.Error(t, err)
	require.Contains(t, err.Error(), "model icon small fr_FR not found")
}

func TestCheckAssetsValidRejectsMissingFrFrModelIconLarge(t *testing.T) {
	decoder := &assetsOnlyDecoder{
		declaration: modelDeclarationWithIcons(
			plugin_entities.I18nObject{EnUS: "small.svg"},
			plugin_entities.I18nObject{EnUS: "large.svg", FrFr: "missing_fr.svg"},
		),
		assets: map[string][]byte{
			"small.svg": []byte("<svg/>"),
			"large.svg": []byte("<svg/>"),
		},
	}

	err := (&PluginDecoderHelper{}).CheckAssetsValid(decoder)
	require.Error(t, err)
	require.Contains(t, err.Error(), "model icon large fr_FR not found")
}
