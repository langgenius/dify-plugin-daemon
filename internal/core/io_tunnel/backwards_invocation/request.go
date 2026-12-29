package backwards_invocation

import (
	"encoding/json"
	"fmt"

	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/internal/core/dify_invocation"
	"github.com/langgenius/dify-plugin-daemon/internal/core/session_manager"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
)

type BackwardsInvocationType = dify_invocation.InvokeType

type BackwardsInvocationWriter interface {
	Write(event session_manager.PLUGIN_IN_STREAM_EVENT, data any) error
	Done()
}

// BackwardsInvocation is a struct that represents a backwards invocation
// For different plugin runtime type, stream handler is different
//  1. Local and Remote: they are both full duplex, multiplexing could be implemented by different session
//     different session share the same physical channel.
//  2. Serverless: it is half duplex, one request could have multiple channels, we need to combine them into one stream
//
// That's why it has a writer, for different transaction, the writer is unique
type BackwardsInvocation struct {
	typ             BackwardsInvocationType
	id              string
	detailedRequest map[string]json.RawMessage
	session         *session_manager.Session

	op         *audit.Operation
	stopCancel func() bool
	errorClass string
	streamed   bool

	// writer is the writer that writes the data to the session
	// Write failures are reported without recording writer errors or payloads.
	writer BackwardsInvocationWriter

	// backwardsInvocation is the backwards invocation that is used to invoke dify
	backwardsInvocation dify_invocation.BackwardsInvocation
}

func NewBackwardsInvocation(
	typ BackwardsInvocationType,
	id string,
	session *session_manager.Session,
	writer BackwardsInvocationWriter,
	detailedRequest map[string]json.RawMessage,
) *BackwardsInvocation {
	return &BackwardsInvocation{
		typ:                 typ,
		id:                  id,
		detailedRequest:     detailedRequest,
		session:             session,
		writer:              writer,
		backwardsInvocation: session.BackwardsInvocation(),
	}
}

func (bi *BackwardsInvocation) GetID() string {
	return bi.id
}

func (bi *BackwardsInvocation) WriteError(err error) {
	if bi.errorClass == "" {
		bi.errorClass = "callback"
	}
	err1 := bi.writer.Write(
		session_manager.PLUGIN_IN_STREAM_EVENT_RESPONSE,
		NewErrorEvent(bi.id, err.Error()),
	)
	if err1 != nil {
		bi.writeFailed("backwards_invocation.write_error")
	}
}

func (bi *BackwardsInvocation) writeFailed(message string) {
	bi.errorClass = "write"
	log.WarnContext(bi.session.RequestContext(), message, "backwards_request_id", audit.ID(bi.id), "error_class", "write")
}

func (bi *BackwardsInvocation) WriteResponse(message string, data any) {
	bi.streamed = bi.streamed || message == "stream"
	err := bi.writer.Write(
		session_manager.PLUGIN_IN_STREAM_EVENT_RESPONSE,
		NewResponseEvent(bi.id, message, data),
	)
	if err != nil {
		bi.writeFailed("backwards_invocation.write_response error")
	}
}

func (bi *BackwardsInvocation) EndResponse() {
	err := bi.writer.Write(
		session_manager.PLUGIN_IN_STREAM_EVENT_RESPONSE,
		NewEndEvent(bi.id),
	)
	if err != nil {
		bi.writeFailed("backwards_invocation.write_response error")
	}
	if bi.op != nil {
		bi.stopCancel()
		switch {
		case bi.op.Context.Err() != nil:
			bi.op.Fail(bi.op.Context.Err(), "callback")
		case bi.errorClass != "":
			bi.op.Finish("error", bi.errorClass)
		case bi.streamed:
			bi.op.Finish("stream_completed", "none")
		default:
			bi.op.Finish("success", "none")
		}
	}
	bi.writer.Done()
}

func (bi *BackwardsInvocation) Type() BackwardsInvocationType {
	return bi.typ
}

func (bi *BackwardsInvocation) RequestData() map[string]json.RawMessage {
	return bi.detailedRequest
}

func (bi *BackwardsInvocation) TenantID() (string, error) {
	if bi.session == nil {
		return "", fmt.Errorf("session is nil")
	}
	return bi.session.TenantID, nil
}

func (bi *BackwardsInvocation) UserID() (string, error) {
	if bi.session == nil {
		return "", fmt.Errorf("session is nil")
	}
	return bi.session.UserID, nil
}
