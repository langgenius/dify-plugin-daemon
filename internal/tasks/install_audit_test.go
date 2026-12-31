package tasks

import (
	"context"
	"strings"
	"sync"
	"testing"

	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/internal/audit/audittest"
	"github.com/langgenius/dify-plugin-daemon/internal/types/models"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/stretchr/testify/require"
)

func TestConcurrentTaskAuditUsesRegistration(t *testing.T) {
	capture := audittest.Start(t, false)
	registry := InstallTaskRegistry{Order: []string{"tenant-b", "missing", "tenant-a"}, Tasks: map[string]*models.InstallTask{
		"tenant-a": {Model: models.Model{ID: "task-2"}, TenantID: "tenant-a"},
		"tenant-b": {Model: models.Model{ID: "task-1"}, TenantID: "tenant-b"},
	}}
	refs := registry.References()
	require.Equal(t, []InstallTaskRef{{"tenant-b", "task-1"}, {"tenant-a", "task-2"}}, refs)
	clear(registry.Tasks)
	ctx := audit.WithRequestID(context.Background(), "request-1")
	const newer = plugin_entities.PluginUniqueIdentifier(audittest.UID)
	older := plugin_entities.PluginUniqueIdentifier(strings.Replace(audittest.UID, "1.2.3", "1.0.0", 1))
	var wg sync.WaitGroup
	for _, test := range []struct {
		source         string
		oldUID, newUID plugin_entities.PluginUniqueIdentifier
		class          string
	}{
		{"marketplace", "", newer, "none"}, {"custom", "", newer, "persist"}, {"github", older, newer, "none"}, {"package", newer, older, "runtime_error"},
	} {
		wg.Go(func() {
			events := startInstallAudit(ctx, refs, plugin_entities.PLUGIN_RUNTIME_TYPE_LOCAL, test.source, test.oldUID, test.newUID)
			events.stage("ensure_runtime")
			events.class = test.class
			events.finish()
		})
	}
	wg.Wait()
	for _, name := range []string{"plugin.install", "plugin.upgrade"} {
		events := capture.Events(t, name)
		require.Len(t, events, 12)
		for _, e := range events {
			expected := map[string]string{"tenant-a": "task-2", "tenant-b": "task-1"}
			require.Equal(t, expected[e.Identity["tenant_id"]], e.Attr["task_id"])
			require.Equal(t, "unknown", e.Identity["user_id"])
			require.Equal(t, "request-1", e.Attr["request_id"])
			switch e.Attr["source"] {
			case "github":
				require.Equal(t, older.String(), e.Attr["old_plugin_unique_identifier"])
				require.Equal(t, newer.String(), e.Attr["new_plugin_unique_identifier"])
			case "package":
				require.Equal(t, newer.String(), e.Attr["old_plugin_unique_identifier"])
				require.Equal(t, older.String(), e.Attr["new_plugin_unique_identifier"])
			}
		}
	}
	require.Empty(t, capture.Ended())
}
