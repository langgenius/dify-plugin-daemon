package controllers

import (
	"errors"
	"mime/multipart"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/langgenius/dify-plugin-daemon/internal/core/plugin_manager"
	"github.com/langgenius/dify-plugin-daemon/internal/server/constants"
	"github.com/langgenius/dify-plugin-daemon/internal/service"
	"github.com/langgenius/dify-plugin-daemon/internal/types/app"
	"github.com/langgenius/dify-plugin-daemon/internal/types/exception"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/manifest_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"go.opentelemetry.io/otel/attribute"
)

func GetAsset(c *gin.Context) {
	pluginManager := plugin_manager.Manager()
	asset, err := pluginManager.GetAsset(c.Param("id"))

	if err != nil {
		if strings.Contains(err.Error(), "no such file or directory") {
			return
		}
		c.JSON(http.StatusInternalServerError, exception.InternalServerError(err).ToResponse())
		return
	}

	c.Data(http.StatusOK, "application/octet-stream", asset)
}

func cleanupMultipartForm(c *gin.Context) {
	// Middleware can replace the request, so net/http may not see its parsed form.
	if form := c.Request.MultipartForm; form != nil {
		if err := form.RemoveAll(); err != nil {
			log.WarnContext(c.Request.Context(), "failed to remove multipart temporary files", "error_class", "cleanup")
		}
	}
}

func UploadPlugin(app *app.Config) gin.HandlerFunc {
	return upload(app, "dify_pkg", app.MaxPluginPackageSize, service.UploadPluginPkg)
}

func UploadBundle(app *app.Config) gin.HandlerFunc {
	return upload(app, "dify_bundle", app.MaxBundlePackageSize, service.UploadPluginBundle)
}

func upload(config *app.Config, field string, limit int64, process func(*app.Config, *gin.Context, string, multipart.File, bool) *entities.Response) gin.HandlerFunc {
	return func(c *gin.Context) {
		defer cleanupMultipartForm(c)
		header, err := c.FormFile(field)
		if err != nil {
			managementJSON(c, exception.BadRequestError(err).ToResponse())
			return
		}
		verify := c.PostForm("verify_signature") == "true"
		if req, ok := c.Get(managementKey); ok {
			req.(*managementRequest).op.Stage("received", attribute.Int64("size", header.Size), attribute.Bool("verify_signature_requested", verify))
		}
		tenant := c.Param("tenant_id")
		if tenant == "" {
			managementJSON(c, exception.BadRequestError(errors.New("tenant ID is required")).ToResponse())
			return
		}
		if header.Size > limit {
			managementJSON(c, exception.BadRequestError(errors.New("file size exceeds the maximum limit")).ToResponse())
			return
		}
		file, err := header.Open()
		if err != nil {
			managementJSON(c, exception.BadRequestError(err).ToResponse())
			return
		}
		defer file.Close()
		managementJSON(c, process(config, c, tenant, file, verify))
	}
}

func UpgradePlugin(app *app.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		BindRequest(c, func(request struct {
			TenantID                       string                                 `uri:"tenant_id" validate:"required"`
			OriginalPluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier `json:"original_plugin_unique_identifier" validate:"required,plugin_unique_identifier"`
			NewPluginUniqueIdentifier      plugin_entities.PluginUniqueIdentifier `json:"new_plugin_unique_identifier" validate:"required,plugin_unique_identifier"`
			Source                         string                                 `json:"source" validate:"required"`
			Meta                           map[string]any                         `json:"meta" validate:"omitempty"`
		}) {
			if request.OriginalPluginUniqueIdentifier == request.NewPluginUniqueIdentifier {
				managementJSON(c, exception.BadRequestError(errors.New("original and new plugin unique identifier are the same")).ToResponse())
				return
			}

			if request.OriginalPluginUniqueIdentifier.PluginID() != request.NewPluginUniqueIdentifier.PluginID() {
				managementJSON(c, exception.BadRequestError(errors.New("original and new plugin id are different")).ToResponse())
				return
			}

			managementJSON(c, service.UpgradePluginWithContext(c.Request.Context(),
				app,
				request.TenantID,
				request.Source,
				request.Meta,
				request.OriginalPluginUniqueIdentifier,
				request.NewPluginUniqueIdentifier,
			))
		})
	}
}

