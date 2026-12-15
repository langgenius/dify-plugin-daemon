package helper

import (
	"errors"
	"strings"
	"sync"
	"time"

	"github.com/langgenius/dify-plugin-daemon/internal/db"
	"github.com/langgenius/dify-plugin-daemon/internal/types/models"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/cache"
)

var (
	ErrPluginNotFound = errors.New("plugin not found")
)

type memCacheItem struct {
	declaration *plugin_entities.PluginDeclaration
	accessCount int64
	lastAccess  time.Time
}

type memCache struct {
	sync.RWMutex
	items map[string]*memCacheItem
}

var (
	// max number of cached items
	maxMemCacheSize = 1024
	// 600s TTL
	maxTTL = 600 * time.Second

	pluginCache = &memCache{
		items: make(map[string]*memCacheItem),
	}
)

func (c *memCache) get(key string) *plugin_entities.PluginDeclaration {
	// accessCount and lastAccess are mutated on every hit, so a read lock is not
	// enough to inspect them
	c.Lock()
	defer c.Unlock()

	item, exists := c.items[key]
	if !exists {
		return nil
	}

	if time.Since(item.lastAccess) > maxTTL {
		delete(c.items, key)
		return nil
	}

	item.accessCount++
	item.lastAccess = time.Now()

	return item.declaration
}

func (c *memCache) set(key string, declaration *plugin_entities.PluginDeclaration) {
	c.Lock()
	defer c.Unlock()

	// Clean expired items first
	now := time.Now()
	for k, v := range c.items {
		if now.Sub(v.lastAccess) > maxTTL {
			delete(c.items, k)
		}
	}

	// Remove least accessed items if cache is full
	for len(c.items) >= maxMemCacheSize {
		var leastKey string
		var leastCount int64 = -1
		var oldestAccess = time.Now()

		for k, v := range c.items {
			// Prioritize by access count, then by age
			if leastCount == -1 || v.accessCount < leastCount ||
				(v.accessCount == leastCount && v.lastAccess.Before(oldestAccess)) {
				leastCount = v.accessCount
				oldestAccess = v.lastAccess
				leastKey = k
			}
		}

		// nothing left to evict, never spin on a loop that cannot make progress
		if leastKey == "" {
			break
		}

		delete(c.items, leastKey)
	}

	// Add new item
	c.items[key] = &memCacheItem{
		declaration: declaration,
		accessCount: 1,
		lastAccess:  now,
	}
}

const PLUGIN_PACKAGE_LOCK_TTL = 2 * time.Minute

func AcquirePluginPackageLock(
	pluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier,
) (*cache.OwnedLock, error) {
	return cache.AcquireOwnedLock(
		"plugin_package:"+pluginUniqueIdentifier.String(),
		PLUGIN_PACKAGE_LOCK_TTL,
		10*time.Second,
	)
}

func pluginDeclarationCacheKey(
	pluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier,
	runtimeType plugin_entities.PluginRuntimeType,
) string {
	return strings.Join([]string{"declaration_cache", string(runtimeType), pluginUniqueIdentifier.String()}, ":")
}

func CombinedGetPluginDeclaration(
	pluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier,
	runtimeType plugin_entities.PluginRuntimeType,
) (*plugin_entities.PluginDeclaration, error) {
	cacheKey := pluginDeclarationCacheKey(pluginUniqueIdentifier, runtimeType)
	if declaration := pluginCache.get(cacheKey); declaration != nil && declaration.Verified {
		return declaration, nil
	}

	var lock *cache.OwnedLock
	defer func() {
		if lock != nil {
			_ = lock.Unlock()
		}
	}()
	declaration, err := cache.AutoGetWithGetter(
		cacheKey,
		func() (*plugin_entities.PluginDeclaration, error) {
			var err error
			lock, err = AcquirePluginPackageLock(pluginUniqueIdentifier)
			if err != nil {
				return nil, err
			}
			if runtimeType == plugin_entities.PLUGIN_RUNTIME_TYPE_REMOTE {
				// try to fetch the declaration from plugin if it's remote
				plugin, err := db.GetOne[models.Plugin](
					db.Equal("plugin_unique_identifier", pluginUniqueIdentifier.String()),
					db.Equal("install_type", string(plugin_entities.PLUGIN_RUNTIME_TYPE_REMOTE)),
				)
				if err == nil {
					return &plugin.RemoteDeclaration, nil
				}
				if !errors.Is(err, db.ErrDatabaseNotFound) {
					return nil, err
				}
			}

			declaration, err := db.GetOne[models.PluginDeclaration](
				db.Equal("plugin_unique_identifier", pluginUniqueIdentifier.String()),
			)
			if errors.Is(err, db.ErrDatabaseNotFound) {
				// if local path also fails, try remote path as fallback
				plugin, err := db.GetOne[models.Plugin](
					db.Equal("plugin_unique_identifier", pluginUniqueIdentifier.String()),
					db.Equal("install_type", string(plugin_entities.PLUGIN_RUNTIME_TYPE_REMOTE)),
				)
				if err != nil {
					if errors.Is(err, db.ErrDatabaseNotFound) {
						return nil, ErrPluginNotFound
					}
					return nil, err
				}

				return &plugin.RemoteDeclaration, nil
			}

			if err != nil {
				return nil, err
			}

			return &declaration.Declaration, nil
		},
	)

	if err == nil && declaration != nil {
		declaration.NormalizeModelProperties()
		// CBOR cache entries do not pass through JSON/YAML decoding hooks.
		declaration.FillInDefaultValues()
		if declaration.Verified {
			pluginCache.set(cacheKey, declaration)
		}
	}

	return declaration, err
}

func InvalidatePluginPackageDeclarationCache(
	pluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier,
) error {
	return errors.Join(
		deletePluginDeclarationCache(pluginUniqueIdentifier, plugin_entities.PLUGIN_RUNTIME_TYPE_LOCAL),
		deletePluginDeclarationCache(pluginUniqueIdentifier, plugin_entities.PLUGIN_RUNTIME_TYPE_SERVERLESS),
		deletePluginDeclarationCache(pluginUniqueIdentifier, plugin_entities.PLUGIN_RUNTIME_TYPE_REMOTE),
	)
}

func DeletePluginDeclarationCache(
	pluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier,
	runtimeType plugin_entities.PluginRuntimeType,
) {
	_ = deletePluginDeclarationCache(pluginUniqueIdentifier, runtimeType)
}

func deletePluginDeclarationCache(
	pluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier,
	runtimeType plugin_entities.PluginRuntimeType,
) error {
	cacheKey := pluginDeclarationCacheKey(pluginUniqueIdentifier, runtimeType)

	// Clear memory cache
	pluginCache.Lock()
	delete(pluginCache.items, cacheKey)
	pluginCache.Unlock()

	// Clear Redis cache
	// Must use the same type parameter as AutoGetWithGetter in CombinedGetPluginDeclaration
	// so that the generated Redis key matches.
	_, err := cache.AutoDelete[plugin_entities.PluginDeclaration](cacheKey)
	return err
}
