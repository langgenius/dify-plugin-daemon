package app

import (
	"crypto/tls"
	"os"
	"path/filepath"
	"strconv"
	"testing"

	"github.com/kelseyhightower/envconfig"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func newValidConfigForValidation() *Config {
	config := &Config{
		ServerPort:        5002,
		ServerKey:         "test-key",
		DifyInnerApiURL:   "http://localhost",
		DifyInnerApiKey:   "test-api-key",
		Platform:          PLATFORM_LOCAL,
		PluginWorkingPath: "plugin-working",
		DBType:            DB_TYPE_POSTGRESQL,
		DBUsername:        "postgres",
		DBPassword:        "postgres",
		DBHost:            "localhost",
		DBPort:            5432,
		DBDatabase:        "plugin",
	}
	config.SetDefault()
	return config
}

func TestEndpointDisconnectConfig(t *testing.T) {
	const overrides = "ENDPOINT_DISCONNECT_POLICY_OVERRIDES"
	t.Setenv(overrides, "")
	var config Config
	require.NoError(t, envconfig.Process("", &config))
	config.SetDefault()
	require.True(t, config.EndpointCancelGETSSEOnDisconnect)
	require.Empty(t, config.EndpointDisconnectPolicyOverrides)

	t.Setenv("ENDPOINT_CANCEL_GET_SSE_ON_DISCONNECT", "false")
	t.Setenv(overrides, `[
		{"plugin_id":"author/plugin","path":"sse","method":"GET","policy":"cancel"},
		{"plugin_unique_identifier":"author/plugin:1.0.0@0123456789abcdef0123456789abcdef","path":"/sse","method":"GET","policy":"continue"}
	]`)
	require.NoError(t, envconfig.Process("", &config))
	config.SetDefault()
	require.False(t, config.EndpointCancelGETSSEOnDisconnect)
	rules := config.EndpointDisconnectPolicyOverrides
	require.Equal(t, plugin_entities.EndpointDisconnectPolicyContinue, rules.Lookup("author/plugin:1.0.0@0123456789abcdef0123456789abcdef", "GET", "/sse"))
	require.Equal(t, plugin_entities.EndpointDisconnectPolicyCancel, rules.Lookup("author/plugin:2.0.0@0123456789abcdef0123456789abcdef", "GET", "/sse"))
	for _, invalid := range []string{
		"[", "{}", "null", "[] true", "[{}]",
		`[{"plugin_id":"a/b","method":"GET","path":"/sse","policy":"abort"}]`,
		`[{"plugin_id":"a/b","method":"invalid","path":"/sse","policy":"cancel"}]`,
		`[{"plugin_unique_identifier":"bad","method":"GET","path":"/sse","policy":"cancel"}]`,
		`[{"plugin_id":"a/b","method":"GET","path":"/*","policy":"cancel"}]`,
		`[{"plugin_id":"a/b","method":"GET","path":"/sse","policy":"cancel","typo":true}]`,
		`[{"plugin_id":"a/b","method":"GET","path":"sse","policy":"cancel"},{"plugin_id":"a/b","method":"GET","path":"/sse","policy":"continue"}]`,
	} {
		t.Setenv(overrides, invalid)
		require.ErrorContains(t, envconfig.Process("", &config), overrides, invalid)
	}
}

func TestGetUvCacheDir(t *testing.T) {
	t.Run("default under plugin working path", func(t *testing.T) {
		config := &Config{PluginWorkingPath: "/app/storage/cwd"}
		assert.Equal(t, filepath.Join("/app/storage/cwd", ".uv-cache"), config.GetUvCacheDir())
	})

	t.Run("explicit override", func(t *testing.T) {
		config := &Config{
			PluginWorkingPath: "/app/storage/cwd",
			UvCacheDir:        "/tmp/.uv-cache",
		}
		assert.Equal(t, "/tmp/.uv-cache", config.GetUvCacheDir())
	})

	t.Run("from env", func(t *testing.T) {
		t.Setenv("UV_CACHE_DIR", "/tmp/uv_cache")
		var parsed Config
		require.NoError(t, envconfig.Process("", &parsed))
		assert.Equal(t, "/tmp/uv_cache", parsed.GetUvCacheDir())
	})
}

func TestBackwardsLLMTimeoutConfig(t *testing.T) {
	t.Setenv("DIFY_BACKWARDS_INVOCATION_LLM_FIRST_RESPONSE_TIMEOUT", "300000")
	t.Setenv("DIFY_BACKWARDS_INVOCATION_LLM_IDLE_TIMEOUT", "120000")
	t.Setenv("DIFY_BACKWARDS_INVOCATION_LLM_TOTAL_TIMEOUT", "600000")
	var parsed Config
	require.NoError(t, envconfig.Process("", &parsed))
	require.EqualValues(t, 300000, parsed.DifyInvocationLLMFirstResponseTimeout)
	require.EqualValues(t, 120000, parsed.DifyInvocationLLMIdleTimeout)
	require.EqualValues(t, 600000, parsed.DifyInvocationLLMTotalTimeout)

	for _, field := range []string{"first_response", "idle", "total"} {
		t.Run(field, func(t *testing.T) {
			config := newValidConfigForValidation()
			require.NoError(t, config.Validate())
			switch field {
			case "first_response":
				config.DifyInvocationLLMFirstResponseTimeout = -1
			case "idle":
				config.DifyInvocationLLMIdleTimeout = -1
			case "total":
				config.DifyInvocationLLMTotalTimeout = -1
			}
			require.Error(t, config.Validate())
		})
	}
}

func TestValidateLogLevel(t *testing.T) {
	tests := []struct {
		name        string
		logLevel    string
		expectedErr string
	}{
		{
			name:     "empty uses default",
			logLevel: "",
		},
		{
			name:     "uppercase info",
			logLevel: "INFO",
		},
		{
			name:     "uppercase warn",
			logLevel: "WARN",
		},
		{
			name:        "invalid level",
			logLevel:    "verbose",
			expectedErr: `invalid LOG_LEVEL "verbose". Valid values are: DEBUG, INFO, WARN, ERROR`,
		},
		{
			name:        "lowercase rejected",
			logLevel:    "info",
			expectedErr: `invalid LOG_LEVEL "info". Valid values are: DEBUG, INFO, WARN, ERROR`,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			config := newValidConfigForValidation()
			config.LogLevel = tt.logLevel

			err := config.Validate()

			if tt.expectedErr != "" {
				require.Error(t, err)
				assert.Equal(t, tt.expectedErr, err.Error())
				return
			}

			require.NoError(t, err)
		})
	}
}

