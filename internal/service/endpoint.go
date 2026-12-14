package service

import (
	"bytes"
	"context"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"net/http"
	"sync"
	"sync/atomic"
	"time"

	"github.com/gin-gonic/gin"

	"github.com/langgenius/dify-plugin-daemon/internal/core/dify_invocation"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/access_types"
	"github.com/langgenius/dify-plugin-daemon/internal/core/plugin_manager"
	"github.com/langgenius/dify-plugin-daemon/internal/core/session_manager"
	"github.com/langgenius/dify-plugin-daemon/internal/db"
	"github.com/langgenius/dify-plugin-daemon/internal/service/install_service"
	"github.com/langgenius/dify-plugin-daemon/internal/types/app"
	"github.com/langgenius/dify-plugin-daemon/internal/types/exception"
	"github.com/langgenius/dify-plugin-daemon/internal/types/models"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/endpoint_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/requests"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/cache"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/cache/helper"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/encryption"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/stream"
)

func copyRequest(req *http.Request, hookId string, path string) (*bytes.Buffer, error) {
	newReq := req.Clone(context.Background())
	// get query params
	queryParams := req.URL.Query()

	// replace path with endpoint path
	newReq.URL.Path = path
	// set query params
	newReq.URL.RawQuery = queryParams.Encode()

	// read request body until complete, max 10MB
	body, err := io.ReadAll(io.LimitReader(req.Body, 10*1024*1024))
	if err != nil {
		return nil, err
	}

	// replace with a new reader
	newReq.Body = io.NopCloser(bytes.NewReader(body))
	newReq.ContentLength = int64(len(body))
	newReq.TransferEncoding = nil

	// remove ip traces for security
	newReq.Header.Del("X-Forwarded-For")
	newReq.Header.Del("X-Real-IP")
	newReq.Header.Del("X-Forwarded")
	newReq.Header.Del("X-Original-Forwarded-For")
	newReq.Header.Del("X-Original-Url")
	newReq.Header.Del("X-Original-Host")

	// check if X-Original-Host is set
	if originalHost := req.Header.Get(endpoint_entities.HeaderXOriginalHost); originalHost != "" {
		// replace host with original host
		newReq.Host = originalHost
	}

	// setup hook id to request
	newReq.Header.Set("Dify-Hook-Id", hookId)
	// check if Dify-Hook-Url is set
	if url := req.Header.Get(endpoint_entities.HeaderDifyHookURL); url == "" {
		scheme := "http"
		if req.TLS != nil || req.Header.Get("X-Forwarded-Proto") == "https" {
			scheme = "https"
		}
		newReq.Header.Set(
			endpoint_entities.HeaderDifyHookURL,
			fmt.Sprintf("%s://%s/e/%s%s", scheme, newReq.Host, hookId, path),
		)
	}

	var buffer bytes.Buffer
	err = newReq.Write(&buffer)
	if err != nil {
		return nil, err
	}

	return &buffer, nil
}

