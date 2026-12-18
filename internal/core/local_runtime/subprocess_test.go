package local_runtime

import (
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/langgenius/dify-plugin-daemon/internal/types/app"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/constants"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/stretchr/testify/require"
)

func pluginEnvSliceToMap(t *testing.T, env []string) map[string]string {
	t.Helper()
	envByKey := make(map[string]string, len(env))
	for _, item := range env {
		key, value, found := strings.Cut(item, "=")
		require.True(t, found)
		envByKey[key] = value
	}
	return envByKey
}

func TestBuildPluginCommandEnv(t *testing.T) {
	t.Setenv("PATH", "/test/bin")
	t.Setenv("HOME", "/test/home")
	t.Setenv("LANG", "en_US.UTF-8")
	t.Setenv("HTTP_PROXY", "http://env-proxy:8080")
	t.Setenv("http_proxy", "http://env-lower-proxy:8080")
	t.Setenv("HTTPS_PROXY", "http://env-proxy:8443")
	t.Setenv("https_proxy", "http://env-lower-proxy:8443")
	t.Setenv("NO_PROXY", "localhost,127.0.0.1")
	t.Setenv("no_proxy", "localhost,127.0.0.1")
	t.Setenv("DB_PASSWORD", "must-not-be-inherited")
	t.Setenv("SERVER_KEY", "must-not-be-inherited")
	t.Setenv("DIFY_INNER_API_KEY", "must-not-be-inherited")
	t.Setenv("AWS_ACCESS_KEY_ID", "must-not-be-inherited")
	t.Setenv("AWS_SECRET_ACCESS_KEY", "must-not-be-inherited")
	t.Setenv("REDIS_PASSWORD", "must-not-be-inherited")
	t.Setenv("ADMIN_API_KEY", "must-not-be-inherited")
	t.Setenv("UNRELATED_SECRET", "must-not-be-inherited")

	env := BuildPluginCommandEnv(&app.Config{
		HttpProxy:  "http://config-proxy:8080",
		HttpsProxy: "https://config-proxy:8443",
		NoProxy:    "localhost,127.0.0.1",
	})
	envByKey := pluginEnvSliceToMap(t, env)

	// allowlisted variables are passed through
	require.Equal(t, "/test/bin", envByKey["PATH"])
	require.Equal(t, "/test/home", envByKey["HOME"])
	require.Equal(t, "en_US.UTF-8", envByKey["LANG"])
	require.Equal(t, "local", envByKey["INSTALL_METHOD"])

	// daemon proxies and secrets never reach the plugin process
	for _, key := range []string{
		"HTTP_PROXY",
		"http_proxy",
		"HTTPS_PROXY",
		"https_proxy",
		"NO_PROXY",
		"no_proxy",
		"DB_PASSWORD",
		"SERVER_KEY",
		"DIFY_INNER_API_KEY",
		"AWS_ACCESS_KEY_ID",
		"AWS_SECRET_ACCESS_KEY",
		"REDIS_PASSWORD",
		"ADMIN_API_KEY",
		"UNRELATED_SECRET",
	} {
		require.NotContains(t, envByKey, key)
	}
}

