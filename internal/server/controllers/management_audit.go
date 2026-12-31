package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/internal/server/constants"
	"github.com/langgenius/dify-plugin-daemon/internal/service"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities"
	"go.opentelemetry.io/otel/attribute"
)

const managementKey = "plugin_management_audit"

type managementRequest struct {
	op       *audit.Operation
	response *entities.Response
}

// AuditManagement runs outside auth and throttling so rejection never needs to
// open a multipart body. No response bytes are buffered or inspected.
func AuditManagement(serverKey string) gin.HandlerFunc {
	return func(c *gin.Context) {
		const prefix = "/plugin/:tenant_id/management/install/"
		var action string
		switch c.FullPath() {
		case prefix + "upload/package":
			action = "upload_package"
		case prefix + "upload/bundle":
			action = "upload_bundle"
		case prefix + "identifiers":
			action = "install_identifiers"
		case prefix + "upgrade":
			action = "upgrade"
		default:
			c.Next()
			return
		}

		requestID, user, source := uuid.NewString(), audit.Unknown, audit.Unknown
		if serverKey != "" && c.GetHeader(constants.X_API_KEY) == serverKey {
			// Only the authenticated internal API can assert upstream identity.
			if id := c.GetHeader("X-Request-ID"); validUUID(id) {
				requestID = id
			}
			if id := c.GetHeader("X-User-ID"); validUUID(id) {
				user = id
			}
			source = audit.Source(c.GetHeader("X-Plugin-Source"))
		}
		ctx := audit.WithRequestID(audit.Identity(c.Request.Context(), c.Param("tenant_id"), user), requestID)
		if action == "upload_package" || action == "upload_bundle" {
			ctx = audit.WithUploadSource(ctx, source)
		}
		op := audit.Start(ctx, "plugin.management", attribute.String("action", action))
		req := &managementRequest{op: op}
		c.Set(managementKey, req)
		c.Header("X-Request-ID", requestID)
		c.Request = c.Request.WithContext(op.Context)
		defer func() {
			if recovered := recover(); recovered != nil {
				op.Finish("error", "panic", attribute.Int("http_status", 500))
				if recovered == http.ErrAbortHandler {
					panic(recovered)
				}
				panic("plugin management handler failed")
			}
			req.finish(c.Writer.Status())
		}()
		c.Next()
	}
}

func validUUID(value string) bool {
	if len(value) != 32 && len(value) != 36 {
		return false
	}
	id, err := uuid.Parse(value)
	return err == nil && id != uuid.Nil
}

func (req *managementRequest) finish(status int) {
	fields := []attribute.KeyValue{attribute.Int("http_status", status)}
	if req.response != nil {
		fields = append(fields, attribute.Int("code", req.response.Code))
		if data, ok := req.response.Data.(*service.InstallPluginResponse); ok && data.TaskID != "" {
			fields = append(fields, attribute.String("task_id", audit.ID(data.TaskID)))
		}
	}
	class := "none"
	switch {
	case status == http.StatusForbidden:
		class = "forbidden"
	case status == http.StatusTooManyRequests:
		class = "rate_limit"
	case status == http.StatusUnauthorized:
		class = "unauthorized"
	case status < 200 || status >= 300:
		class = "http_status"
	case req.response == nil:
		class = "missing_result"
	case req.response.Code != 0:
		class = "business_error"
	default:
		req.op.Finish("success", "none", fields...)
		return
	}
	req.op.Finish("error", class, fields...)
}

func managementJSON(c *gin.Context, response *entities.Response) {
	if req, ok := c.Get(managementKey); ok {
		req.(*managementRequest).response = response
	}
	c.JSON(http.StatusOK, response)
}
