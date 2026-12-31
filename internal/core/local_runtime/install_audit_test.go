package local_runtime

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/langgenius/dify-plugin-daemon/internal/audit/audittest"
	"github.com/langgenius/dify-plugin-daemon/internal/types/app"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/routine"
	"github.com/stretchr/testify/require"
	"go.opentelemetry.io/otel/codes"
)

func TestDependencyInstallAuditRedaction(t *testing.T) {
	routine.InitPool(8)
	capture := audittest.Start(t, true)
	dir := t.TempDir()
	fake := filepath.Join(dir, "uv")
	require.NoError(t, os.WriteFile(fake, []byte("#!/bin/sh\necho \"$@\"\necho \"$@\" >&2\nexit 1\n"), 0700))
	runtime := &LocalPluginRuntime{appConfig: &app.Config{
		UvCacheDir: dir, PythonEnvInitTimeout: 30, PipMirrorUrl: "https://user:" + audittest.Secret + "@example.invalid/simple",
	}}
	runtime.State.WorkingPath = dir
	err := runtime.installDependencies(fake, requirementsTxtFile)
	require.ErrorContains(t, err, audittest.Secret)
	require.Len(t, capture.Ended(), 1)
	require.Equal(t, codes.Error, capture.Ended()[0].Status().Code)
}