func Endpoint(
	ctx *gin.Context,
	endpoint *models.Endpoint,
	pluginInstallation *models.PluginInstallation,
	config *app.Config,
	path string,
) {
	if !endpoint.Enabled {
		ctx.JSON(404, exception.NotFoundError(errors.New("endpoint not found")).ToResponse())
		return
	}

	buffer, err := copyRequest(ctx.Request, endpoint.HookID, path)
	if err != nil {
		ctx.JSON(500, exception.InternalServerError(err).ToResponse())
		return
	}

	identifier, err := plugin_entities.NewPluginUniqueIdentifier(pluginInstallation.PluginUniqueIdentifier)
	if err != nil {
		ctx.JSON(400, exception.UniqueIdentifierError(err).ToResponse())
		return
	}

	// fetch plugin
	manager := plugin_manager.Manager()
	runtime, err := manager.GetPluginRuntime(identifier)
	if err != nil {
		ctx.JSON(404, exception.ErrPluginNotFound().ToResponse())
		return
	}

	// fetch endpoint declaration
	endpointDeclaration := runtime.Configuration().Endpoint
	if endpointDeclaration == nil {
		ctx.JSON(404, exception.ErrPluginNotFound().ToResponse())
		return
	}

	// decrypt settings
	settings, err := manager.BackwardsInvocation().InvokeEncrypt(&dify_invocation.InvokeEncryptRequest{
		BaseInvokeDifyRequest: dify_invocation.BaseInvokeDifyRequest{
			TenantId: endpoint.TenantID,
			UserId:   "",
			Type:     dify_invocation.INVOKE_TYPE_ENCRYPT,
		},
		InvokeEncryptSchema: dify_invocation.InvokeEncryptSchema{
			Opt:       dify_invocation.ENCRYPT_OPT_DECRYPT,
			Namespace: dify_invocation.ENCRYPT_NAMESPACE_ENDPOINT,
			Identity:  endpoint.ID,
			Data:      endpoint.Settings,
			Config:    endpointDeclaration.Settings,
		},
	})

	if err != nil {
		ctx.JSON(500, exception.InternalServerError(err).ToResponse())
		return
	}

	serveEndpointSession(ctx, config, path, runtime,
		session_manager.NewSessionPayload{
			TenantID:               endpoint.TenantID,
			UserID:                 "",
			PluginUniqueIdentifier: identifier,
			ClusterID:              ctx.GetString("cluster_id"),
			InvokeFrom:             access_types.PLUGIN_ACCESS_TYPE_ENDPOINT,
			Action:                 access_types.PLUGIN_ACCESS_ACTION_INVOKE_ENDPOINT,
			Declaration:            runtime.Configuration(),
			BackwardsInvocation:    manager.BackwardsInvocation(),
			IgnoreCache:            false,
			EndpointID:             &endpoint.ID,
		},
		&requests.RequestInvokeEndpoint{
			RawHttpRequest: hex.EncodeToString(buffer.Bytes()),
			Settings:       settings,
		},
	)
}

func serveEndpointSession(
	ctx *gin.Context,
	config *app.Config,
	path string,
	runtime plugin_entities.PluginRuntimeSessionIOInterface,
	payload session_manager.NewSessionPayload,
	request *requests.RequestInvokeEndpoint,
) {
	httpCtx := ctx.Request.Context()
	policy := endpointDisconnectPolicy(config, payload.PluginUniqueIdentifier, payload.Declaration.Endpoint.Endpoints, ctx.Request, path)
	if policy == plugin_entities.EndpointDisconnectPolicyCancel && httpCtx.Err() != nil {
		return
	}
	sessionCtx, cancel := endpointSessionRequestContext(httpCtx, time.Duration(config.PluginMaxExecutionTimeout)*time.Second)
	cancelSessionCtx := sync.OnceFunc(cancel)
	defer cancelSessionCtx()
	payload.RequestContext = sessionCtx
	session := session_manager.NewSession(payload)
	defer session.Close(session_manager.CloseSessionPayload{IgnoreCache: payload.IgnoreCache})
	session.BindRuntime(runtime)

	// AfterFunc checks the latest headers when the client leaves. The
	// synchronous check after each header update covers the opposite order.
	// Only this handler writes to Gin. The callback just cancels the session.
	var cancelOnDisconnect atomic.Bool
	var onHeaders func(int, http.Header)
	if policy != plugin_entities.EndpointDisconnectPolicyContinue {
		cancelOnDisconnect.Store(policy == plugin_entities.EndpointDisconnectPolicyCancel)
		stop := context.AfterFunc(httpCtx, func() {
			if cancelOnDisconnect.Load() {
				cancelSessionCtx()
			}
		})
		defer stop()
		defer func() {
			// Before the deferred cleanup only a disconnect can cancel this
			// detached context. Its execution limit returns DeadlineExceeded.
			if sessionCtx.Err() == context.Canceled {
				log.InfoContext(sessionCtx, "endpoint session canceled on client disconnect",
					"session_id", session.ID, "plugin_unique_identifier", session.PluginUniqueIdentifier, "method", ctx.Request.Method)
			}
		}()
		if policy == "" {
			onHeaders = func(status int, headers http.Header) {
				sse := isEndpointEventStream(status, headers)
				cancelOnDisconnect.Store(sse)
				if sse && httpCtx.Err() != nil {
					cancelSessionCtx()
				}
			}
		} else if httpCtx.Err() != nil {
			cancelSessionCtx()
			return
		}
	}

	statusCode, headers, response, err := io_tunnel.InvokeEndpointWithHeaderCallback(session, request, onHeaders)
	if err == nil && headers != nil && onHeaders != nil {
		onHeaders(statusCode, *headers)
	}
	if err == nil {
		err = sessionCtx.Err()
	}
	if err == nil && (headers == nil || response == nil) {
		err = errors.New("empty endpoint response")
	}
	if err != nil {
		if response != nil {
			response.Close()
		}
		if sessionCtx.Err() == context.Canceled && errors.Is(err, context.Canceled) {
			return
		}
		failure := exception.InternalServerError(err).ToResponse()
		if httpCtx.Err() == nil {
			ctx.JSON(http.StatusInternalServerError, failure)
		}
		return
	}
	var disconnect func()
	if cancelOnDisconnect.Load() {
		disconnect = cancelSessionCtx
	}
	writeEndpointResponse(ctx, sessionCtx, statusCode, *headers, response, disconnect)
}

