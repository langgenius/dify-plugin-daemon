package controllers

import (
	"bytes"
	"mime/multipart"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"github.com/langgenius/dify-plugin-daemon/internal/audit/audittest"
	"github.com/langgenius/dify-plugin-daemon/internal/service"
	"github.com/langgenius/dify-plugin-daemon/internal/types/app"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"github.com/stretchr/testify/require"
)

func TestManagementAuditHTTPAndBusinessOutcomes(t *testing.T) {
	gin.SetMode(gin.TestMode)
	const prefix = "/plugin/:tenant_id/management/install/"
	requestID, user := uuid.NewString(), uuid.NewString()
	for _, tc := range []struct {
		route  string
		status int
		class  string
	}{
		{"upload/package", 200, "business_error"}, {"upload/bundle", 200, "business_error"},
		{"upload/package", 403, "forbidden"}, {"upload/bundle", 429, "rate_limit"},
		{"identifiers", 200, "none"}, {"upgrade", 500, "panic"}, {"identifiers", 401, "unauthorized"},
	} {
		t.Run(tc.route+"/"+tc.class, func(t *testing.T) {
			capture := audittest.Start(t, true)
			engine := gin.New()
			engine.Use(log.RecoveryMiddleware(), log.TraceMiddleware(), log.LoggerMiddleware(), AuditManagement(audittest.Secret))
			cfg := &app.Config{MaxPluginPackageSize: 2048, MaxBundlePackageSize: 2048}
			handler := UploadPlugin(cfg)
			field := "dify_pkg"
			if tc.route == "upload/bundle" {
				handler = UploadBundle(cfg)
				field = "dify_bundle"
			}
			if tc.route == "identifiers" {
				handler = func(c *gin.Context) {
					managementJSON(c, entities.NewSuccessResponse(&service.InstallPluginResponse{TaskID: "task-a"}))
				}
			}
			engine.POST(prefix+tc.route, func(c *gin.Context) {
				if tc.status == 500 {
					panic(audittest.Secret)
				}
				if tc.status != 200 {
					c.AbortWithStatus(tc.status)
					return
				}
				c.Next()
			}, handler)
			var buf bytes.Buffer
			form := multipart.NewWriter(&buf)
			file, err := form.CreateFormFile(field, audittest.Secret)
			require.NoError(t, err)
			_, err = file.Write([]byte(audittest.Secret))
			require.NoError(t, err)
			require.NoError(t, form.WriteField("verify_signature", "true"))
			require.NoError(t, form.WriteField("source", "github"))
			require.NoError(t, form.Close())
			req := httptest.NewRequest("POST", strings.Replace(prefix, ":tenant_id", "tenant", 1)+tc.route+"?key="+audittest.Secret, &buf)
			req.Header.Set("Content-Type", form.FormDataContentType())
			req.Header.Set("Authorization", "Bearer "+audittest.Secret)
			req.Header.Set("X-User-ID", user)
			req.Header.Set("X-Request-ID", requestID)
			if tc.status != 401 {
				req.Header.Set("X-Api-Key", audittest.Secret)
			}
			req.Header.Set("traceparent", "00-"+strings.Repeat("1", 32)+"-"+strings.Repeat("2", 16)+"-00")
			recorder := httptest.NewRecorder()
			engine.ServeHTTP(recorder, req)
			require.Equal(t, tc.status, recorder.Code)
			events := capture.Events(t, "plugin.management")
			require.GreaterOrEqual(t, len(events), 2)
			last := events[len(events)-1]
			require.Equal(t, tc.class, last.Attr["error_class"])
			require.EqualValues(t, tc.status, last.Attr["http_status"])
			if strings.HasPrefix(tc.route, "upload/") {
				require.Equal(t, "unknown", last.Attr["source"])
			}
			require.Equal(t, strings.Repeat("1", 32), last.Trace)
			require.Empty(t, capture.Ended())
			if tc.status == 401 {
				require.NotEqual(t, requestID, last.Attr["request_id"])
				require.Equal(t, "unknown", last.Identity["user_id"])
			} else {
				require.Equal(t, requestID, last.Attr["request_id"])
				require.Equal(t, user, last.Identity["user_id"])
			}
			if tc.class == "business_error" {
				require.EqualValues(t, -400, last.Attr["code"])
				require.Equal(t, true, events[1].Attr["verify_signature_requested"])
				require.EqualValues(t, len(audittest.Secret), events[1].Attr["size"])
			}
			if tc.class == "none" {
				require.Equal(t, "task-a", last.Attr["task_id"])
			} else {
				require.Equal(t, "error", last.Attr["outcome"])
			}
		})
	}
}
