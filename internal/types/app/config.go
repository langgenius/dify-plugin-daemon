package app

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"os"
	"path"
	"strings"

	"time"

	"github.com/go-playground/validator/v10"
	gormConfig "github.com/langgenius/dify-plugin-daemon/internal/db/config"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	pkglog "github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
)

const (
	DB_TYPE_POSTGRESQL = "postgresql"
	DB_TYPE_PG_BOUNCER = "pgbouncer"
	DB_TYPE_MYSQL      = "mysql"
	DB_TYPE_OCEANBASE  = "oceanbase"
	DB_TYPE_SEEKDB     = "seekdb"
)

type Config struct {
	// server
	ServerHost     string `envconfig:"SERVER_HOST"`
	ServerPort     uint16 `envconfig:"SERVER_PORT" validate:"required"`
	ServerKey      string `envconfig:"SERVER_KEY" validate:"required"`
	ServerTimeZone string `envconfig:"SERVER_TZ" default:"UTC" validate:"timezone"`

	// admin api enable
	AdminApiEnabled bool   `envconfig:"ADMIN_API_ENABLED" default:"false"`
	AdminApiKey     string `envconfig:"ADMIN_API_KEY"`

	// dify inner api
	DifyInnerApiURL string `envconfig:"DIFY_INNER_API_URL" validate:"required"`
	DifyInnerApiKey string `envconfig:"DIFY_INNER_API_KEY" validate:"required"`

	// storage config
	// https://github.com/langgenius/dify-cloud-kit/blob/main/oss/factory/factory.go
	PluginStorageType      string `envconfig:"PLUGIN_STORAGE_TYPE" validate:"required"`
	PluginStorageOSSBucket string `envconfig:"PLUGIN_STORAGE_OSS_BUCKET"`

	// aws s3
	S3UseAwsManagedIam bool   `envconfig:"S3_USE_AWS_MANAGED_IAM" default:"false"`
	S3UseAWS           bool   `envconfig:"S3_USE_AWS" default:"true"`
	S3Endpoint         string `envconfig:"S3_ENDPOINT"`
	S3UsePathStyle     bool   `envconfig:"S3_USE_PATH_STYLE" default:"true"`
	AWSAccessKey       string `envconfig:"AWS_ACCESS_KEY"`
	AWSSecretKey       string `envconfig:"AWS_SECRET_KEY"`
	AWSRegion          string `envconfig:"AWS_REGION"`

	// tencent cos
	TencentCOSSecretKey string `envconfig:"TENCENT_COS_SECRET_KEY"`
	TencentCOSSecretId  string `envconfig:"TENCENT_COS_SECRET_ID"`
	TencentCOSRegion    string `envconfig:"TENCENT_COS_REGION"`
	TencentCOSEndpoint  string `envconfig:"TENCENT_COS_ENDPOINT"`

	// azure blob
	AzureBlobStorageContainerName      string `envconfig:"AZURE_BLOB_STORAGE_CONTAINER_NAME"`
	AzureBlobStorageConnectionString   string `envconfig:"AZURE_BLOB_STORAGE_CONNECTION_STRING"`
	AzureBlobStorageAccountURL         string `envconfig:"AZURE_BLOB_STORAGE_ACCOUNT_URL"`
	AzureBlobStorageUseManagedIdentity bool   `envconfig:"AZURE_BLOB_STORAGE_USE_MANAGED_IDENTITY" default:"false"`

	// aliyun oss
	AliyunOSSRegion          string `envconfig:"ALIYUN_OSS_REGION"`
	AliyunOSSEndpoint        string `envconfig:"ALIYUN_OSS_ENDPOINT"`
	AliyunOSSAccessKeyID     string `envconfig:"ALIYUN_OSS_ACCESS_KEY_ID"`
	AliyunOSSAccessKeySecret string `envconfig:"ALIYUN_OSS_ACCESS_KEY_SECRET"`
	AliyunOSSAuthVersion     string `envconfig:"ALIYUN_OSS_AUTH_VERSION" default:"v4"`
	AliyunOSSPath            string `envconfig:"ALIYUN_OSS_PATH"`
	AliyunOSSCloudBoxId      string `envconfig:"ALIYUN_OSS_CLOUDBOX_ID" default:""`

	// google gcs
	GoogleCloudStorageCredentialsB64 string `envconfig:"GCS_CREDENTIALS"`

	// huawei obs
	HuaweiOBSAccessKey string `envconfig:"HUAWEI_OBS_ACCESS_KEY"`
	HuaweiOBSSecretKey string `envconfig:"HUAWEI_OBS_SECRET_KEY"`
	HuaweiOBSServer    string `envconfig:"HUAWEI_OBS_SERVER"`
	HuaweiOBSPathStyle bool   `envconfig:"HUAWEI_OBS_PATH_STYLE"  default:"false"`

	// volcengine tos
	VolcengineTOSEndpoint  string `envconfig:"VOLCENGINE_TOS_ENDPOINT"`
	VolcengineTOSAccessKey string `envconfig:"VOLCENGINE_TOS_ACCESS_KEY"`
	VolcengineTOSSecretKey string `envconfig:"VOLCENGINE_TOS_SECRET_KEY"`
	VolcengineTOSRegion    string `envconfig:"VOLCENGINE_TOS_REGION"`

	// baidu bos
	BaiduBOSEndpoint  string `envconfig:"BAIDU_BOS_ENDPOINT"`
	BaiduBOSAccessKey string `envconfig:"BAIDU_BOS_ACCESS_KEY"`
	BaiduBOSSecretKey string `envconfig:"BAIDU_BOS_SECRET_KEY"`
	BaiduBOSRegion    string `envconfig:"BAIDU_BOS_REGION"`

	// local
	PluginStorageLocalRoot string `envconfig:"PLUGIN_STORAGE_LOCAL_ROOT"`

	// plugin remote installing
	PluginRemoteInstallingHost                string `envconfig:"PLUGIN_REMOTE_INSTALLING_HOST"`
	PluginRemoteInstallingPort                uint16 `envconfig:"PLUGIN_REMOTE_INSTALLING_PORT"`
	PluginRemoteInstallingEnabled             bool   `envconfig:"PLUGIN_REMOTE_INSTALLING_ENABLED" default:"true"`
	PluginRemoteInstallingMaxConn             int    `envconfig:"PLUGIN_REMOTE_INSTALLING_MAX_CONN"`
	PluginRemoteInstallingMaxSingleTenantConn int    `envconfig:"PLUGIN_REMOTE_INSTALLING_MAX_SINGLE_TENANT_CONN"`
	PluginRemoteInstallServerEventLoopNums    int    `envconfig:"PLUGIN_REMOTE_INSTALL_SERVER_EVENT_LOOP_NUMS"`

	// plugin endpoint
	PluginEndpointEnabled bool `envconfig:"PLUGIN_ENDPOINT_ENABLED" default:"true"`
	// Cancel undeclared GET 200 event streams on disconnect, except Last-Event-ID resumes.
	// Use an envconfig default so SetDefault preserves an explicit false.
	EndpointCancelGETSSEOnDisconnect bool `envconfig:"ENDPOINT_CANCEL_GET_SSE_ON_DISCONNECT" default:"true"`
	// Optional JSON array of exact route overrides, e.g.
	// [{"plugin_id":"author/plugin","method":"GET","path":"/sse","policy":"cancel"}].
	// A plugin_unique_identifier rule takes precedence over a plugin_id rule.
	EndpointDisconnectPolicyOverrides EndpointDisconnectPolicyOverrides `envconfig:"ENDPOINT_DISCONNECT_POLICY_OVERRIDES"`

	PluginWorkingPath string `envconfig:"PLUGIN_WORKING_PATH"` // where the plugin finally running
	// UvCacheDir overrides the uv package cache directory. When empty, cache lives under
	// PLUGIN_WORKING_PATH/.uv-cache. Set explicitly (e.g. /tmp/.uv-cache) for Docker/WSL bind mounts.
	UvCacheDir             string `envconfig:"UV_CACHE_DIR"`
	PluginMediaCacheSize   uint16 `envconfig:"PLUGIN_MEDIA_CACHE_SIZE"`
	PluginAssetCacheSize   uint16 `envconfig:"PLUGIN_ASSET_CACHE_SIZE"`
	PluginMediaCachePath   string `envconfig:"PLUGIN_MEDIA_CACHE_PATH"`
	PluginInstalledPath    string `envconfig:"PLUGIN_INSTALLED_PATH" validate:"required"` // where the plugin finally installed
	PluginPackageCachePath string `envconfig:"PLUGIN_PACKAGE_CACHE_PATH"`                 // where plugin packages stored

	// cache the tenant's model installation list in redis, off unless dify's own model providers cache is disabled
	PluginModelInstallationsCacheEnabled bool `envconfig:"PLUGIN_MODEL_INSTALLATIONS_CACHE_ENABLED"`
	// how long a tenant's cached model installation list survives without an explicit invalidation, in minutes
	PluginModelInstallationsCacheTTL int `envconfig:"PLUGIN_MODEL_INSTALLATIONS_CACHE_TTL"`

	// request timeout
	PluginMaxExecutionTimeout int `envconfig:"PLUGIN_MAX_EXECUTION_TIMEOUT" validate:"required"`

	// plugin install timeout in minutes
	PluginInstallTimeout int `envconfig:"PLUGIN_INSTALL_TIMEOUT" default:"15"`

	// local launching max concurrent
	PluginLocalLaunchingConcurrent int `envconfig:"PLUGIN_LOCAL_LAUNCHING_CONCURRENT" validate:"required"`

	// platform like local or aws lambda
	Platform PlatformType `envconfig:"PLATFORM" validate:"required"`

	// routine pool
	RoutinePoolSize int `envconfig:"ROUTINE_POOL_SIZE" validate:"required"`

	// redis
	RedisHost        string `envconfig:"REDIS_HOST"`
	RedisPort        uint16 `envconfig:"REDIS_PORT"`
	RedisPass        string `envconfig:"REDIS_PASSWORD"`
	RedisUser        string `envconfig:"REDIS_USERNAME"`
	RedisDB          int    `envconfig:"REDIS_DB"`
	RedisKeyPrefix   string `envconfig:"REDIS_KEY_PREFIX" default:"plugin_daemon"`
	RedisUseSsl      bool   `envconfig:"REDIS_USE_SSL"`
	RedisSSLCertReqs string `envconfig:"REDIS_SSL_CERT_REQS"`
	RedisSSLCACerts  string `envconfig:"REDIS_SSL_CA_CERTS"`

	// Azure Managed Identity (Entra ID) for Redis authentication
	RedisUseAzureManagedIdentity bool `envconfig:"REDIS_USE_AZURE_MANAGED_IDENTITY"`

	// redis sentinel
	RedisUseSentinel           bool    `envconfig:"REDIS_USE_SENTINEL"`
	RedisSentinels             string  `envconfig:"REDIS_SENTINELS"`
	RedisSentinelServiceName   string  `envconfig:"REDIS_SENTINEL_SERVICE_NAME"`
	RedisSentinelUsername      string  `envconfig:"REDIS_SENTINEL_USERNAME"`
	RedisSentinelPassword      string  `envconfig:"REDIS_SENTINEL_PASSWORD"`
	RedisSentinelSocketTimeout float64 `envconfig:"REDIS_SENTINEL_SOCKET_TIMEOUT"`

	// database
	DBType            string `envconfig:"DB_TYPE" default:"postgresql"`
	DBUsername        string `envconfig:"DB_USERNAME" validate:"required"`
	DBPassword        string `envconfig:"DB_PASSWORD" validate:"required"`
	DBHost            string `envconfig:"DB_HOST" validate:"required"`
	DBPort            uint16 `envconfig:"DB_PORT" validate:"required"`
	DBDatabase        string `envconfig:"DB_DATABASE" validate:"required"`
	DBDefaultDatabase string `envconfig:"DB_DEFAULT_DATABASE" validate:"required"`
	DBSslMode         string `envconfig:"DB_SSL_MODE" validate:"required,oneof=disable require"`

	// database connection pool settings
	DBMaxIdleConns    int           `envconfig:"DB_MAX_IDLE_CONNS" default:"10"`
	DBMaxOpenConns    int           `envconfig:"DB_MAX_OPEN_CONNS" default:"30"`
	DBConnMaxLifetime int           `envconfig:"DB_CONN_MAX_LIFETIME" default:"3600"`
	DBExtras          string        `envconfig:"DB_EXTRAS"`
	DBCharset         string        `envconfig:"DB_CHARSET"`
	DBGormLogLevel    string        `envconfig:"DB_GORM_LOG_LEVEL"`
	DBConnectTimeout  time.Duration `envconfig:"DB_CONNECT_TIMEOUT" default:"5s"`
	DBReadTimeout     time.Duration `envconfig:"DB_READ_TIMEOUT" default:"30s"`
	DBWriteTimeout    time.Duration `envconfig:"DB_WRITE_TIMEOUT" default:"30s"`

	// persistence storage
	PersistenceStoragePath    string `envconfig:"PERSISTENCE_STORAGE_PATH"`
	PersistenceStorageMaxSize int64  `envconfig:"PERSISTENCE_STORAGE_MAX_SIZE"`

	// force verifying signature for all plugins, not allowing install plugin not signed
	ForceVerifyingSignature bool `envconfig:"FORCE_VERIFYING_SIGNATURE" default:"true"`

	// enable or disable third-party signature verification for plugins
	ThirdPartySignatureVerificationEnabled bool `envconfig:"THIRD_PARTY_SIGNATURE_VERIFICATION_ENABLED"  default:"false"`
	// a comma-separated list of file paths to public keys in addition to the official public key for signature verification
	ThirdPartySignatureVerificationPublicKeys []string `envconfig:"THIRD_PARTY_SIGNATURE_VERIFICATION_PUBLIC_KEYS"  default:""`

	// Enforce signature verification for plugins claiming Langgenius authorship
	EnforceLanggeniusSignatures bool `envconfig:"ENFORCE_LANGGENIUS_PLUGIN_SIGNATURES" default:"true"`

	// lifetime state management
	LifetimeCollectionHeartbeatInterval int `envconfig:"LIFETIME_COLLECTION_HEARTBEAT_INTERVAL"  validate:"required"`
	LifetimeCollectionGCInterval        int `envconfig:"LIFETIME_COLLECTION_GC_INTERVAL" validate:"required"`
	LifetimeStateGCInterval             int `envconfig:"LIFETIME_STATE_GC_INTERVAL" validate:"required"`

	DifyInvocationConnectionIdleTimeout int `envconfig:"DIFY_INVOCATION_CONNECTION_IDLE_TIMEOUT" validate:"required"`

	DifyPluginServerlessConnectorURL           *string `envconfig:"DIFY_PLUGIN_SERVERLESS_CONNECTOR_URL"`
	DifyPluginServerlessConnectorAPIKey        *string `envconfig:"DIFY_PLUGIN_SERVERLESS_CONNECTOR_API_KEY"`
	DifyPluginServerlessConnectorLaunchTimeout int     `envconfig:"DIFY_PLUGIN_SERVERLESS_CONNECTOR_LAUNCH_TIMEOUT"`

	// Activation preflight: before dispatching an invocation to a serverless plugin,
	// call the connector's activate endpoint to wake a scaled-to-zero plugin and
	// block until it is ready. Disabled by default so it has no effect until
	// explicitly enabled.
	DifyPluginServerlessConnectorActivationEnabled bool `envconfig:"DIFY_PLUGIN_SERVERLESS_CONNECTOR_ACTIVATION_ENABLED" default:"false"`
	// DifyPluginServerlessConnectorActivationTimeout bounds, in seconds, how long
	// the daemon waits for the plugin to become ready during the activation
	// preflight. If the plugin is not woken up within this window the invocation
	// is treated as failed.
	DifyPluginServerlessConnectorActivationTimeout int `envconfig:"DIFY_PLUGIN_SERVERLESS_CONNECTOR_ACTIVATION_TIMEOUT"`
	// DifyPluginServerlessConnectorActivationKeepaliveInterval is the interval, in
	// seconds, at which the daemon re-calls the connector's activate endpoint while
	// an invocation is in flight, so a long-running invocation is not scaled down.
	// The connector idle time should be at least twice this interval.
	DifyPluginServerlessConnectorActivationKeepaliveInterval int `envconfig:"DIFY_PLUGIN_SERVERLESS_CONNECTOR_ACTIVATION_KEEPALIVE_INTERVAL" default:"60"`

	MaxServerlessRetryTimes         int   `envconfig:"MAX_SERVERLESS_RETRY_TIMES" default:"3"`
	MaxServerlessRequestBytes       int   `envconfig:"MAX_SERVERLESS_REQUEST_BYTES" default:"5242880"`
	MaxPluginPackageSize            int64 `envconfig:"MAX_PLUGIN_PACKAGE_SIZE" validate:"required"`
	MaxBundlePackageSize            int64 `envconfig:"MAX_BUNDLE_PACKAGE_SIZE" validate:"required"`
	MaxServerlessTransactionTimeout int   `envconfig:"MAX_SERVERLESS_TRANSACTION_TIMEOUT"`

	PythonInterpreterPath             string   `envconfig:"PYTHON_INTERPRETER_PATH"`
	UvPath                            string   `envconfig:"UV_PATH"  default:""`
	PythonEnvInitTimeout              int      `envconfig:"PYTHON_ENV_INIT_TIMEOUT" validate:"required"`
	PythonCompileAllExtraArgs         string   `envconfig:"PYTHON_COMPILE_ALL_EXTRA_ARGS"`
	PipMirrorAutoDetect               bool     `envconfig:"PIP_MIRROR_AUTO_DETECT" default:"true"`
	PipMirrorUrl                      string   `envconfig:"PIP_MIRROR_URL"`
	PipMirrorCandidates               []string `envconfig:"PIP_MIRROR_CANDIDATES"`
	PipMirrorAutoDetectTimeoutSeconds int      `envconfig:"PIP_MIRROR_AUTO_DETECT_TIMEOUT" default:"5"`
	PipPreferBinary                   bool     `envconfig:"PIP_PREFER_BINARY" default:"true"`
	PipVerbose                        bool     `envconfig:"PIP_VERBOSE" default:"true"`
	PipExtraArgs                      string   `envconfig:"PIP_EXTRA_ARGS"`
	PluginIgnoreUvLock                bool     `envconfig:"PLUGIN_IGNORE_UV_LOCK" default:"false"`

	// Runtime buffer configuration (applies to both local and serverless runtimes)
	// These are the new generic names that should be used going forward
	PluginRuntimeBufferSize    int `envconfig:"PLUGIN_RUNTIME_BUFFER_SIZE" default:"1024"`
	PluginRuntimeMaxBufferSize int `envconfig:"PLUGIN_RUNTIME_MAX_BUFFER_SIZE" default:"5242880"`

	// Legacy STDIO-specific buffer configuration (kept for backward compatibility)
	// If the new PluginRuntime* configs are not set, these will be used as fallback
	PluginStdioBufferSize    int `envconfig:"PLUGIN_STDIO_BUFFER_SIZE" default:"1024"`
	PluginStdioMaxBufferSize int `envconfig:"PLUGIN_STDIO_MAX_BUFFER_SIZE" default:"5242880"`

	DisplayClusterLog bool `envconfig:"DISPLAY_CLUSTER_LOG"`

	PPROFEnabled bool `envconfig:"PPROF_ENABLED"`

	// OpenTelemetry
	EnableOtel                 bool    `envconfig:"ENABLE_OTEL" default:"false"`
	OtlpTraceEndpoint          string  `envconfig:"OTLP_TRACE_ENDPOINT"`
	OtlpMetricEndpoint         string  `envconfig:"OTLP_METRIC_ENDPOINT"`
	OtlpBaseEndpoint           string  `envconfig:"OTLP_BASE_ENDPOINT" default:"http://localhost:4318"`
	OtelApiKey                 string  `envconfig:"OTEL_API_KEY"`
	OtelExporterProtocol       string  `envconfig:"OTEL_EXPORTER_OTLP_PROTOCOL" default:"http/protobuf"` // or grpc
	OtelExporterType           string  `envconfig:"OTEL_EXPORTER_TYPE" default:"otlp"`
	OtelSamplingRate           float64 `envconfig:"OTEL_SAMPLING_RATE" default:"1.0"`
	OtelBatchScheduleDelayMS   int     `envconfig:"OTEL_BATCH_EXPORT_SCHEDULE_DELAY" default:"5000"`
	OtelMaxQueueSize           int     `envconfig:"OTEL_MAX_QUEUE_SIZE" default:"2048"`
	OtelMaxExportBatchSize     int     `envconfig:"OTEL_MAX_EXPORT_BATCH_SIZE" default:"512"`
	OtelMetricExportIntervalMS int     `envconfig:"OTEL_METRIC_EXPORT_INTERVAL" default:"60000"`
	OtelBatchExportTimeoutMS   int     `envconfig:"OTEL_BATCH_EXPORT_TIMEOUT" default:"10000"`
	OtelMetricExportTimeoutMS  int     `envconfig:"OTEL_METRIC_EXPORT_TIMEOUT" default:"30000"`

	PrometheusEnabled bool `envconfig:"PROMETHEUS_ENABLED" default:"true"`

	SentryEnabled          bool    `envconfig:"SENTRY_ENABLED"`
	SentryDSN              string  `envconfig:"SENTRY_DSN"`
	SentryAttachStacktrace bool    `envconfig:"SENTRY_ATTACH_STACKTRACE"`
	SentryTracingEnabled   bool    `envconfig:"SENTRY_TRACING_ENABLED"`
	SentryTracesSampleRate float64 `envconfig:"SENTRY_TRACES_SAMPLE_RATE"`
	SentrySampleRate       float64 `envconfig:"SENTRY_SAMPLE_RATE"`

	// proxy settings for the daemon itself and dependency installation (uv)
	HttpProxy  string `envconfig:"HTTP_PROXY"`
	HttpsProxy string `envconfig:"HTTPS_PROXY"`
	NoProxy    string `envconfig:"NO_PROXY"`

	// proxy settings applied only to local plugin runtime processes, isolated
	// from the daemon proxy settings above. Plugin subprocesses never inherit
	// HTTP_PROXY/HTTPS_PROXY/NO_PROXY from the daemon config or environment;
	// each non-empty field below is passed to plugin processes as the
	// corresponding proxy environment variable (in both upper and lower case).
	PluginRuntimeHttpProxy  string `envconfig:"PLUGIN_RUNTIME_HTTP_PROXY"`
	PluginRuntimeHttpsProxy string `envconfig:"PLUGIN_RUNTIME_HTTPS_PROXY"`
	PluginRuntimeNoProxy    string `envconfig:"PLUGIN_RUNTIME_NO_PROXY"`

	// log settings
	HealthApiLogEnabled bool   `envconfig:"HEALTH_API_LOG_ENABLED" default:"true"`
	LogLevel            string `envconfig:"LOG_LEVEL" default:"INFO"`
	LogOutputFormat     string `envconfig:"LOG_OUTPUT_FORMAT" default:"text"`
	LogFile             string `envconfig:"LOG_FILE" default:""`

	// dify invocation write timeout in milliseconds
	DifyInvocationWriteTimeout int64 `envconfig:"DIFY_BACKWARDS_INVOCATION_WRITE_TIMEOUT" default:"5000"`
	// dify invocation read timeout in milliseconds
	DifyInvocationReadTimeout int64 `envconfig:"DIFY_BACKWARDS_INVOCATION_READ_TIMEOUT" default:"240000"`
	// LLM-only budgets in milliseconds. Zero inherits the existing read budget,
	// except the first-response budget, which inherits the effective LLM total.
	DifyInvocationLLMFirstResponseTimeout int64 `envconfig:"DIFY_BACKWARDS_INVOCATION_LLM_FIRST_RESPONSE_TIMEOUT" default:"0" validate:"gte=0"`
	DifyInvocationLLMIdleTimeout          int64 `envconfig:"DIFY_BACKWARDS_INVOCATION_LLM_IDLE_TIMEOUT" default:"0" validate:"gte=0"`
	DifyInvocationLLMTotalTimeout         int64 `envconfig:"DIFY_BACKWARDS_INVOCATION_LLM_TOTAL_TIMEOUT" default:"0" validate:"gte=0"`

	ResponseMaxBufferSize int64 `envconfig:"RESPONSE_MAX_BUFFER_SIZE" default:"31457280"`
}