func writeEndpointResponse(
	ctx *gin.Context,
	sessionCtx context.Context,
	statusCode int,
	headers http.Header,
	response *stream.Stream[[]byte],
	disconnect func(),
) {
	defer response.Close()
	type chunk struct {
		data []byte
		err  error
	}
	chunks := make(chan chunk)
	stop := make(chan struct{})
	defer close(stop)
	go func() {
		defer close(chunks)
		for response.Next() {
			data, err := response.Read()
			select {
			case chunks <- chunk{data, err}:
			case <-stop:
				return
			}
			if err != nil {
				return
			}
		}
	}()

	connected := true
	clientDone := ctx.Request.Context().Done()
	clientGone := func() bool {
		connected = false
		clientDone = nil
		if disconnect != nil {
			disconnect()
			return true
		}
		return false
	}
	fail := func(err error) {
		if sessionCtx.Err() == context.Canceled && errors.Is(err, context.Canceled) {
			return
		}
		failure := exception.InternalServerError(err).ToResponse()
		if !connected || ctx.Request.Context().Err() != nil {
			return
		}
		if ctx.Writer.Written() {
			panic(http.ErrAbortHandler)
		}
		ctx.AbortWithStatusJSON(http.StatusInternalServerError, failure)
	}
	setHeaders := func() {
		if !ctx.Writer.Written() {
			ctx.Status(statusCode)
			for k, v := range headers {
				ctx.Writer.Header()[k] = v
			}
		}
	}

	for {
		select {
		case <-sessionCtx.Done():
			fail(sessionCtx.Err())
			return
		case <-clientDone:
			if clientGone() {
				return
			}
			// Continue draining for backwards invocations after disconnect (#808).
		case chunk, ok := <-chunks:
			if connected && ctx.Request.Context().Err() != nil && clientGone() {
				return
			}
			if err := sessionCtx.Err(); err != nil {
				fail(err)
				return
			}
			if chunk.err != nil {
				fail(chunk.err)
				return
			}
			if !ok {
				if connected {
					setHeaders()
				}
				return
			}
			if !connected {
				continue
			}
			if !ctx.Writer.Written() {
				if deadline, ok := sessionCtx.Deadline(); ok {
					err := http.NewResponseController(ctx.Writer).SetWriteDeadline(deadline)
					if err != nil && !errors.Is(err, http.ErrNotSupported) {
						fail(err)
						return
					}
				}
				setHeaders()
			}
			if _, err := ctx.Writer.Write(chunk.data); err != nil {
				if clientGone() {
					return
				}
				log.DebugContext(sessionCtx, "failed to write endpoint response", "error", err)
				continue
			}
			ctx.Writer.Flush()
		}
	}
}

