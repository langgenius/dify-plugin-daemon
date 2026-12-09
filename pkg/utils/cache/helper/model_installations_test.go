package helper

import (
	"strings"
	"testing"

	miniredis "github.com/alicebob/miniredis/v2"
	"github.com/langgenius/dify-plugin-daemon/internal/db"
	"github.com/langgenius/dify-plugin-daemon/internal/types/models"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/cache"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

const (
	TEST_TENANT_ID = "8f2c1b6e-3a4d-4f5e-9a7b-1c2d3e4f5a6b"
	// deliberately all different, so confusing any two of them fails a test
	TEST_PLUGIN_UNIQUE_IDENTIFIER = "acme/vertex-connector:0.4.1@0123456789abcdef"
	TEST_PLUGIN_ID                = "acme/vertex-connector"
	TEST_ROW_PROVIDER             = "row-provider"
	TEST_DECLARATION_PROVIDER     = "declaration-provider"
)

func setupModelInstallationsTest(t *testing.T) {
	t.Helper()

	SetModelInstallationsCacheEnabled(true)
	t.Cleanup(func() {
		SetModelInstallationsCacheEnabled(false)
	})

	redisServer := miniredis.RunT(t)
	require.NoError(t, cache.InitRedisClient(redisServer.Addr(), cache.RedisCredentials{}, false, 0, nil))
	t.Cleanup(func() {
		_ = cache.Close()
	})

	gormDB, err := gorm.Open(
		sqlite.Open("file:"+strings.ReplaceAll(t.Name(), "/", "_")+"?mode=memory&cache=shared"),
		&gorm.Config{},
	)
	require.NoError(t, err)
	require.NoError(t, gormDB.AutoMigrate(
		&models.AIModelInstallation{},
		&models.PluginDeclaration{},
	))
	db.DifyPluginDB = gormDB
	t.Cleanup(func() {
		if sqlDB, err := gormDB.DB(); err == nil {
			_ = sqlDB.Close()
		}
	})

	require.NoError(t, gormDB.Create(&models.PluginDeclaration{
		PluginUniqueIdentifier: TEST_PLUGIN_UNIQUE_IDENTIFIER,
		PluginID:               TEST_PLUGIN_ID,
		Declaration: plugin_entities.PluginDeclaration{
			Model: &plugin_entities.ModelProviderDeclaration{
				Provider: TEST_DECLARATION_PROVIDER,
			},
		},
	}).Error)

	require.NoError(t, gormDB.Create(&models.AIModelInstallation{
		PluginID:               TEST_PLUGIN_ID,
		PluginUniqueIdentifier: TEST_PLUGIN_UNIQUE_IDENTIFIER,
		TenantID:               TEST_TENANT_ID,
		Provider:               TEST_ROW_PROVIDER,
	}).Error)

	t.Cleanup(func() {
		DeletePluginDeclarationCache(
			plugin_entities.PluginUniqueIdentifier(TEST_PLUGIN_UNIQUE_IDENTIFIER),
			plugin_entities.PLUGIN_RUNTIME_TYPE_LOCAL,
		)
	})
}

func deleteInstallationRows(t *testing.T) {
	t.Helper()
	require.NoError(t, db.DifyPluginDB.
		Where("tenant_id = ?", TEST_TENANT_ID).
		Delete(&models.AIModelInstallation{}).Error)
}

func TestCombinedListModelInstallationsServesCachedPageAfterRowsChange(t *testing.T) {
	setupModelInstallationsTest(t)

	first, err := CombinedListModelInstallations(TEST_TENANT_ID, 1, 256)
	require.NoError(t, err)
	require.Len(t, first, 1)
	assert.Equal(t, TEST_ROW_PROVIDER, first[0].Provider)
	assert.Equal(t, TEST_PLUGIN_ID, first[0].PluginID)
	require.NotNil(t, first[0].Declaration)
	assert.Equal(t, TEST_DECLARATION_PROVIDER, first[0].Declaration.Provider)

	deleteInstallationRows(t)

	cached, err := CombinedListModelInstallations(TEST_TENANT_ID, 1, 256)
	require.NoError(t, err)
	assert.Len(t, cached, 1, "a cache hit must not reach the database")

	DeleteModelInstallationsCache(TEST_TENANT_ID)

	fresh, err := CombinedListModelInstallations(TEST_TENANT_ID, 1, 256)
	require.NoError(t, err)
	assert.Empty(t, fresh)
}

func TestCombinedListModelInstallationsBypassesCacheWhenDisabled(t *testing.T) {
	setupModelInstallationsTest(t)
	SetModelInstallationsCacheEnabled(false)

	first, err := CombinedListModelInstallations(TEST_TENANT_ID, 1, 256)
	require.NoError(t, err)
	require.Len(t, first, 1)

	exists, err := cache.Exist(ModelInstallationsCacheKey(TEST_TENANT_ID))
	require.NoError(t, err)
	assert.Zero(t, exists, "a disabled cache must not write the tenant key")

	deleteInstallationRows(t)

	fresh, err := CombinedListModelInstallations(TEST_TENANT_ID, 1, 256)
	require.NoError(t, err)
	assert.Empty(t, fresh, "a disabled cache must always reach the database")
}

func TestCombinedListModelInstallationsCachesEachPageSeparately(t *testing.T) {
	setupModelInstallationsTest(t)

	gormDB := db.DifyPluginDB
	sqlDB, err := gormDB.DB()
	require.NoError(t, err)
	sqlDB.SetMaxOpenConns(1) // SQLite's reverse_unordered_selects setting is connection-local.

	var existing models.AIModelInstallation
	require.NoError(t, gormDB.Where("tenant_id = ?", TEST_TENANT_ID).Take(&existing).Error)
	second := models.AIModelInstallation{
		Model: models.Model{
			ID:        "ffffffff-ffff-7fff-bfff-ffffffffffff",
			CreatedAt: existing.CreatedAt,
		},
		PluginID:               TEST_PLUGIN_ID,
		PluginUniqueIdentifier: TEST_PLUGIN_UNIQUE_IDENTIFIER,
		TenantID:               TEST_TENANT_ID,
		Provider:               "second-provider",
	}
	require.NoError(t, gormDB.Session(&gorm.Session{SkipHooks: true}).Create(&second).Error)

	firstPage, err := CombinedListModelInstallations(TEST_TENANT_ID, 1, 1)
	require.NoError(t, err)
	require.Len(t, firstPage, 1)

	// Simulate a different scan order between requests when the query has no ORDER BY.
	require.NoError(t, gormDB.Exec("PRAGMA reverse_unordered_selects = ON").Error)
	secondPage, err := CombinedListModelInstallations(TEST_TENANT_ID, 2, 1)
	require.NoError(t, err)
	require.Len(t, secondPage, 1)
	require.NotEqual(t, firstPage[0].ID, secondPage[0].ID)
	assert.Equal(t, second.ID, firstPage[0].ID)
	assert.Equal(t, existing.ID, secondPage[0].ID)

	deleteInstallationRows(t)
	for page, want := range [][]AIModelInstallationWithDeclaration{firstPage, secondPage} {
		cached, err := CombinedListModelInstallations(TEST_TENANT_ID, page+1, 1)
		require.NoError(t, err)
		require.Len(t, cached, 1)
		assert.Equal(t, want[0].ID, cached[0].ID)
	}

	DeleteModelInstallationsCache(TEST_TENANT_ID)
	for page := 1; page <= 2; page++ {
		afterInvalidation, err := CombinedListModelInstallations(TEST_TENANT_ID, page, 1)
		require.NoError(t, err)
		assert.Empty(t, afterInvalidation, "one delete must drop every cached page")
	}
}