func InstallPluginFromIdentifiers(app *app.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		BindRequest(c, func(request struct {
			TenantID                string                                   `uri:"tenant_id" validate:"required"`
			PluginUniqueIdentifiers []plugin_entities.PluginUniqueIdentifier `json:"plugin_unique_identifiers" validate:"required,max=64,dive,plugin_unique_identifier"`
			Source                  string                                   `json:"source" validate:"required"`
			Metas                   []map[string]any                         `json:"metas" validate:"omitempty"`
		}) {
			if request.Metas == nil {
				request.Metas = []map[string]any{}
			}

			if len(request.Metas) != len(request.PluginUniqueIdentifiers) {
				managementJSON(c, exception.BadRequestError(errors.New("the number of metas must be equal to the number of plugin unique identifiers")).ToResponse())
				return
			}

			for i := range request.Metas {
				if request.Metas[i] == nil {
					request.Metas[i] = map[string]any{}
				}
			}

			managementJSON(c, service.InstallMultiplePluginsToTenant(
				c.Request.Context(), app, request.TenantID, request.PluginUniqueIdentifiers, request.Source, request.Metas,
			))
		})
	}
}

func ReinstallPluginFromIdentifier(app *app.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		BindRequest(c, func(request struct {
			PluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier `json:"plugin_unique_identifier" validate:"required,plugin_unique_identifier"`
		}) {
			service.ReinstallPluginFromIdentifier(c, app, request.PluginUniqueIdentifier)
		})
	}
}

func DecodePluginFromIdentifier(app *app.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		BindRequest(c, func(request struct {
			PluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier `form:"plugin_unique_identifier" validate:"required,plugin_unique_identifier"`
		}) {
			c.JSON(http.StatusOK, service.DecodePluginFromIdentifier(app, request.PluginUniqueIdentifier))
		})
	}
}

func FetchPluginInstallationTasks(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID string `uri:"tenant_id" validate:"required"`
		Page     int    `form:"page" validate:"required,min=1"`
		PageSize int    `form:"page_size" validate:"required,min=1,max=256"`
	}) {
		c.JSON(http.StatusOK, service.FetchPluginInstallationTasks(request.TenantID, request.Page, request.PageSize))
	})
}

func FetchPluginInstallationTask(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID string `uri:"tenant_id" validate:"required"`
		TaskID   string `uri:"id" validate:"required"`
	}) {
		c.JSON(http.StatusOK, service.FetchPluginInstallationTask(request.TenantID, request.TaskID))
	})
}

func DeletePluginInstallationTask(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID string `uri:"tenant_id" validate:"required"`
		TaskID   string `uri:"id" validate:"required"`
	}) {
		c.JSON(http.StatusOK, service.DeletePluginInstallationTask(request.TenantID, request.TaskID))
	})
}

func DeleteAllPluginInstallationTasks(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID string `uri:"tenant_id" validate:"required"`
	}) {
		c.JSON(http.StatusOK, service.DeleteAllPluginInstallationTasks(request.TenantID))
	})
}

func DeletePluginInstallationItemFromTask(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID   string `uri:"tenant_id" validate:"required"`
		TaskID     string `uri:"id" validate:"required"`
		Identifier string `uri:"identifier" validate:"required"`
	}) {
		identifierString := strings.TrimLeft(request.Identifier, "/")
		identifier, err := plugin_entities.NewPluginUniqueIdentifier(identifierString)
		if err != nil {
			c.JSON(http.StatusOK, exception.BadRequestError(err).ToResponse())
			return
		}

		c.JSON(http.StatusOK, service.DeletePluginInstallationItemFromTask(request.TenantID, request.TaskID, identifier))
	})
}

func FetchPluginManifest(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID               string                                 `uri:"tenant_id" validate:"required"`
		PluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier `form:"plugin_unique_identifier" validate:"required,plugin_unique_identifier"`
	}) {
		c.JSON(http.StatusOK, service.FetchPluginManifest(request.PluginUniqueIdentifier))
	})
}

func ExtractPluginSchema(config *app.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		identityAny, ok := c.Get(constants.CONTEXT_KEY_PLUGIN_UNIQUE_IDENTIFIER)
		if !ok {
			c.JSON(http.StatusInternalServerError,
				exception.InternalServerError(errors.New("plugin unique identifier not found")).ToResponse())
			return
		}

		identity, ok := identityAny.(plugin_entities.PluginUniqueIdentifier)
		if !ok {
			c.JSON(http.StatusInternalServerError,
				exception.InternalServerError(errors.New("failed to parse plugin unique identifier")).ToResponse())
			return
		}

		c.JSON(http.StatusOK, service.ExtractPluginSchema(config, identity))
	}
}

func FetchPluginReadme(c *gin.Context) {
	BindRequest(c, func(request struct {
		PluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier `form:"plugin_unique_identifier" validate:"required,plugin_unique_identifier"`
		Language               string                                 `form:"language" validate:"omitempty"`
	}) {
		c.JSON(http.StatusOK, service.FetchPluginReadme(request.PluginUniqueIdentifier, request.Language))
	})
}

