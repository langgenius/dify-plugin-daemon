package session_manager

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/langgenius/dify-plugin-daemon/internal/audit"
	"github.com/langgenius/dify-plugin-daemon/internal/core/dify_invocation"
	"github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel/access_types"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/cache"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
)

var (
	sessions    map[string]*Session = map[string]*Session{}
	sessionLock sync.RWMutex
)

const sessionCacheTTL = time.Minute * 30

// session need to implement the backwards_invocation.BackwardsInvocationWriter interface
type Session struct {
	ID                  string                                          `json:"id"`
	TraceContext        log.TraceContext                                `json:"trace_context"`
	IdentityContext     log.Identity                                    `json:"identity_context"`
	runtime             plugin_entities.PluginRuntimeSessionIOInterface `json:"-"`
	backwardsInvocation dify_invocation.BackwardsInvocation             `json:"-"`
	requestContext      context.Context                                 `json:"-"`

	TenantID               string                                 `json:"tenant_id"`
	UserID                 string                                 `json:"user_id"`
	PluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier `json:"plugin_unique_identifier"`
	ClusterID              string                                 `json:"cluster_id"`
	InvokeFrom             access_types.PluginAccessType          `json:"invoke_from"`
	Action                 access_types.PluginAccessAction        `json:"action"`
	Declaration            *plugin_entities.PluginDeclaration     `json:"declaration"`

	// information about incoming request
	ConversationID *string        `json:"conversation_id"`
	MessageID      *string        `json:"message_id"`
	AppID          *string        `json:"app_id"`
	EndpointID     *string        `json:"endpoint_id"`
	Context        map[string]any `json:"context"`
}

func sessionKey(id string) string {
	return fmt.Sprintf("session_info:%s", id)
}

// SessionCacheKey returns the Redis key used to store a session.
func SessionCacheKey(id string) string {
	return sessionKey(id)
}

// SessionCacheErrorKind classifies cache lookup failures for session diagnostics.
func SessionCacheErrorKind(err error) string {
	switch {
	case errors.Is(err, cache.ErrNotFound):
		return "not_found"
	case errors.Is(err, cache.ErrDBNotInit):
		return "redis_not_initialized"
	default:
		return "read_failed"
	}
}

// SessionCacheErrorHint returns an operator-facing hint for a cache error kind.
func SessionCacheErrorHint(kind string) string {
	switch kind {
	case "not_found":
		return "session cache key is missing; possible causes include session closed and deleted, TTL expired, wrong session_id, or Redis key prefix/DB mismatch"
	case "redis_not_initialized":
		return "Redis client is not initialized; check daemon Redis configuration and startup logs"
	default:
		return "Redis read or session decode failed; check Redis connectivity, auth, timeout, and cached value compatibility"
	}
}

type NewSessionPayload struct {
	TenantID               string                                 `json:"tenant_id"`
	UserID                 string                                 `json:"user_id"`
	PluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier `json:"plugin_unique_identifier"`
	ClusterID              string                                 `json:"cluster_id"`
	InvokeFrom             access_types.PluginAccessType          `json:"invoke_from"`
	Action                 access_types.PluginAccessAction        `json:"action"`
	Declaration            *plugin_entities.PluginDeclaration     `json:"declaration"`
	BackwardsInvocation    dify_invocation.BackwardsInvocation    `json:"backwards_invocation"`
	IgnoreCache            bool                                   `json:"ignore_cache"`
	ConversationID         *string                                `json:"conversation_id"`
	MessageID              *string                                `json:"message_id"`
	AppID                  *string                                `json:"app_id"`
	EndpointID             *string                                `json:"endpoint_id"`
	Context                map[string]any                         `json:"context"`
	RequestContext         context.Context                        `json:"-"`
}