func TestBuildPluginCommandEnvPluginRuntimeProxy(t *testing.T) {
	t.Setenv("HTTP_PROXY", "http://env-proxy:8080")
	t.Setenv("http_proxy", "http://env-lower-proxy:8080")
	t.Setenv("HTTPS_PROXY", "http://env-proxy:8443")
	t.Setenv("https_proxy", "http://env-lower-proxy:8443")
	t.Setenv("NO_PROXY", "localhost,127.0.0.1,internal.example")
	t.Setenv("no_proxy", "localhost,127.0.0.1,internal.example")

	t.Run("sets runtime proxies in both cases and ignores daemon proxies", func(t *testing.T) {
		envByKey := pluginEnvSliceToMap(t, BuildPluginCommandEnv(&app.Config{
			HttpProxy:               "http://daemon-proxy:3128",
			HttpsProxy:              "http://daemon-proxy:3128",
			NoProxy:                 "localhost,api,db",
			PluginRuntimeHttpProxy:  "http://ssrf_proxy:3128",
			PluginRuntimeHttpsProxy: "http://ssrf_proxy:3129",
			PluginRuntimeNoProxy:    "api",
		}))

		for _, key := range []string{"HTTP_PROXY", "http_proxy"} {
			require.Equal(t, "http://ssrf_proxy:3128", envByKey[key], key)
		}
		for _, key := range []string{"HTTPS_PROXY", "https_proxy"} {
			require.Equal(t, "http://ssrf_proxy:3129", envByKey[key], key)
		}
		for _, key := range []string{"NO_PROXY", "no_proxy"} {
			require.Equal(t, "api", envByKey[key], key)
		}
	})

	t.Run("sets only configured scheme without cross-scheme fallback", func(t *testing.T) {
		envByKey := pluginEnvSliceToMap(t, BuildPluginCommandEnv(&app.Config{
			HttpsProxy:             "http://daemon-proxy:3128",
			PluginRuntimeHttpProxy: "http://ssrf_proxy:3128",
		}))

		for _, key := range []string{"HTTP_PROXY", "http_proxy"} {
			require.Equal(t, "http://ssrf_proxy:3128", envByKey[key], key)
		}
		for _, key := range []string{"HTTPS_PROXY", "https_proxy", "NO_PROXY", "no_proxy"} {
			require.NotContains(t, envByKey, key, key)
		}
	})

	t.Run("empty runtime no-proxy leaves bypass list unset", func(t *testing.T) {
		envByKey := pluginEnvSliceToMap(t, BuildPluginCommandEnv(&app.Config{
			NoProxy:                 "localhost,api",
			PluginRuntimeHttpProxy:  "http://ssrf_proxy:3128",
			PluginRuntimeHttpsProxy: "http://ssrf_proxy:3128",
		}))

		require.Equal(t, "http://ssrf_proxy:3128", envByKey["HTTP_PROXY"])
		require.Equal(t, "http://ssrf_proxy:3128", envByKey["HTTPS_PROXY"])
		require.NotContains(t, envByKey, "NO_PROXY")
		require.NotContains(t, envByKey, "no_proxy")
	})

	t.Run("unset runtime proxies leave plugin without proxy even when daemon proxies are set", func(t *testing.T) {
		envByKey := pluginEnvSliceToMap(t, BuildPluginCommandEnv(&app.Config{
			HttpProxy:  "http://daemon-proxy:3128",
			HttpsProxy: "http://daemon-proxy:3128",
			NoProxy:    "localhost",
		}))

		for _, key := range []string{"HTTP_PROXY", "http_proxy", "HTTPS_PROXY", "https_proxy", "NO_PROXY", "no_proxy"} {
			require.NotContains(t, envByKey, key, key)
		}
	})
}

func TestGetInstanceCmdDoesNotInheritDaemonEnv(t *testing.T) {
	t.Setenv("PATH", "/test/bin")
	t.Setenv("DB_PASSWORD", "must-not-be-inherited")
	t.Setenv("SERVER_KEY", "must-not-be-inherited")
	t.Setenv("DIFY_INNER_API_KEY", "must-not-be-inherited")

	// minimal fake venv so getVirtualEnvironmentPythonPath succeeds
	workDir := t.TempDir()
	venvBin := filepath.Join(workDir, ".venv", "bin")
	require.NoError(t, os.MkdirAll(venvBin, 0o755))
	require.NoError(t, os.WriteFile(filepath.Join(venvBin, "python"), []byte("#!/bin/sh\n"), 0o755))

	r := &LocalPluginRuntime{appConfig: &app.Config{}}
	r.State = plugin_entities.PluginRuntimeState{WorkingPath: workDir}
	r.Config.Meta.Runner.Language = constants.Python
	r.Config.Meta.Runner.Entrypoint = "main"

	cmd, err := r.getInstanceCmd()
	require.NoError(t, err)

	envByKey := pluginEnvSliceToMap(t, cmd.Env)
	require.Equal(t, "/test/bin", envByKey["PATH"])
	require.Equal(t, "local", envByKey["INSTALL_METHOD"])
	require.NotContains(t, envByKey, "DB_PASSWORD")
	require.NotContains(t, envByKey, "SERVER_KEY")
	require.NotContains(t, envByKey, "DIFY_INNER_API_KEY")
}