// endpointSessionRequestContext preserves request trace metadata while decoupling
// plugin session lifetime from HTTP request cancellation (see issue #808).
func endpointSessionRequestContext(
	httpCtx context.Context,
	maxExecutionTime time.Duration,
) (context.Context, context.CancelFunc) {
	return context.WithTimeout(context.WithoutCancel(httpCtx), maxExecutionTime)
}

func EnableEndpoint(endpointID string, tenantID string) *entities.Response {
	endpoint, err := install_service.EnabledEndpoint(endpointID, tenantID)
	if err != nil {
		return handleEndpointStateError(err, "enable")
	}

	invalidateEndpointCache(endpoint.HookID)

	return entities.NewSuccessResponse(true)
}

func DisableEndpoint(endpointID string, tenantID string) *entities.Response {
	endpoint, err := install_service.DisabledEndpoint(endpointID, tenantID)
	if err != nil {
		return handleEndpointStateError(err, "disable")
	}

	invalidateEndpointCache(endpoint.HookID)

	return entities.NewSuccessResponse(true)
}

func handleEndpointStateError(err error, action string) *entities.Response {
	if err == nil {
		return nil
	}
	if errors.Is(err, db.ErrDatabaseNotFound) {
		return exception.NotFoundError(errors.New("endpoint not found")).ToResponse()
	}
	return exception.InternalServerError(fmt.Errorf("failed to %s endpoint: %w", action, err)).ToResponse()
}

func invalidateEndpointCache(hookID string) {
	endpointCacheKey := helper.EndpointCacheKey(hookID)
	if _, err := cache.AutoDelete[models.Endpoint](endpointCacheKey); err != nil {
		log.Warn("failed to invalidate endpoint cache", "hook_id", hookID, "error", err)
	}
}

func ListEndpoints(tenant_id string, page int, page_size int) *entities.Response {
	endpoints, err := db.GetAll[models.Endpoint](
		db.Equal("tenant_id", tenant_id),
		db.OrderBy("created_at", true),
		db.Page(page, page_size),
	)
	if err != nil {
		return exception.InternalServerError(fmt.Errorf("failed to list endpoints: %v", err)).ToResponse()
	}

	manager := plugin_manager.Manager()
	if manager == nil {
		return exception.InternalServerError(errors.New("failed to get plugin manager")).ToResponse()
	}

	// decrypt settings
	for i, endpoint := range endpoints {
		pluginInstallation, err := db.GetOne[models.PluginInstallation](
			db.Equal("plugin_id", endpoint.PluginID),
			db.Equal("tenant_id", tenant_id),
		)
		if err != nil {
			// use empty settings and declaration for uninstalled plugins
			endpoint.Settings = map[string]any{}
			endpoint.Declaration = &plugin_entities.EndpointProviderDeclaration{
				Settings:      []plugin_entities.ProviderConfig{},
				Endpoints:     []plugin_entities.EndpointDeclaration{},
				EndpointFiles: []string{},
			}
			endpoints[i] = endpoint
			continue
		}

		pluginUniqueIdentifier, err := plugin_entities.NewPluginUniqueIdentifier(
			pluginInstallation.PluginUniqueIdentifier,
		)
		if err != nil {
			return exception.UniqueIdentifierError(
				fmt.Errorf("failed to parse plugin unique identifier: %v", err),
			).ToResponse()
		}

		pluginDeclaration, err := manager.GetDeclaration(
			pluginUniqueIdentifier,
			tenant_id,
			plugin_entities.PluginRuntimeType(pluginInstallation.RuntimeType),
		)
		if err != nil {
			return exception.InternalServerError(
				fmt.Errorf("failed to get plugin declaration: %v", err),
			).ToResponse()
		}

		if pluginDeclaration.Endpoint == nil {
			return exception.NotFoundError(errors.New("plugin does not have an endpoint")).ToResponse()
		}

		decryptedSettings, err := manager.BackwardsInvocation().InvokeEncrypt(&dify_invocation.InvokeEncryptRequest{
			BaseInvokeDifyRequest: dify_invocation.BaseInvokeDifyRequest{
				TenantId: tenant_id,
				UserId:   "",
				Type:     dify_invocation.INVOKE_TYPE_ENCRYPT,
			},
			InvokeEncryptSchema: dify_invocation.InvokeEncryptSchema{
				Opt:       dify_invocation.ENCRYPT_OPT_DECRYPT,
				Namespace: dify_invocation.ENCRYPT_NAMESPACE_ENDPOINT,
				Identity:  endpoint.ID,
				Data:      endpoint.Settings,
				Config:    pluginDeclaration.Endpoint.Settings,
			},
		})
		if err != nil {
			return exception.InternalServerError(
				fmt.Errorf("failed to decrypt settings: %v", err),
			).ToResponse()
		}

		// mask settings
		decryptedSettings = encryption.MaskConfigCredentials(decryptedSettings, pluginDeclaration.Endpoint.Settings)

		endpoint.Settings = decryptedSettings
		endpoint.Declaration = pluginDeclaration.Endpoint

		endpoints[i] = endpoint
	}

	return entities.NewSuccessResponse(endpoints)
}