func TestConfigRedisKeyPrefixField(t *testing.T) {
	t.Setenv("REDIS_KEY_PREFIX", "enterprise-a")

	cfg := Config{}
	require.NoError(t, envconfig.Process("", &cfg))
	assert.Equal(t, "enterprise-a", cfg.RedisKeyPrefix)
}

func TestApplyProxyEnvFallback(t *testing.T) {
	t.Run("lowercase proxy envs are used when uppercase is unset", func(t *testing.T) {
		t.Setenv("http_proxy", "http://proxy:8080")
		t.Setenv("https_proxy", "https://proxy:8443")
		t.Setenv("no_proxy", "localhost,127.0.0.1")
		// ensure uppercase variants are not set
		t.Setenv("HTTP_PROXY", "")
		t.Setenv("HTTPS_PROXY", "")
		t.Setenv("NO_PROXY", "")

		cfg := Config{}
		cfg.ApplyProxyEnvFallback()

		assert.Equal(t, "http://proxy:8080", cfg.HttpProxy)
		assert.Equal(t, "https://proxy:8443", cfg.HttpsProxy)
		assert.Equal(t, "localhost,127.0.0.1", cfg.NoProxy)
	})

	t.Run("uppercase proxy envs take precedence over lowercase", func(t *testing.T) {
		t.Setenv("HTTP_PROXY", "http://upper:8080")
		t.Setenv("http_proxy", "http://lower:8080")

		cfg := Config{}
		cfg.ApplyProxyEnvFallback()

		assert.Equal(t, "http://upper:8080", cfg.HttpProxy)
		assert.Equal(t, "", cfg.HttpsProxy)
	})

	t.Run("already-set uppercase values are left untouched", func(t *testing.T) {
		cfg := Config{HttpProxy: "http://existing:8080"}
		cfg.ApplyProxyEnvFallback()
		assert.Equal(t, "http://existing:8080", cfg.HttpProxy)
	})
}

