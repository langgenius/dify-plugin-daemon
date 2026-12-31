package service

import (
	"bytes"
	"context"
	"crypto/sha256"
	"fmt"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/internal/audit/audittest"
	"github.com/langgenius/dify-plugin-daemon/internal/db"
	"github.com/langgenius/dify-plugin-daemon/internal/tasks"
	"github.com/langgenius/dify-plugin-daemon/internal/types/models"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/routine"
	"github.com/stretchr/testify/require"
	"go.opentelemetry.io/otel"
)

func TestUploadAuditVerification(t *testing.T) {
	env := setupUploadTestEnv(t, false)
	c := audittest.Start(t, true)
	signed := signedPluginPackage(t, "auditpkg")
	unsigned := bytes.Clone(signed)
	clear(unsigned[len(unsigned)-2:])
	uid := packageIdentifier(t, signed)
	require.Equal(t, uid, packageIdentifier(t, unsigned))
	for _, tc := range []struct {
		pkg       []byte
		requested bool
		code      int
	}{{unsigned, true, -400}, {signed, false, 0}, {[]byte(audittest.Secret), true, -400}} {
		result := UploadPluginPkg(env.config, nil, "tenant", testMultipartFile{bytes.NewReader(tc.pkg)}, tc.requested)
		require.Equal(t, tc.code, result.Code)
	}
	events := c.Events(t, "plugin.package")
	var checks []bool
	for _, e := range events {
		a := e.Attr
		require.Equal(t, uid.String(), a["plugin_unique_identifier"])
		require.Equal(t, uid.Checksum(), a["checksum"])
		require.NotEqual(t, a["raw_sha256"], a["checksum"])
		if a["stage"] == "prepared" {
			checks = append(checks, a["declaration_verified"].(bool))
		}
	}
	require.Equal(t, []bool{false, true}, checks)
	require.Equal(t, "signature_rejected", events[2].Attr["error_class"])
	require.Equal(t, fmt.Sprintf("%x", sha256.Sum256(signed)), events[3].Attr["raw_sha256"])
	require.Equal(t, "persisted", events[len(events)-2].Attr["stage"])
	c.Excludes(t, "<svg")
}

func TestBundleAuditRollback(t *testing.T) {
	for _, existing := range []bool{false, true} {
		t.Run(fmt.Sprint(existing), func(t *testing.T) {
			env := setupUploadTestEnv(t, false)
			first := unsignedPluginPackage(t, "firstaudit")
			second := unsignedPluginPackage(t, "secondaudit")
			firstID, secondID := packageIdentifier(t, first), packageIdentifier(t, second)
			// The second unverified package cannot replace the signed declaration.
			require.NoError(t, db.Create(&models.PluginDeclaration{PluginUniqueIdentifier: secondID.String(), PluginID: secondID.PluginID(), Declaration: plugin_entities.PluginDeclaration{Verified: true}}))
			if existing {
				require.Equal(t, 0, UploadPluginPkg(env.config, nil, "tenant", testMultipartFile{bytes.NewReader(first)}, false).Code)
			}
			c := audittest.Start(t, true)
			bundle := bundleWithPackageDependencies(t, []bundlePackage{{name: "first.difypkg", content: first}, {name: "second.difypkg", content: second}})
			resp := UploadPluginBundle(env.config, nil, "tenant", testMultipartFile{bytes.NewReader(bundle)}, false)
			require.NotEqual(t, 0, resp.Code)
			stages := map[string][]string{}
			for _, e := range c.Events(t, "plugin.package") {
				a := e.Attr
				key := a["plugin_unique_identifier"].(string)
				stages[key] = append(stages[key], a["stage"].(string))
				require.Equal(t, fmt.Sprintf("%x", sha256.Sum256(bundle)), a["raw_sha256"])
				require.NotEmpty(t, a["embedded_raw_sha256"])
			}
			_, err := env.manager.GetPackage(firstID)
			if existing {
				require.NoError(t, err)
				require.Contains(t, stages[firstID.String()], "partial")
			} else {
				require.Error(t, err)
				require.Contains(t, stages[firstID.String()], "rolled_back")
			}
			require.Contains(t, stages[firstID.String()], "persisted")
			require.Contains(t, stages[secondID.String()], "failed")
			stored, err := db.GetOne[models.PluginDeclaration](db.Equal("plugin_unique_identifier", secondID.String()))
			require.NoError(t, err)
			require.True(t, stored.Declaration.Verified)
		})
	}
}