// ApplyProxyEnvFallback fills HTTP(S)_PROXY / NO_PROXY from their lowercase
// counterparts when the uppercase variants are unset. Many systems and
// docker-compose setups only export lowercase http_proxy/https_proxy/no_proxy,
// and plugin_daemon needs these to reach the marketplace behind an HTTP(S) proxy.
// Uppercase values always take precedence over lowercase.
func (c *Config) ApplyProxyEnvFallback() {
	if c.HttpProxy == "" {
		c.HttpProxy = os.Getenv("http_proxy")
	}
	if c.HttpsProxy == "" {
		c.HttpsProxy = os.Getenv("https_proxy")
	}
	if c.NoProxy == "" {
		c.NoProxy = os.Getenv("no_proxy")
	}
}

func (c *Config) Validate() error {
	validator := validator.New()
	err := validator.Struct(c)
	if err != nil {
		return err
	}

	if c.PluginRemoteInstallingEnabled {
		if c.PluginRemoteInstallingHost == "" {
			return fmt.Errorf("plugin remote installing host is empty")
		}
		if c.PluginRemoteInstallingPort == 0 {
			return fmt.Errorf("plugin remote installing port is empty")
		}
		if c.PluginRemoteInstallingMaxConn == 0 {
			return fmt.Errorf("plugin remote installing max connection is empty")
		}
		if c.PluginRemoteInstallServerEventLoopNums == 0 {
			return fmt.Errorf("plugin remote install server event loop nums is empty")
		}
	}

	if c.MaxServerlessRequestBytes <= 0 {
		return fmt.Errorf("max serverless request bytes must be greater than zero")
	}

	switch c.Platform {
	case PLATFORM_SERVERLESS:
		if c.DifyPluginServerlessConnectorURL == nil {
			return fmt.Errorf("dify plugin serverless connector url is empty")
		}

		if c.DifyPluginServerlessConnectorAPIKey == nil {
			return fmt.Errorf("dify plugin serverless connector api key is empty")
		}

		if c.MaxServerlessTransactionTimeout == 0 {
			return fmt.Errorf("max serverless transaction timeout is empty")
		}

		if c.DifyPluginServerlessConnectorActivationEnabled && c.DifyPluginServerlessConnectorActivationTimeout <= 0 {
			return fmt.Errorf("dify plugin serverless connector activation timeout must be greater than zero when activation is enabled")
		}

		if c.DifyPluginServerlessConnectorActivationEnabled && c.DifyPluginServerlessConnectorActivationKeepaliveInterval <= 0 {
			return fmt.Errorf("dify plugin serverless connector activation keepalive interval must be greater than zero when activation is enabled")
		}
	case PLATFORM_LOCAL:
		if c.PluginWorkingPath == "" {
			return fmt.Errorf("plugin working path is empty")
		}
	default:
		return fmt.Errorf("invalid platform")
	}

	if c.PluginPackageCachePath == "" {
		return fmt.Errorf("plugin package cache path is empty")
	}

	if c.DBGormLogLevel != "" {
		if !gormConfig.ValidateGormLogLevel(c.DBGormLogLevel) {
			return fmt.Errorf("invalid gorm log level: '%s'. Valid levels are: silent, error, warn, info", c.DBGormLogLevel)
		}
	}
	if _, err := pkglog.ParseLevel(c.LogLevel); err != nil {
		return err
	}

	if c.RedisUseAzureManagedIdentity && c.RedisDB != 0 {
		return fmt.Errorf(
			"Azure Managed Redis only supports db 0, but REDIS_DB is set to %d; "+
				"please set REDIS_DB=0 when REDIS_USE_AZURE_MANAGED_IDENTITY is enabled", c.RedisDB)
	}

	return nil
}