func UninstallPlugin(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID             string `uri:"tenant_id" validate:"required"`
		PluginInstallationID string `json:"plugin_installation_id" validate:"required"`
	}) {
		c.JSON(http.StatusOK, service.UninstallPlugin(request.TenantID, request.PluginInstallationID))
	})
}

func FetchPluginFromIdentifier(c *gin.Context) {
	BindRequest(c, func(request struct {
		PluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier `form:"plugin_unique_identifier" validate:"required,plugin_unique_identifier"`
	}) {
		c.JSON(http.StatusOK, service.FetchPluginFromIdentifier(request.PluginUniqueIdentifier))
	})
}

func ListPlugins(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID string `uri:"tenant_id" validate:"required"`
		Page     int    `form:"page" validate:"required,min=1"`
		PageSize int    `form:"page_size" validate:"required,min=1,max=256"`
	}) {
		c.JSON(http.StatusOK, service.ListPlugins(request.TenantID, request.Page, request.PageSize))
	})
}

type listInstalledPluginIDsRequest struct {
	TenantID string                         `uri:"tenant_id" validate:"required"`
	Category plugin_entities.PluginCategory `form:"category" validate:"required"`
}

func ListInstalledPluginIDs(c *gin.Context) {
	BindRequest(c, func(request listInstalledPluginIDsRequest) {
		c.JSON(http.StatusOK, service.ListInstalledPluginIDs(request.TenantID, request.Category))
	})
}

type listPluginsByCategoryRequest struct {
	TenantID string                         `uri:"tenant_id" validate:"required"`
	Category plugin_entities.PluginCategory `uri:"category" validate:"required"`
	Page     int                            `form:"page" validate:"required,min=1"`
	PageSize int                            `form:"page_size" validate:"required,min=1,max=256"`
	Query    string                         `form:"query" validate:"omitempty,max=256"`
	Tags     []manifest_entities.PluginTag  `form:"tags" validate:"omitempty,max=128,dive,plugin_manifest_tag"`
	Language string                         `form:"language" validate:"omitempty,oneof=en_US zh_Hans ja_JP pt_BR fr_FR"`
}

func ListPluginsByCategory(c *gin.Context) {
	BindRequest(c, func(request listPluginsByCategoryRequest) {
		c.JSON(http.StatusOK, service.ListPluginsByCategory(
			request.TenantID,
			request.Category,
			request.Page,
			request.PageSize,
			request.Query,
			request.Tags,
			request.Language,
		))
	})
}

func BatchFetchPluginInstallationByIDs(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID  string   `uri:"tenant_id" validate:"required"`
		PluginIDs []string `json:"plugin_ids" validate:"required,max=256"`
	}) {
		c.JSON(http.StatusOK, service.BatchFetchPluginInstallationByIDs(request.TenantID, request.PluginIDs))
	})
}

func FetchMissingPluginInstallations(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID                string                                   `uri:"tenant_id" validate:"required"`
		PluginUniqueIdentifiers []plugin_entities.PluginUniqueIdentifier `json:"plugin_unique_identifiers" validate:"required,max=256,dive,plugin_unique_identifier"`
	}) {
		c.JSON(http.StatusOK, service.FetchMissingPluginInstallations(request.TenantID, request.PluginUniqueIdentifiers))
	})
}

func ExtractPluginAsset(c *gin.Context) {
	BindRequest(c, func(request struct {
		TenantID               string                                 `uri:"tenant_id" validate:"required"`
		PluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier "form:\"plugin_unique_identifier\" validate:\"required,plugin_unique_identifier\""
		FilePath               string                                 `form:"file_path" validate:"required"`
	}) {
		manager := plugin_manager.Manager()
		asset, err := manager.ExtractPluginAsset(request.PluginUniqueIdentifier, request.FilePath)
		if err != nil {
			c.JSON(http.StatusInternalServerError, exception.InternalServerError(err).ToResponse())
			return
		}
		c.Data(http.StatusOK, "application/octet-stream", asset)
	})
}

func SwitchServerlessEndpoint(c *gin.Context) {
	BindRequest(c, func(request struct {
		PluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier `json:"plugin_unique_identifier" validate:"required,plugin_unique_identifier"`
		FunctionName           string                                 `json:"function_name" validate:"required"`
		FunctionURL            string                                 `json:"function_url" validate:"required"`
	}) {
		c.JSON(
			http.StatusOK,
			service.SwitchServerlessEndpoint(
				request.PluginUniqueIdentifier,
				request.FunctionName,
				request.FunctionURL,
			),
		)
	})
}