func NewSession(payload NewSessionPayload) *Session {
	s := &Session{
		ID:                     uuid.New().String(),
		TenantID:               payload.TenantID,
		UserID:                 payload.UserID,
		PluginUniqueIdentifier: payload.PluginUniqueIdentifier,
		ClusterID:              payload.ClusterID,
		InvokeFrom:             payload.InvokeFrom,
		Action:                 payload.Action,
		Declaration:            payload.Declaration,
		backwardsInvocation:    payload.BackwardsInvocation,
		requestContext:         payload.RequestContext,
		ConversationID:         payload.ConversationID,
		MessageID:              payload.MessageID,
		AppID:                  payload.AppID,
		EndpointID:             payload.EndpointID,
		Context:                payload.Context,
	}

	s.propagateTraceContext()

	sessionLock.Lock()
	sessions[s.ID] = s
	sessionLock.Unlock()

	if !payload.IgnoreCache {
		cacheKey := sessionKey(s.ID)
		if err := cache.Store(cacheKey, s, sessionCacheTTL); err != nil {
			log.WarnContext(
				s.RequestContext(),
				"set session info to cache failed",
				"session_id", s.ID,
				"cache_key", cacheKey,
				"cluster_id", s.ClusterID,
				"plugin_unique_identifier", s.PluginUniqueIdentifier.String(),
				"error_class", SessionCacheErrorKind(err),
			)
		} else {
			log.WarnContext(
				s.RequestContext(),
				"session info cached",
				"session_id", s.ID,
				"cache_key", cacheKey,
				"cache_ttl_seconds", int(sessionCacheTTL.Seconds()),
				"cluster_id", s.ClusterID,
				"plugin_unique_identifier", s.PluginUniqueIdentifier.String(),
			)
		}
	}

	return s
}

// GetSession tries to get the session from local memory first, then from cache
//
// Usally, `GetSession` is only used in serverless mode, at this scenario, GetSession
// try to get trace context from cache and reload it to session
func GetSession(id string) (*Session, error) {
	sessionLock.RLock()
	session := sessions[id]
	sessionLock.RUnlock()

	if session == nil {
		// if session not found, it may be generated by another node, try to get it from cache
		cacheKey := sessionKey(id)
		session, err := cache.Get[Session](cacheKey)
		if err != nil {
			kind := SessionCacheErrorKind(err)
			return nil, fmt.Errorf(
				"failed to get session info from cache: cache_key=%s cache_error_kind=%s hint=%s: %w",
				cacheKey,
				kind,
				SessionCacheErrorHint(kind),
				err,
			)
		}

		// get a background context
		ctx := context.Background()
		// initalize trace context
		ctx = audit.Restore(ctx, session.TraceContext)
		ctx = log.WithIdentity(ctx, session.IdentityContext)

		session.requestContext = ctx
		session.propagateTraceContext()
		return session, nil
	}

	return session, nil
}

type DeleteSessionPayload struct {
	ID          string `json:"id"`
	IgnoreCache bool   `json:"ignore_cache"`
}

func DeleteSession(payload DeleteSessionPayload) {
	sessionLock.Lock()
	session := sessions[payload.ID]
	delete(sessions, payload.ID)
	sessionLock.Unlock()

	if !payload.IgnoreCache {
		cacheKey := sessionKey(payload.ID)
		_, err := cache.Del(cacheKey)
		if err != nil && !errors.Is(err, cache.ErrDBNotInit) {
			// A stale key would allow backwards invocations on other nodes
			// until the session TTL expires. Retry the idempotent DEL once.
			time.Sleep(20 * time.Millisecond)
			_, err = cache.Del(cacheKey)
		}
		if err != nil {
			if session != nil {
				log.WarnContext(
					session.RequestContext(),
					"delete session info from cache failed",
					"session_id", payload.ID,
					"cache_key", cacheKey,
					"cluster_id", session.ClusterID,
					"plugin_unique_identifier", session.PluginUniqueIdentifier.String(),
					"error_class", SessionCacheErrorKind(err),
				)
			} else {
				log.WarnContext(
					context.Background(),
					"delete session info from cache failed",
					"session_id", payload.ID,
					"cache_key", cacheKey,
					"error_class", SessionCacheErrorKind(err),
				)
			}
		} else if session != nil {
			log.InfoContext(
				session.RequestContext(),
				"session info deleted from cache",
				"session_id", payload.ID,
				"cache_key", cacheKey,
				"cluster_id", session.ClusterID,
				"plugin_unique_identifier", session.PluginUniqueIdentifier.String(),
			)
		}
	}
}