func ListPluginEndpoints(tenant_id string, plugin_id string, page int, page_size int) *entities.Response {
	endpoints, err := db.GetAll[models.Endpoint](
		db.Equal("plugin_id", plugin_id),
		db.Equal("tenant_id", tenant_id),
		db.OrderBy("created_at", true),
		db.Page(page, page_size),
	)
	if err != nil {
		return exception.InternalServerError(
			fmt.Errorf("failed to list endpoints: %v", err),
		).ToResponse()
	}

	manager := plugin_manager.Manager()
	if manager == nil {
		return exception.InternalServerError(
			errors.New("failed to get plugin manager"),
		).ToResponse()
	}

	// decrypt settings
	for i, endpoint := range endpoints {
		// get installation
		pluginInstallation, err := db.GetOne[models.PluginInstallation](
			db.Equal("plugin_id", plugin_id),
			db.Equal("tenant_id", tenant_id),
		)
		if err != nil {
			return exception.NotFoundError(
				fmt.Errorf("failed to find plugin installation: %v", err),
			).ToResponse()
		}

		pluginUniqueIdentifier, err := plugin_entities.NewPluginUniqueIdentifier(
			pluginInstallation.PluginUniqueIdentifier,
		)

		if err != nil {
			return exception.UniqueIdentifierError(
				fmt.Errorf("failed to parse plugin unique identifier: %v", err),
			).ToResponse()
		}

		pluginDeclaration, err := manager.GetDeclaration(
			pluginUniqueIdentifier,
			tenant_id,
			plugin_entities.PluginRuntimeType(pluginInstallation.RuntimeType),
		)
		if err != nil {
			return exception.InternalServerError(
				fmt.Errorf("failed to get plugin declaration: %v", err),
			).ToResponse()
		}

		if pluginDeclaration.Endpoint == nil {
			return exception.NotFoundError(errors.New("plugin does not have an endpoint")).ToResponse()
		}

		decryptedSettings, err := manager.BackwardsInvocation().InvokeEncrypt(&dify_invocation.InvokeEncryptRequest{
			BaseInvokeDifyRequest: dify_invocation.BaseInvokeDifyRequest{
				TenantId: tenant_id,
				UserId:   "",
				Type:     dify_invocation.INVOKE_TYPE_ENCRYPT,
			},
			InvokeEncryptSchema: dify_invocation.InvokeEncryptSchema{
				Opt:       dify_invocation.ENCRYPT_OPT_DECRYPT,
				Namespace: dify_invocation.ENCRYPT_NAMESPACE_ENDPOINT,
				Identity:  endpoint.ID,
				Data:      endpoint.Settings,
				Config:    pluginDeclaration.Endpoint.Settings,
			},
		})
		if err != nil {
			return exception.InternalServerError(
				fmt.Errorf("failed to decrypt settings: %v", err),
			).ToResponse()
		}

		// mask settings
		decryptedSettings = encryption.MaskConfigCredentials(decryptedSettings, pluginDeclaration.Endpoint.Settings)

		endpoint.Settings = decryptedSettings
		endpoint.Declaration = pluginDeclaration.Endpoint

		endpoints[i] = endpoint
	}

	return entities.NewSuccessResponse(endpoints)
}