func TestMaxServerlessRequestBytesDefault(t *testing.T) {
	originalValue, hadOriginalValue := os.LookupEnv("MAX_SERVERLESS_REQUEST_BYTES")
	require.NoError(t, os.Unsetenv("MAX_SERVERLESS_REQUEST_BYTES"))
	t.Cleanup(func() {
		if hadOriginalValue {
			require.NoError(t, os.Setenv("MAX_SERVERLESS_REQUEST_BYTES", originalValue))
			return
		}
		require.NoError(t, os.Unsetenv("MAX_SERVERLESS_REQUEST_BYTES"))
	})

	cfg := Config{}
	require.NoError(t, envconfig.Process("", &cfg))
	assert.Equal(t, 5*1024*1024, cfg.MaxServerlessRequestBytes)
}

func TestValidateRejectsNonPositiveMaxServerlessRequestBytes(t *testing.T) {
	for _, maxRequestBytes := range []int{0, -1} {
		t.Run("max_request_bytes_"+strconv.Itoa(maxRequestBytes), func(t *testing.T) {
			config := newValidConfigForValidation()
			config.MaxServerlessRequestBytes = maxRequestBytes

			err := config.Validate()

			require.EqualError(t, err, "max serverless request bytes must be greater than zero")
		})
	}
}

func TestValidateRejectsNonPositiveActivationKeepaliveInterval(t *testing.T) {
	for _, interval := range []int{0, -1} {
		t.Run("keepalive_interval_"+strconv.Itoa(interval), func(t *testing.T) {
			config := newValidConfigForValidation()
			connectorURL := "http://localhost:5004"
			connectorAPIKey := "test-key"
			config.Platform = PLATFORM_SERVERLESS
			config.DifyPluginServerlessConnectorURL = &connectorURL
			config.DifyPluginServerlessConnectorAPIKey = &connectorAPIKey
			config.DifyPluginServerlessConnectorActivationEnabled = true
			config.DifyPluginServerlessConnectorActivationTimeout = 60
			config.DifyPluginServerlessConnectorActivationKeepaliveInterval = interval

			err := config.Validate()

			require.EqualError(t, err, "dify plugin serverless connector activation keepalive interval must be greater than zero when activation is enabled")
		})
	}
}

func TestPipMirrorAutoDetectDefault(t *testing.T) {
	originalValue, hadOriginalValue := os.LookupEnv("PIP_MIRROR_AUTO_DETECT")
	require.NoError(t, os.Unsetenv("PIP_MIRROR_AUTO_DETECT"))
	t.Cleanup(func() {
		if hadOriginalValue {
			require.NoError(t, os.Setenv("PIP_MIRROR_AUTO_DETECT", originalValue))
			return
		}
		require.NoError(t, os.Unsetenv("PIP_MIRROR_AUTO_DETECT"))
	})

	cfg := Config{}
	require.NoError(t, envconfig.Process("", &cfg))
	assert.True(t, cfg.PipMirrorAutoDetect)
}

func TestPipMirrorAutoDetectOverride(t *testing.T) {
	t.Setenv("PIP_MIRROR_AUTO_DETECT", "false")

	cfg := Config{}
	require.NoError(t, envconfig.Process("", &cfg))
	assert.False(t, cfg.PipMirrorAutoDetect)
}