func TestUploadToAsyncInstallAudit(t *testing.T) {
	routine.InitPool(8)
	env := setupUploadTestEnv(t, false)
	c := audittest.Start(t, true)
	ctx, parent := otel.Tracer("test").Start(context.Background(), "parent")
	defer parent.End()
	ctx, cancel := context.WithCancel(audit.WithRequestID(ctx, "request-1"))
	defer cancel()
	g, _ := gin.CreateTestContext(httptest.NewRecorder())
	g.Request = httptest.NewRequestWithContext(ctx, "POST", "/", nil)
	pkg := unsignedPluginPackage(t, "asyncaudit")
	id := packageIdentifier(t, pkg)
	resp := UploadPluginPkg(env.config, g, "tenant", testMultipartFile{bytes.NewReader(pkg)}, false)
	require.Zero(t, resp.Code)
	// Preserve the declaration but cause EnsureRuntime to fail before launching a process.
	require.NoError(t, os.Remove(filepath.Join(env.storageDir, "packages", id.String())))
	resp = InstallMultiplePluginsToTenant(ctx, env.config, "tenant", []plugin_entities.PluginUniqueIdentifier{id}, "github", []map[string]any{{"secret": audittest.Secret}})
	cancel()
	require.Zero(t, resp.Code)
	taskID := resp.Data.(*InstallPluginResponse).TaskID
	require.NotEmpty(t, taskID)
	require.Eventually(t, func() bool {
		for _, span := range c.Ended() {
			if span.Name() == "plugin.install" {
				return true
			}
		}
		return false
	}, 5*time.Second, 5*time.Millisecond)
	task, err := db.GetOne[models.InstallTask](db.Equal("id", taskID))
	require.NoError(t, err)
	require.Equal(t, models.InstallTaskStatusFailed, task.Status)
	require.NoError(t, tasks.DeleteTask(taskID))
	events := c.Events(t, "plugin.install")
	require.Len(t, events, 3)
	require.Equal(t, "ensure_runtime", events[1].Attr["stage"])
	require.Equal(t, "runtime_error", events[2].Attr["error_class"])
	for _, e := range events {
		require.Equal(t, taskID, e.Attr["task_id"])
	}
	for _, e := range append(events, c.Events(t, "plugin.package")...) {
		require.Equal(t, "request-1", e.Attr["request_id"])
		require.Equal(t, parent.SpanContext().TraceID().String(), e.Trace)
		require.Equal(t, id.String(), e.Attr["plugin_unique_identifier"])
	}
}

func TestRegisteredInstallAndUpgradeAudits(t *testing.T) {
	routine.InitPool(8)
	env := setupUploadTestEnv(t, false)
	capture := audittest.Start(t, true)
	const rt = plugin_entities.PLUGIN_RUNTIME_TYPE_LOCAL
	const uid = plugin_entities.PluginUniqueIdentifier(audittest.UID)
	old := plugin_entities.PluginUniqueIdentifier(strings.Replace(uid.String(), "1.2.3", "1.0.1", 1))
	ctx := audit.WithRequestID(context.Background(), "request-2")
	declaration := &plugin_entities.PluginDeclaration{}
	for _, pair := range [][2]plugin_entities.PluginUniqueIdentifier{{old, uid}, {uid, old}} {
		reg, err := createInstallTasks([]string{"tenant"}, buildTaskStatuses([]plugin_entities.PluginUniqueIdentifier{pair[1]}, []*plugin_entities.PluginDeclaration{declaration}, "marketplace"))
		require.NoError(t, err)
		tasks.ProcessUpgradeJob(ctx, env.manager, reg.References(), rt, "marketplace", tasks.PluginUpgradeJob{
			OriginalIdentifier: pair[0], NewIdentifier: pair[1], Meta: map[string]any{"token": audittest.Secret},
		})
		require.NoError(t, tasks.DeleteTask(reg.PrimaryID()))
		events := capture.Events(t, "plugin.upgrade")
		last := events[len(events)-1]
		require.Equal(t, reg.PrimaryID(), last.Attr["task_id"])
		require.Equal(t, "runtime_error", last.Attr["error_class"])
		require.Equal(t, pair[0].String(), last.Attr["old_plugin_unique_identifier"])
		require.Equal(t, pair[1].String(), last.Attr["new_plugin_unique_identifier"])
	}
	require.NoError(t, db.Create(&models.PluginInstallation{TenantID: "tenant", PluginID: uid.PluginID(), PluginUniqueIdentifier: uid.String(), RuntimeType: string(rt)}))
	reg, err := createInstallTasks([]string{"tenant"}, buildTaskStatuses([]plugin_entities.PluginUniqueIdentifier{uid}, []*plugin_entities.PluginDeclaration{declaration}, "package"))
	require.NoError(t, err)
	tasks.ProcessInstallJob(ctx, env.manager, reg.References(), rt, "package", tasks.PluginInstallJob{Identifier: uid, Declaration: declaration})
	require.NoError(t, tasks.DeleteTask(reg.PrimaryID()))
	events := capture.Events(t, "plugin.install")
	require.Len(t, events, 3)
	require.Equal(t, "fast_path", events[1].Attr["stage"])
	require.Equal(t, "success", events[2].Attr["outcome"])
	require.Equal(t, reg.PrimaryID(), events[2].Attr["task_id"])
}
