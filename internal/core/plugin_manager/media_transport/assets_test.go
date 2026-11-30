package media_transport

import (
	"testing"

	cloudoss "github.com/langgenius/dify-cloud-kit/oss"
	"github.com/langgenius/dify-cloud-kit/oss/factory"
	"github.com/stretchr/testify/require"

	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
)

func newLocalMediaBucket(t *testing.T) *MediaBucket {
	t.Helper()

	storage, err := factory.Load("local", cloudoss.OSSArgs{
		Local: &cloudoss.Local{Path: t.TempDir()},
	})
	require.NoError(t, err)

	return NewAssetsBucket(storage, "assets", 10)
}

func TestRemapAssetsRemapsFrFrModelIcon(t *testing.T) {
	bucket := newLocalMediaBucket(t)
	declaration := &plugin_entities.PluginDeclaration{
		Model: &plugin_entities.ModelProviderDeclaration{
			IconSmall: &plugin_entities.I18nObject{EnUS: "icon.svg", FrFr: "icon_fr.svg"},
		},
	}
	assets := map[string][]byte{
		"icon.svg":    []byte("<svg>en</svg>"),
		"icon_fr.svg": []byte("<svg>fr</svg>"),
	}

	ids, err := bucket.RemapAssets(declaration, assets)
	require.NoError(t, err)
	require.Len(t, ids, 2)
	require.NotEqual(t, "icon_fr.svg", declaration.Model.IconSmall.FrFr)
	require.NotEqual(t, declaration.Model.IconSmall.EnUS, declaration.Model.IconSmall.FrFr)

	stored, err := bucket.Get(declaration.Model.IconSmall.FrFr)
	require.NoError(t, err)
	require.Equal(t, []byte("<svg>fr</svg>"), stored)
}

func TestRemapAssetsFailsOnMissingFrFrModelIcon(t *testing.T) {
	bucket := newLocalMediaBucket(t)
	declaration := &plugin_entities.PluginDeclaration{
		Model: &plugin_entities.ModelProviderDeclaration{
			IconSmall: &plugin_entities.I18nObject{EnUS: "icon.svg", FrFr: "missing_fr.svg"},
		},
	}
	assets := map[string][]byte{"icon.svg": []byte("<svg/>")}

	_, err := bucket.RemapAssets(declaration, assets)
	require.Error(t, err)
	require.Contains(t, err.Error(), "model icon small fr_FR")
}