func TestRedisTLSConfig(t *testing.T) {
	tests := []struct {
		name           string
		config         Config
		setupCA        bool
		expectedTLS    bool
		expectedError  bool
		errorContains  string
		validateConfig func(t *testing.T, tlsConfig *tls.Config)
	}{
		{
			name: "SSL disabled - returns nil",
			config: Config{
				RedisUseSsl: false,
			},
			expectedTLS:   false,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.Nil(t, tlsConfig)
			},
		},
		{
			name: "SSL enabled with default CERT_REQUIRED",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "",
			},
			expectedTLS:   true,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.NotNil(t, tlsConfig)
				assert.Equal(t, uint16(tls.VersionTLS12), tlsConfig.MinVersion)
				assert.False(t, tlsConfig.InsecureSkipVerify)
				assert.Nil(t, tlsConfig.RootCAs)
			},
		},
		{
			name: "SSL enabled with CERT_REQUIRED explicit and CA cert provided",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "CERT_REQUIRED",
			},
			setupCA:       true,
			expectedTLS:   true,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.NotNil(t, tlsConfig)
				assert.Equal(t, uint16(tls.VersionTLS12), tlsConfig.MinVersion)
				assert.False(t, tlsConfig.InsecureSkipVerify)
				assert.NotNil(t, tlsConfig.RootCAs)
			},
		},
		{
			name: "SSL enabled with CERT_REQUIRED lowercase and CA cert provided",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "cert_required",
			},
			setupCA:       true,
			expectedTLS:   true,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.NotNil(t, tlsConfig)
				assert.False(t, tlsConfig.InsecureSkipVerify)
				assert.NotNil(t, tlsConfig.RootCAs)
			},
		},
		{
			name: "SSL enabled with CERT_OPTIONAL",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "CERT_OPTIONAL",
			},
			expectedTLS:   true,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.NotNil(t, tlsConfig)
				assert.Equal(t, uint16(tls.VersionTLS12), tlsConfig.MinVersion)
				assert.False(t, tlsConfig.InsecureSkipVerify)
			},
		},
		{
			name: "SSL enabled with CERT_NONE",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "CERT_NONE",
			},
			expectedTLS:   true,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.NotNil(t, tlsConfig)
				assert.Equal(t, uint16(tls.VersionTLS12), tlsConfig.MinVersion)
				assert.True(t, tlsConfig.InsecureSkipVerify)
			},
		},
		{
			name: "SSL enabled with CERT_NONE lowercase",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "cert_none",
			},
			expectedTLS:   true,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.NotNil(t, tlsConfig)
				assert.True(t, tlsConfig.InsecureSkipVerify)
			},
		},
		{
			name: "SSL enabled with whitespace in CERT_REQS",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "  CERT_REQUIRED  ",
			},
			setupCA:       true,
			expectedTLS:   true,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.NotNil(t, tlsConfig)
				assert.False(t, tlsConfig.InsecureSkipVerify)
				assert.NotNil(t, tlsConfig.RootCAs)
			},
		},
		{
			name: "SSL enabled with invalid CERT_REQS value",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "INVALID_VALUE",
			},
			expectedTLS:   false,
			expectedError: true,
			errorContains: "invalid REDIS_SSL_CERT_REQS value",
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.Nil(t, tlsConfig)
			},
		},
		{
			name: "SSL enabled with custom CA certificate",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "CERT_REQUIRED",
			},
			setupCA:       true,
			expectedTLS:   true,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.NotNil(t, tlsConfig)
				assert.NotNil(t, tlsConfig.RootCAs)
				assert.False(t, tlsConfig.InsecureSkipVerify)
			},
		},
		{
			name: "SSL enabled with non-existent CA certificate file",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "CERT_REQUIRED",
				RedisSSLCACerts:  "/nonexistent/ca.crt",
			},
			expectedTLS:   false,
			expectedError: true,
			errorContains: "read REDIS_SSL_CA_CERTS",
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.Nil(t, tlsConfig)
			},
		},
		{
			name: "SSL enabled with CERT_REQUIRED but no CA certificate - should fail",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "CERT_REQUIRED",
				RedisSSLCACerts:  "",
			},
			expectedTLS:   false,
			expectedError: true,
			errorContains: "REDIS_SSL_CA_CERTS must be provided when REDIS_SSL_CERT_REQS is set to CERT_REQUIRED",
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.Nil(t, tlsConfig)
			},
		},
		{
			name: "SSL enabled with CERT_REQUIRED and whitespace-only CA certificate - should fail",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "CERT_REQUIRED",
				RedisSSLCACerts:  "   ",
			},
			expectedTLS:   false,
			expectedError: true,
			errorContains: "REDIS_SSL_CA_CERTS must be provided when REDIS_SSL_CERT_REQS is set to CERT_REQUIRED",
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.Nil(t, tlsConfig)
			},
		},
		{
			name: "SSL enabled with CERT_OPTIONAL and no CA certificate - should succeed (uses system CAs)",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "CERT_OPTIONAL",
				RedisSSLCACerts:  "",
			},
			expectedTLS:   true,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.NotNil(t, tlsConfig)
				assert.Nil(t, tlsConfig.RootCAs) // RootCAs is nil, will use system default
				assert.False(t, tlsConfig.InsecureSkipVerify)
			},
		},
		{
			name: "SSL enabled with empty string (defaults to CERT_REQUIRED) and no CA certificate - should succeed (uses system CAs)",
			config: Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: "",
				RedisSSLCACerts:  "",
			},
			expectedTLS:   true,
			expectedError: false,
			validateConfig: func(t *testing.T, tlsConfig *tls.Config) {
				assert.NotNil(t, tlsConfig)
				assert.Nil(t, tlsConfig.RootCAs) // Empty string case allows system CAs
				assert.False(t, tlsConfig.InsecureSkipVerify)
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			// Setup CA certificate if needed
			if tt.setupCA {
				tempDir, err := os.MkdirTemp("", "redis-tls-test-*")
				require.NoError(t, err)
				defer os.RemoveAll(tempDir)

				caFile := filepath.Join(tempDir, "ca.crt")
				err = os.WriteFile(caFile, []byte(testCACert), 0644)
				require.NoError(t, err)

				tt.config.RedisSSLCACerts = caFile
			}

			// Call RedisTLSConfig
			tlsConfig, err := tt.config.RedisTLSConfig()

			// Check error
			if tt.expectedError {
				assert.Error(t, err)
				if tt.errorContains != "" {
					assert.Contains(t, err.Error(), tt.errorContains)
				}
			} else {
				assert.NoError(t, err)
			}

			// Check TLS config existence
			if tt.expectedTLS {
				assert.NotNil(t, tlsConfig)
			}

			// Run custom validation
			if tt.validateConfig != nil {
				tt.validateConfig(t, tlsConfig)
			}
		})
	}
}

