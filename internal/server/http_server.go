package server

import (
	"context"
	"fmt"
	"net/http"
	"time"

	"github.com/gin-contrib/gzip"
	"github.com/gin-gonic/gin"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/backwards_invocation/transaction"
	"github.com/langgenius/dify-plugin-daemon/internal/server/controllers"
	"github.com/langgenius/dify-plugin-daemon/internal/service"
	"github.com/langgenius/dify-plugin-daemon/internal/types/app"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"github.com/prometheus/client_golang/prometheus/promhttp"

	sentrygin "github.com/getsentry/sentry-go/gin"
)

// server starts a http server and returns a function to stop it
func (app *App) server(config *app.Config) func() error {
	engine := gin.New()
	engine.Use(log.RecoveryMiddleware())
	engine.Use(log.TraceMiddleware())
	// OpenTelemetry middleware (extracts upstream trace context and starts server spans)
	if config.EnableOtel {
		engine.Use(OtelGinMiddleware())
	}
	if config.HealthApiLogEnabled {
		engine.Use(log.LoggerMiddleware())
	} else {
		engine.Use(log.LoggerMiddlewareWithConfig(log.LoggerConfig{
			SkipPaths: []string{"/health/check"},
		}))
	}
	engine.Use(controllers.CollectActiveRequests())
	engine.NoRoute(func(c *gin.Context) {
		c.JSON(http.StatusNotFound, gin.H{"code": "not_found", "message": "route not found"})
	})
	if config.PrometheusEnabled {
		engine.Use(PrometheusMiddleware())
	}
	engine.GET("/health/check", controllers.HealthCheck(config))

	endpointGroup := engine.Group("/e")
	serverlessTransactionGroup := engine.Group("/backwards-invocation")
	pluginGroup := engine.Group("/plugin/:tenant_id")
	pprofGroup := engine.Group("/debug/pprof")
	invokeGroup := engine.Group("/v2/invoke")

	if config.PrometheusEnabled {
		handler := gin.WrapH(promhttp.Handler())
		engine.GET("/metrics", handler)
		metricsGroup := engine.Group("/metrics")
		metricsGroup.GET("/", handler)
	}

	if config.AdminApiEnabled {
		if len(config.AdminApiKey) < 10 {
			log.Panic("length of admin api key must be greater than 10")
		}

		adminGroup := engine.Group("/admin")
		adminGroup.Use(app.AdminAPIKey(config.AdminApiKey))

		app.adminGroup(adminGroup, config)
	}

	if config.SentryEnabled {
		// setup sentry for all groups
		sentryGroup := []*gin.RouterGroup{
			endpointGroup,
			serverlessTransactionGroup,
			pluginGroup,
		}
		for _, group := range sentryGroup {
			group.Use(sentrygin.New(sentrygin.Options{
				Repanic: true,
			}))
		}
	}

	app.endpointGroup(endpointGroup, config)
	app.serverlessTransactionGroup(serverlessTransactionGroup, config)
	app.pluginGroup(pluginGroup, config)
	app.pprofGroup(pprofGroup, config)
	app.invokeGroup(invokeGroup, config)

	srv := &http.Server{
		Addr:    fmt.Sprintf("%s:%d", config.ServerHost, config.ServerPort),
		Handler: engine,
	}

	go func() {
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Panic("listen failed", "error", err)
		}
	}()

	return func() error {
		return shutdownServer(srv, time.Duration(config.ServerShutdownTimeout)*time.Second)
	}
}

func shutdownServer(srv *http.Server, timeout time.Duration) error {
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()

	log.Info("http server draining", "timeout", timeout.String())
	start := time.Now()
	if err := srv.Shutdown(ctx); err != nil {
		return fmt.Errorf("http server did not drain within %s: %w", timeout, err)
	}
	log.Info("http server drained", "elapsed", time.Since(start).String())
	return nil
}

func (app *App) pluginGroup(group *gin.RouterGroup, config *app.Config) {
	group.Use(controllers.AuditManagement(config.ServerKey))
	group.Use(CheckingKey(config.ServerKey))

	app.remoteDebuggingGroup(group.Group("/debugging"), config)
	app.pluginDispatchGroup(group.Group("/dispatch"), config)
	app.pluginManagementGroup(group.Group("/management"), config)
	app.endpointManagementGroup(group.Group("/endpoint"))
	app.pluginAssetGroup(group.Group("/asset"))
	app.pluginAssetExtractGroup(group.Group("/extract-asset"))
}

func (app *App) pluginDispatchGroup(group *gin.RouterGroup, config *app.Config) {
	group.Use(controllers.CollectActiveDispatchRequests())
	group.Use(app.FetchPluginInstallation())
	group.Use(app.RedirectPluginInvoke())
	group.Use(app.InitClusterID())

	group.POST("/agent_strategy/invoke", controllers.InvokeAgentStrategy(config))
	group.POST("/model/polling/start", controllers.StartPolling())
	group.POST("/model/polling/check", controllers.CheckPolling())

	app.setupGeneratedRoutes(group, config)
}

func (app *App) remoteDebuggingGroup(group *gin.RouterGroup, config *app.Config) {
	if config.PluginRemoteInstallingEnabled {
		group.POST("/key", CheckingKey(config.ServerKey), controllers.GetRemoteDebuggingKey)
	}
}

func (app *App) endpointGroup(group *gin.RouterGroup, config *app.Config) {
	if config.PluginEndpointEnabled {
		group.HEAD("/:hook_id/*path", app.Endpoint(config))
		group.POST("/:hook_id/*path", app.Endpoint(config))
		group.GET("/:hook_id/*path", app.Endpoint(config))
		group.PUT("/:hook_id/*path", app.Endpoint(config))
		group.DELETE("/:hook_id/*path", app.Endpoint(config))
		group.OPTIONS("/:hook_id/*path", app.Endpoint(config))
	}
}