func (c *Config) GetUvCacheDir() string {
	if strings.TrimSpace(c.UvCacheDir) != "" {
		return c.UvCacheDir
	}
	return path.Join(c.PluginWorkingPath, ".uv-cache")
}

// Prefers Stdio (legacy) config if user has customized it, falls back to Runtime (new) config.
func (c *Config) GetLocalRuntimeBufferSize() int {
	if c.PluginStdioBufferSize != 1024 && c.PluginStdioBufferSize != 0 {
		return c.PluginStdioBufferSize
	}
	return c.PluginRuntimeBufferSize
}

// Prefers Stdio (legacy) config if user has customized it, falls back to Runtime (new) config.
func (c *Config) GetLocalRuntimeMaxBufferSize() int {
	if c.PluginStdioMaxBufferSize != 5242880 && c.PluginStdioMaxBufferSize != 0 {
		return c.PluginStdioMaxBufferSize
	}
	return c.PluginRuntimeMaxBufferSize
}

// RedisTLSConfig builds a *tls.Config for Redis based on envs.
func (c *Config) RedisTLSConfig() (*tls.Config, error) {
	if !c.RedisUseSsl {
		return nil, nil
	}

	tlsConf := &tls.Config{
		MinVersion: tls.VersionTLS12,
	}

	// Load custom CA certificates if provided
	if strings.TrimSpace(c.RedisSSLCACerts) != "" {
		pem, err := os.ReadFile(c.RedisSSLCACerts)
		if err != nil {
			return nil, fmt.Errorf("read REDIS_SSL_CA_CERTS: %w", err)
		}
		pool := x509.NewCertPool()
		if !pool.AppendCertsFromPEM(pem) {
			return nil, fmt.Errorf("failed to append CA certs from %s", c.RedisSSLCACerts)
		}
		tlsConf.RootCAs = pool
	}

	// Configure certificate verification based on REDIS_SSL_CERT_REQS
	certReqs := strings.ToUpper(strings.TrimSpace(c.RedisSSLCertReqs))
	switch certReqs {
	case "CERT_NONE":
		// Skip all certificate verification (insecure)
		tlsConf.InsecureSkipVerify = true
	case "CERT_OPTIONAL", "CERT_REQUIRED", "":
		// Require valid certificate verification (default and most secure)
		// CERT_OPTIONAL is treated as CERT_REQUIRED for client-side TLS,
		// as servers almost always present certificates and the client's
		// choice is whether to validate them or not
		tlsConf.InsecureSkipVerify = false

		// Require CA certs to be explicitly provided when CERT_REQUIRED is set
		if certReqs == "CERT_REQUIRED" && strings.TrimSpace(c.RedisSSLCACerts) == "" {
			return nil, fmt.Errorf("REDIS_SSL_CA_CERTS must be provided when REDIS_SSL_CERT_REQS is set to CERT_REQUIRED")
		}
	default:
		// Invalid value - return an error instead of silently defaulting
		return nil, fmt.Errorf("invalid REDIS_SSL_CERT_REQS value: %s (valid options: CERT_NONE, CERT_OPTIONAL, CERT_REQUIRED)", certReqs)
	}

	return tlsConf, nil
}

type PlatformType string

const (
	PLATFORM_LOCAL      PlatformType = "local"
	PLATFORM_SERVERLESS PlatformType = "serverless"
)

func (p PlatformType) ToPluginRuntimeType() plugin_entities.PluginRuntimeType {
	if p == PLATFORM_LOCAL {
		return plugin_entities.PLUGIN_RUNTIME_TYPE_LOCAL
	}
	return plugin_entities.PLUGIN_RUNTIME_TYPE_SERVERLESS
}