func TestRedisTLSConfigWithInvalidCAContent(t *testing.T) {
	tempDir, err := os.MkdirTemp("", "redis-tls-test-*")
	require.NoError(t, err)
	defer os.RemoveAll(tempDir)

	caFile := filepath.Join(tempDir, "invalid-ca.crt")
	err = os.WriteFile(caFile, []byte("invalid certificate content"), 0644)
	require.NoError(t, err)

	config := Config{
		RedisUseSsl:      true,
		RedisSSLCertReqs: "CERT_REQUIRED",
		RedisSSLCACerts:  caFile,
	}

	tlsConfig, err := config.RedisTLSConfig()
	assert.Error(t, err)
	assert.Contains(t, err.Error(), "failed to append CA certs")
	assert.Nil(t, tlsConfig)
}

func TestRedisTLSConfigCombinations(t *testing.T) {
	// Test that MinVersion is always set to TLS 1.2 when SSL is enabled
	tests := []struct {
		name     string
		certReqs string
		setupCA  bool
	}{
		{"CERT_NONE", "CERT_NONE", false},
		{"CERT_OPTIONAL", "CERT_OPTIONAL", false},
		{"CERT_REQUIRED", "CERT_REQUIRED", true}, // CERT_REQUIRED now requires CA cert
		{"Empty (default)", "", false},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			config := Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: tt.certReqs,
			}

			// Setup CA certificate if needed
			if tt.setupCA {
				tempDir, err := os.MkdirTemp("", "redis-tls-test-*")
				require.NoError(t, err)
				defer os.RemoveAll(tempDir)

				caFile := filepath.Join(tempDir, "ca.crt")
				err = os.WriteFile(caFile, []byte(testCACert), 0644)
				require.NoError(t, err)

				config.RedisSSLCACerts = caFile
			}

			tlsConfig, err := config.RedisTLSConfig()
			require.NoError(t, err)
			require.NotNil(t, tlsConfig)
			assert.Equal(t, uint16(tls.VersionTLS12), tlsConfig.MinVersion,
				"MinVersion should always be TLS 1.2")
		})
	}
}