type CloseSessionPayload struct {
	IgnoreCache bool `json:"ignore_cache"`
}

func (s *Session) Close(payload CloseSessionPayload) {
	DeleteSession(DeleteSessionPayload{
		ID:          s.ID,
		IgnoreCache: payload.IgnoreCache,
	})
}

func (s *Session) BindRuntime(runtime plugin_entities.PluginRuntimeSessionIOInterface) {
	s.runtime = runtime
}

func (s *Session) Runtime() plugin_entities.PluginRuntimeSessionIOInterface {
	return s.runtime
}

func (s *Session) BindBackwardsInvocation(backwardsInvocation dify_invocation.BackwardsInvocation) {
	s.backwardsInvocation = backwardsInvocation
	s.propagateTraceContext()
}

func (s *Session) BackwardsInvocation() dify_invocation.BackwardsInvocation {
	return s.backwardsInvocation
}

// propagateTraceContext propagates the trace context from request context
// to session, so that some of the downstream calls may marshall the trace context
func (s *Session) propagateTraceContext() {
	if s.backwardsInvocation != nil && s.requestContext != nil {
		s.backwardsInvocation.SetContext(s.requestContext)
	}

	s.TraceContext, _ = log.SpanTrace(s.requestContext)
	s.IdentityContext, _ = log.IdentityFromContext(s.requestContext)
}

func (s *Session) RequestContext() context.Context {
	if s.requestContext == nil {
		return context.Background()
	}
	return s.requestContext
}

type PLUGIN_IN_STREAM_EVENT string

const (
	PLUGIN_IN_STREAM_EVENT_REQUEST  PLUGIN_IN_STREAM_EVENT = "request"
	PLUGIN_IN_STREAM_EVENT_RESPONSE PLUGIN_IN_STREAM_EVENT = "backwards_response"
)

type pluginInStreamMessage struct {
	SessionID      string                 `json:"session_id"`
	ConversationID *string                `json:"conversation_id"`
	MessageID      *string                `json:"message_id"`
	AppID          *string                `json:"app_id"`
	EndpointID     *string                `json:"endpoint_id"`
	Context        map[string]interface{} `json:"context"`
	Event          PLUGIN_IN_STREAM_EVENT `json:"event"`
	Data           any                    `json:"data"`
}

type runtimeContextWriter interface {
	WriteContext(
		ctx context.Context,
		sessionID string,
		action access_types.PluginAccessAction,
		data []byte,
	) error
}

func (s *Session) Message(event PLUGIN_IN_STREAM_EVENT, data any) []byte {
	b, _ := json.Marshal(pluginInStreamMessage{
		SessionID:      s.ID,
		ConversationID: s.ConversationID,
		MessageID:      s.MessageID,
		AppID:          s.AppID,
		EndpointID:     s.EndpointID,
		Context:        s.Context,
		Event:          event,
		Data:           data,
	})
	return b
}

func (s *Session) Write(event PLUGIN_IN_STREAM_EVENT, action access_types.PluginAccessAction, data any) error {
	return s.WriteContext(s.RequestContext(), event, action, data)
}

func (s *Session) WriteContext(
	ctx context.Context,
	event PLUGIN_IN_STREAM_EVENT,
	action access_types.PluginAccessAction,
	data any,
) error {
	if s.runtime == nil {
		return errors.New("runtime not bound")
	}
	message := s.Message(event, data)
	if runtime, ok := s.runtime.(runtimeContextWriter); ok {
		return runtime.WriteContext(s.AuditContext(ctx), s.ID, action, message)
	}
	return s.runtime.Write(s.ID, action, message)
}
