package tasks

import (
	"context"

	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"go.opentelemetry.io/otel/attribute"
)

// InstallTaskRef is a snapshot of the association made at registration. Neither
// task order nor the existence of a task row at completion establishes identity.
type InstallTaskRef struct{ TenantID, TaskID string }

func (r *InstallTaskRegistry) References() []InstallTaskRef {
	refs := make([]InstallTaskRef, 0, len(r.Order))
	for _, tenant := range r.Order {
		if task := r.Tasks[tenant]; task != nil {
			refs = append(refs, InstallTaskRef{TenantID: tenant, TaskID: task.ID})
		}
	}
	return refs
}

type installAudit struct {
	ops   []*audit.Operation
	ids   []string
	class string
}

func startInstallAudit(ctx context.Context, refs []InstallTaskRef, runtimeType plugin_entities.PluginRuntimeType, source string, oldUID, newUID plugin_entities.PluginUniqueIdentifier) *installAudit {
	a := &installAudit{class: "incomplete_stream"}
	name := "plugin.install"
	if oldUID != "" {
		name = "plugin.upgrade"
	}
	identity, _ := log.IdentityFromContext(ctx)
	for _, ref := range refs {
		a.ids = append(a.ids, ref.TaskID)
		op := audit.Start(audit.Identity(ctx, ref.TenantID, identity.UserID), name,
			attribute.String("task_id", audit.ID(ref.TaskID)), attribute.String("source", audit.Source(source)),
			attribute.String("runtime_type", audit.ID(string(runtimeType))),
			attribute.String("plugin_unique_identifier", audit.UID(newUID)),
			attribute.String("new_plugin_unique_identifier", audit.UID(newUID)),
			attribute.String("old_plugin_unique_identifier", audit.UID(oldUID)),
			attribute.String("run_id", audit.Unknown), attribute.String("build_id", audit.Unknown))
		a.ops = append(a.ops, op)
	}
	return a
}

func (a *installAudit) stage(name string) {
	for _, op := range a.ops {
		op.Stage(name)
	}
}

func (a *installAudit) runtimeContext(ctx context.Context) context.Context {
	// A shared runtime must not claim the first tenant as its sole parent.
	if len(a.ops) == 1 {
		return a.ops[0].Context
	}
	return ctx
}

func (a *installAudit) finish() {
	for _, op := range a.ops {
		if a.class == "none" {
			op.Finish("success", "none")
		} else {
			op.Fail(op.Context.Err(), a.class)
		}
	}
}

// AlreadyInstalled covers the no-task shortcut. A real task ID does not exist.
func AlreadyInstalled(ctx context.Context, tenant string, rt plugin_entities.PluginRuntimeType, source string, uid plugin_entities.PluginUniqueIdentifier) {
	a := startInstallAudit(ctx, []InstallTaskRef{{TenantID: tenant}}, rt, source, "", uid)
	a.stage("fast_path")
	a.class = "none"
	a.finish()
}

// Preserve the bulk task failure behavior while reporting which writes actually
// committed before a later tenant failed.
func (a *installAudit) persistFailed(index int) {
	a.class = "persist"
	for i, op := range a.ops {
		switch {
		case i < index:
			op.Stage("persisted")
		case i > index:
			op.Stage("skipped")
		}
	}
}