func TestRedisTLSConfigCaseInsensitivity(t *testing.T) {
	cases := []struct {
		certReqs string
		needsCA  bool
	}{
		{"CERT_NONE", false},
		{"cert_none", false},
		{"Cert_None", false},
		{"CERT_OPTIONAL", false},
		{"cert_optional", false},
		{"Cert_Optional", false},
		{"CERT_REQUIRED", true},
		{"cert_required", true},
		{"Cert_Required", true},
	}

	for _, tc := range cases {
		t.Run(tc.certReqs, func(t *testing.T) {
			config := Config{
				RedisUseSsl:      true,
				RedisSSLCertReqs: tc.certReqs,
			}

			// Setup CA certificate if needed for CERT_REQUIRED variants
			if tc.needsCA {
				tempDir, err := os.MkdirTemp("", "redis-tls-test-*")
				require.NoError(t, err)
				defer os.RemoveAll(tempDir)

				caFile := filepath.Join(tempDir, "ca.crt")
				err = os.WriteFile(caFile, []byte(testCACert), 0644)
				require.NoError(t, err)

				config.RedisSSLCACerts = caFile
			}

			tlsConfig, err := config.RedisTLSConfig()
			assert.NoError(t, err, "Should accept case-insensitive cert requirements")
			assert.NotNil(t, tlsConfig)
		})
	}
}

// Test CA certificate in PEM format (self-signed certificate for testing)
const testCACert = `-----BEGIN CERTIFICATE-----
MIIDXTCCAkWgAwIBAgIJAKL0UG+mRqqSMA0GCSqGSIb3DQEBCwUAMEUxCzAJBgNV
BAYTAkFVMRMwEQYDVQQIDApTb21lLVN0YXRlMSEwHwYDVQQKDBhJbnRlcm5ldCBX
aWRnaXRzIFB0eSBMdGQwHhcNMTcwMjIyMDUwNzQ4WhcNMjcwMjIwMDUwNzQ4WjBF
MQswCQYDVQQGEwJBVTETMBEGA1UECAwKU29tZS1TdGF0ZTEhMB8GA1UECgwYSW50
ZXJuZXQgV2lkZ2l0cyBQdHkgTHRkMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIB
CgKCAQEAyVuOPQaVxQjBBg7CYBaKzVnfJKG6iFUvuQfJqXL9BKE8bTSASPrHGEFL
WLTh7MvYhE9nMLvPB7FzJFdI5K5pxWRmIFxM6pxEPGvGnF0Bc+cGSN2UFHQZW0Rc
qxZJu5Hbv9YMsGHG+VPx8mWfD8LDHD+M5lKVrNWfXeNXKXlPfnqP8N0vQAUv7z5Y
y0N0OJCcZqW3nFqGNAFLVqL3MzLz+2thqBKs3vG2VQ0NI0aL9T4eqN1qQXqIHWnQ
tLQgLhNCJVQxcLEu2KHyBXUJrI8FnxVAoOyPKq5wJjVPEwqBp5HWpqnNKO6eFXKE
l3BZshBqQ5W8Q6K5LQ0Hwd0qCtSxPwIDAQABo1AwTjAdBgNVHQ4EFgQU8Y1j8vPz
aR3JMXdDrLK9LeV0RjwwHwYDVR0jBBgwFoAU8Y1j8vPzaR3JMXdDrLK9LeV0Rjww
DAYDVR0TBAUwAwEB/zANBgkqhkiG9w0BAQsFAAOCAQEAeYr0R8wCLxq0ySl3EQ8G
bvF/VLgLCXlvVKEiKwrSkPZTzSmfOJcQfqCAH3pJjVqDOTAZ7H0cV8CzZVpK7q3U
VPl9D5p9hF0VJ3LcMhNLXNhp5C3WBBTqCXF5FQMxgNNwdlJW0cJLrXPG8D8yXhPc
M/qXYqd7K1Q4RiXBNLxSGEqPj5mZnVKZ7JQTKCYqF5uHVx3y8c7gK3nYaXNQfZFa
N8Qs9CZmKVFvJ4KU6nOaW5X8gTCrHvBFMFaQcKKpCmWZfLnPJZMdgZXvxhx5lXXU
9nKKqk7sKB4D6LqHKQ1qRx9HJJVP5LxHMYGpxGnxXNLMaCPjLMxVJpQSZLnVfj5Y
dQ==
-----END CERTIFICATE-----`

