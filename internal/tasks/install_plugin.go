package tasks

import (
	"context"
	"fmt"
	"time"

	"github.com/langgenius/dify-plugin-daemon/internal/core/plugin_manager"
	"github.com/langgenius/dify-plugin-daemon/internal/types/models"
	"github.com/langgenius/dify-plugin-daemon/internal/types/models/curd"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/installation_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/cache/helper"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/metrics"
)

type PluginInstallJob struct {
	Identifier          plugin_entities.PluginUniqueIdentifier
	Declaration         *plugin_entities.PluginDeclaration
	Meta                map[string]any
	NeedsRuntimeInstall bool
}

type PluginUpgradeJob struct {
	NewIdentifier       plugin_entities.PluginUniqueIdentifier
	NewDeclaration      *plugin_entities.PluginDeclaration
	OriginalIdentifier  plugin_entities.PluginUniqueIdentifier
	OriginalDeclaration *plugin_entities.PluginDeclaration
	Meta                map[string]any
}

func ProcessInstallJob(
	ctx context.Context,
	manager *plugin_manager.PluginManager,
	refs []InstallTaskRef,
	runtimeType plugin_entities.PluginRuntimeType,
	source string,
	job PluginInstallJob,
) {
	startTime := time.Now()
	pluginID := job.Identifier.PluginID()
	status := "success"

	defer func() {
		duration := time.Since(startTime).Seconds()
		metrics.PluginInstallationsTotal.WithLabelValues(pluginID, status).Inc()
		metrics.PluginInstallationDuration.WithLabelValues(pluginID).Observe(duration)
	}()

	events := startInstallAudit(ctx, refs, runtimeType, source, "", job.Identifier)
	defer events.finish()
	taskIDs := events.ids
	startTasks(taskIDs)
	defer endTasks(taskIDs)

	// if the plugin does not need runtime install, just save the installation to the database
	if !job.NeedsRuntimeInstall {
		events.stage("fast_path")
		if err := saveInstallations(refs, events, job, runtimeType, source); err != nil {
			status = "failed"
			SetTaskStatusForOnePlugin(taskIDs, job.Identifier, models.InstallTaskStatusFailed, err.Error())
			return
		}
		SetTaskStatusForOnePlugin(taskIDs, job.Identifier, models.InstallTaskStatusSuccess, "installed")
		return
	}

	// set status to running
	SetTaskStatusForOnePlugin(taskIDs, job.Identifier, models.InstallTaskStatusRunning, "starting")

	// start installation process
	events.stage("ensure_runtime")
	installationStream, err := manager.EnsureRuntime(events.runtimeContext(ctx), job.Identifier)
	if err != nil {
		status = "failed"
		events.class = "ensure_runtime"
		SetTaskStatusForOnePlugin(taskIDs, job.Identifier, models.InstallTaskStatusFailed, fmt.Sprintf("failed to start installation: %v", err))
		return
	}

	// wait for the job to be done
	err = installationStream.Process(func(resp installation_entities.PluginInstallResponse) {
		switch resp.Event {
		case installation_entities.PluginInstallEventInfo:
			SetTaskMessageForOnePlugin(taskIDs, job.Identifier, resp.Data)
		case installation_entities.PluginInstallEventError:
			events.class = "runtime_error"
			status = "failed"
			SetTaskStatusForOnePlugin(taskIDs, job.Identifier, models.InstallTaskStatusFailed, resp.Data)
		case installation_entities.PluginInstallEventDone:
			if err := saveInstallations(refs, events, job, runtimeType, source); err != nil {
				status = "failed"
				SetTaskStatusForOnePlugin(taskIDs, job.Identifier, models.InstallTaskStatusFailed, err.Error())
				return
			}
			SetTaskStatusForOnePlugin(taskIDs, job.Identifier, models.InstallTaskStatusSuccess, "installed")
			// delete the task in 60 seconds
			time.AfterFunc(time.Second*60, func() {
				for _, taskID := range taskIDs {
					if err := DeleteTask(taskID); err != nil {
						log.Error("failed to delete task", "task_id", taskID, "error_class", "delete")
					}
				}
			})
		}
	})
	if err != nil {
		events.class = "runtime_stream"
		status = "failed"
		SetTaskStatusForOnePlugin(taskIDs, job.Identifier, models.InstallTaskStatusFailed, err.Error())
	}
}

