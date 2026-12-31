package service

import (
	"context"
	"crypto/sha256"
	"fmt"

	"github.com/gin-gonic/gin"
	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/internal/core/plugin_manager"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"go.opentelemetry.io/otel/attribute"
)

// One upload can prepare many UIDs. Keep a span per embedded package so the
// last dependency cannot overwrite the verification result of earlier ones.
type uploadAudit struct {
	op               *audit.Operation
	kind, class, raw string
	items            []*audit.Operation
	current          *audit.Operation
}

func startUpload(c *gin.Context, tenant, kind string, requested, forced bool) *uploadAudit {
	ctx := context.Background()
	if c != nil && c.Request != nil {
		ctx = c.Request.Context()
	}
	id, _ := log.IdentityFromContext(ctx)
	op := audit.Start(audit.Identity(ctx, tenant, id.UserID), "plugin.upload",
		attribute.String("kind", kind), attribute.Bool("verify_signature_requested", requested),
		attribute.Bool("verify_signature_required", forced || requested))
	return &uploadAudit{op: op, kind: kind, class: "read"}
}

func (a *uploadAudit) read(data []byte) {
	a.raw = fmt.Sprintf("%x", sha256.Sum256(data))
	a.class = "decode"
	a.op.Stage("read", attribute.String("raw_sha256", a.raw), attribute.String("raw_source", "uploaded_"+a.kind))
}

func (a *uploadAudit) decoded(uid plugin_entities.PluginUniqueIdentifier, raw []byte) *audit.Operation {
	fields := []attribute.KeyValue{
		attribute.String("plugin_unique_identifier", audit.UID(uid)),
		attribute.String("checksum", uid.Checksum()), attribute.String("checksum_source", "uid_normalized_sha256"),
		attribute.String("raw_sha256", a.raw), attribute.String("raw_source", "uploaded_"+a.kind),
	}
	if a.kind == "bundle" {
		fields = append(fields, attribute.String("embedded_raw_sha256", fmt.Sprintf("%x", sha256.Sum256(raw))))
	}
	a.current = audit.Start(a.op.Context, "plugin.package", fields...)
	a.items = append(a.items, a.current)
	return a.current
}

func (a *uploadAudit) prepared(pkg *plugin_manager.PreparedPackage) {
	a.current.Stage("prepared", attribute.Bool("declaration_verified", pkg.Declaration.Verified))
}

func (a *uploadAudit) persistFailed(pkg *plugin_manager.PreparedPackage, item *audit.Operation) {
	a.class = "persist"
	if pkg.HasPendingWrites() {
		a.class = "partial"
		item.Stage("partial")
	}
	item.Finish("error", a.class)
}

func (a *uploadAudit) finish(response *entities.Response) {
	fields := []attribute.KeyValue{}
	if response != nil {
		fields = append(fields, attribute.Int("code", response.Code))
	}
	if a.raw != "" {
		fields = append(fields, attribute.String("raw_sha256", a.raw))
	}
	if response != nil && response.Code == 0 {
		for _, op := range a.items {
			op.Finish("success", "none")
		}
		a.op.Finish("success", "none", fields...)
		return
	}
	if response == nil {
		a.class = "panic"
	}
	if a.current != nil {
		a.current.Finish("error", a.class)
	}
	for _, op := range a.items {
		op.Finish("error", "aborted")
	}
	a.op.Finish("error", a.class, fields...)
}