func validateStartupServerlessActivationConfig(t *testing.T) (Config, error) {
	t.Helper()
	t.Setenv("PLATFORM", "serverless")
	t.Setenv("SERVER_KEY", "test-key")
	t.Setenv("DIFY_INNER_API_URL", "http://localhost")
	t.Setenv("DIFY_INNER_API_KEY", "test-api-key")
	t.Setenv("DB_USERNAME", "postgres")
	t.Setenv("DB_PASSWORD", "postgres")
	t.Setenv("DB_HOST", "localhost")
	t.Setenv("DB_PORT", "5432")
	t.Setenv("DB_DATABASE", "plugin")
	t.Setenv("PLUGIN_REMOTE_INSTALLING_HOST", "localhost")
	t.Setenv("PLUGIN_REMOTE_INSTALLING_PORT", "5003")
	t.Setenv("DIFY_PLUGIN_SERVERLESS_CONNECTOR_URL", "http://localhost:5004")
	t.Setenv("DIFY_PLUGIN_SERVERLESS_CONNECTOR_API_KEY", "test-key")
	t.Setenv("DIFY_PLUGIN_SERVERLESS_CONNECTOR_ACTIVATION_ENABLED", "true")

	var cfg Config
	require.NoError(t, envconfig.Process("", &cfg))
	cfg.SetDefault()
	return cfg, cfg.Validate()
}

func TestActivationKeepaliveIntervalStartupDefault(t *testing.T) {
	const keepaliveEnv = "DIFY_PLUGIN_SERVERLESS_CONNECTOR_ACTIVATION_KEEPALIVE_INTERVAL"
	originalValue, hadOriginalValue := os.LookupEnv(keepaliveEnv)
	require.NoError(t, os.Unsetenv(keepaliveEnv))
	t.Cleanup(func() {
		if hadOriginalValue {
			require.NoError(t, os.Setenv(keepaliveEnv, originalValue))
			return
		}
		require.NoError(t, os.Unsetenv(keepaliveEnv))
	})

	cfg, err := validateStartupServerlessActivationConfig(t)

	require.NoError(t, err)
	assert.Equal(t, 60, cfg.DifyPluginServerlessConnectorActivationKeepaliveInterval)
}

func TestActivationKeepaliveIntervalStartupRejectsExplicitZero(t *testing.T) {
	t.Setenv("DIFY_PLUGIN_SERVERLESS_CONNECTOR_ACTIVATION_KEEPALIVE_INTERVAL", "0")

	cfg, err := validateStartupServerlessActivationConfig(t)

	assert.Equal(t, 0, cfg.DifyPluginServerlessConnectorActivationKeepaliveInterval)
	require.EqualError(t, err, "dify plugin serverless connector activation keepalive interval must be greater than zero when activation is enabled")
}

func TestActivationKeepaliveIntervalStartupExplicitValue(t *testing.T) {
	t.Setenv("DIFY_PLUGIN_SERVERLESS_CONNECTOR_ACTIVATION_KEEPALIVE_INTERVAL", "30")

	cfg, err := validateStartupServerlessActivationConfig(t)

	require.NoError(t, err)
	assert.Equal(t, 30, cfg.DifyPluginServerlessConnectorActivationKeepaliveInterval)
}