func ProcessUpgradeJob(
	ctx context.Context,
	manager *plugin_manager.PluginManager,
	refs []InstallTaskRef,
	runtimeType plugin_entities.PluginRuntimeType,
	source string,
	job PluginUpgradeJob,
) {
	events := startInstallAudit(ctx, refs, runtimeType, source, job.OriginalIdentifier, job.NewIdentifier)
	defer events.finish()
	taskIDs := events.ids
	startTasks(taskIDs)
	defer endTasks(taskIDs)

	// set status to running
	SetTaskStatusForOnePlugin(taskIDs, job.NewIdentifier, models.InstallTaskStatusRunning, "starting")

	// start installation process
	events.stage("ensure_runtime")
	installationStream, err := manager.EnsureRuntime(events.runtimeContext(ctx), job.NewIdentifier)
	if err != nil {
		events.class = "ensure_runtime"
		SetTaskStatusForOnePlugin(taskIDs, job.NewIdentifier, models.InstallTaskStatusFailed, fmt.Sprintf("failed to start installation: %v", err))
		return
	}

	err = installationStream.Process(func(resp installation_entities.PluginInstallResponse) {
		switch resp.Event {
		case installation_entities.PluginInstallEventInfo:
			SetTaskMessageForOnePlugin(taskIDs, job.NewIdentifier, resp.Data)
		case installation_entities.PluginInstallEventError:
			events.class = "runtime_error"
			SetTaskStatusForOnePlugin(taskIDs, job.NewIdentifier, models.InstallTaskStatusFailed, resp.Data)
		case installation_entities.PluginInstallEventDone:
			// Fetch the new declaration from DB now that the package has been installed.
			// It may have been unavailable (nil) at job creation time when the new version
			// was not yet downloaded.
			newDeclaration, err := resolveNewDeclaration(
				job.NewDeclaration, job.NewIdentifier, runtimeType,
				func(id plugin_entities.PluginUniqueIdentifier, rt plugin_entities.PluginRuntimeType) (*plugin_entities.PluginDeclaration, error) {
					return helper.CombinedGetPluginDeclaration(id, rt)
				},
			)
			if err != nil {
				events.class = "declaration"
				SetTaskStatusForOnePlugin(taskIDs, job.NewIdentifier, models.InstallTaskStatusFailed,
					fmt.Sprintf("failed to get new plugin declaration after install: %v", err))
				return
			}
			for i, ref := range refs {
				tenantID := ref.TenantID
				response, err := curd.UpgradePlugin(
					tenantID,
					job.OriginalIdentifier,
					job.NewIdentifier,
					job.OriginalDeclaration,
					newDeclaration,
					runtimeType,
					source,
					job.Meta,
				)
				if err != nil {
					events.persistFailed(i)
					SetTaskStatusForOnePlugin(taskIDs, job.NewIdentifier, models.InstallTaskStatusFailed, err.Error())
					return
				}

				if response.IsOriginalPluginDeleted {
					helper.DeletePluginDeclarationCache(job.OriginalIdentifier, runtimeType)
				}

				if err := RemovePluginIfNeeded(manager, job.OriginalIdentifier, response); err != nil {
					log.Error("failed to remove uninstalled plugin", "error_class", "remove")
				}
			}

			events.class = "none"
			SetTaskStatusForOnePlugin(taskIDs, job.NewIdentifier, models.InstallTaskStatusSuccess, "upgraded")
		}
	})
	if err != nil {
		events.class = "runtime_stream"
		SetTaskStatusForOnePlugin(taskIDs, job.NewIdentifier, models.InstallTaskStatusFailed, err.Error())
	}

}

// resolveNewDeclaration returns decl if non-nil; otherwise it calls fetch to retrieve it.
// Extracting this logic as a pure function makes it straightforward to unit-test.
func resolveNewDeclaration(
	decl *plugin_entities.PluginDeclaration,
	identifier plugin_entities.PluginUniqueIdentifier,
	runtimeType plugin_entities.PluginRuntimeType,
	fetch func(plugin_entities.PluginUniqueIdentifier, plugin_entities.PluginRuntimeType) (*plugin_entities.PluginDeclaration, error),
) (*plugin_entities.PluginDeclaration, error) {
	if decl != nil {
		return decl, nil
	}
	return fetch(identifier, runtimeType)
}

func saveInstallations(
	refs []InstallTaskRef,
	events *installAudit,
	job PluginInstallJob,
	runtimeType plugin_entities.PluginRuntimeType,
	source string,
) error {
	for i, ref := range refs {
		if err := SaveInstallationForTenantToDB(ref.TenantID, job, runtimeType, source); err != nil {
			events.persistFailed(i)
			return err
		}
	}
	events.class = "none"
	return nil
}

func SaveInstallationForTenantToDB(
	tenantID string,
	job PluginInstallJob,
	runtimeType plugin_entities.PluginRuntimeType,
	source string,
) error {
	_, _, err := curd.InstallPlugin(
		tenantID,
		job.Identifier,
		runtimeType,
		job.Declaration,
		source,
		job.Meta,
	)
	if err != nil && err != curd.ErrPluginAlreadyInstalled {
		return err
	}
	return nil
}