func (appRef *App) serverlessTransactionGroup(group *gin.RouterGroup, config *app.Config) {
	if config.Platform == app.PLATFORM_SERVERLESS {
		appRef.serverlessTransactionHandler = transaction.NewServerlessTransactionHandler(
			time.Duration(config.MaxServerlessTransactionTimeout) * time.Second,
		)
		group.POST(
			"/transaction",
			gzip.Gzip(gzip.DefaultCompression),
			service.HandleServerlessPluginTransaction(appRef.serverlessTransactionHandler),
		)
	}
}

func (app *App) endpointManagementGroup(group *gin.RouterGroup) {
	group.POST("/setup", controllers.SetupEndpoint)
	group.POST("/remove", controllers.RemoveEndpoint)
	group.POST("/update", controllers.UpdateEndpoint)
	group.GET("/list", controllers.ListEndpoints)
	group.GET("/list/plugin", controllers.ListPluginEndpoints)
	group.POST("/enable", controllers.EnableEndpoint)
	group.POST("/disable", controllers.DisableEndpoint)
}

func (app *App) pluginManagementGroup(group *gin.RouterGroup, config *app.Config) {
	group.POST("/install/upload/package", controllers.UploadPlugin(config))
	group.POST("/install/upload/bundle", controllers.UploadBundle(config))
	group.POST("/install/identifiers", controllers.InstallPluginFromIdentifiers(config))
	group.POST("/install/upgrade", controllers.UpgradePlugin(config))
	group.GET("/install/tasks/:id", controllers.FetchPluginInstallationTask)
	group.POST("/install/tasks/delete_all", controllers.DeleteAllPluginInstallationTasks)
	group.POST("/install/tasks/:id/delete", controllers.DeletePluginInstallationTask)
	group.POST("/install/tasks/:id/delete/*identifier", controllers.DeletePluginInstallationItemFromTask)
	group.GET("/install/tasks", controllers.FetchPluginInstallationTasks)
	group.GET("/decode/from_identifier", controllers.DecodePluginFromIdentifier(config))
	group.GET("/fetch/manifest", controllers.FetchPluginManifest)
	group.GET("/fetch/identifier", controllers.FetchPluginFromIdentifier)
	group.GET("/fetch/readme", controllers.FetchPluginReadme)
	group.POST("/uninstall", controllers.UninstallPlugin)
	group.GET("/list", controllers.ListPlugins)
	group.GET("/installation/ids", controllers.ListInstalledPluginIDs)
	group.GET("/:category/list", controllers.ListPluginsByCategory)
	group.POST("/installation/fetch/batch", controllers.BatchFetchPluginInstallationByIDs)
	group.POST("/installation/missing", controllers.FetchMissingPluginInstallations)
	group.GET("/models/bindings", controllers.ListModelPluginBindings)
	group.GET("/models", controllers.ListModels)
	group.GET("/tools", controllers.ListTools)
	group.GET("/tool", controllers.GetTool)
	group.GET("/triggers", controllers.ListTriggers)
	group.GET("/trigger", controllers.GetTrigger)
	group.POST("/tools/check_existence", controllers.CheckToolExistence)
	group.GET("/agent_strategies", controllers.ListAgentStrategies)
	group.GET("/agent_strategy", controllers.GetAgentStrategy)
	group.GET("/datasources", controllers.ListDatasources)
	group.GET("/datasource", controllers.GetDatasource)
}

func (app *App) adminGroup(group *gin.RouterGroup, config *app.Config) {
	group.POST("/plugin/serverless/reinstall", controllers.ReinstallPluginFromIdentifier(config))
	group.POST("/plugin/serverless/switch-endpoint", controllers.SwitchServerlessEndpoint)
}

func (app *App) pluginAssetGroup(group *gin.RouterGroup) {
	group.GET("/:id", controllers.GetAsset)
}

func (app *App) pluginAssetExtractGroup(group *gin.RouterGroup) {
	group.GET("/", controllers.ExtractPluginAsset)
}

func (app *App) pprofGroup(group *gin.RouterGroup, config *app.Config) {
	if config.PPROFEnabled {
		group.Use(CheckingKey(config.ServerKey))

		group.GET("/", controllers.PprofIndex)
		group.GET("/cmdline", controllers.PprofCmdline)
		group.GET("/profile", controllers.PprofProfile)
		group.GET("/symbol", controllers.PprofSymbol)
		group.GET("/trace", controllers.PprofTrace)
		group.GET("/goroutine", controllers.PprofGoroutine)
		group.GET("/heap", controllers.PprofHeap)
		group.GET("/allocs", controllers.PprofAllocs)
		group.GET("/block", controllers.PprofBlock)
		group.GET("/mutex", controllers.PprofMutex)
		group.GET("/threadcreate", controllers.PprofThreadcreate)
	}
}

func (app *App) invokeGroup(group *gin.RouterGroup, config *app.Config) {
	group.Use(CheckingKey(config.ServerKey))

	extractGroup := group.Group("/extract")
	extractGroup.Use(app.FetchPluginDirect())
	extractGroup.Use(app.InitClusterID())
	extractGroup.GET("", controllers.ExtractPluginSchema(config))

	dispatchGroup := group.Group("/dispatch")
	dispatchGroup.Use(controllers.CollectActiveDispatchRequests())
	dispatchGroup.Use(app.FetchPluginDirect())
	dispatchGroup.Use(app.RedirectPluginInvoke())
	dispatchGroup.Use(app.InitClusterID())

	dispatchGroup.POST("/agent_strategy/invoke",
		controllers.InvokeAgentStrategy(config))

	app.setupGeneratedRoutes(dispatchGroup, config)
}
