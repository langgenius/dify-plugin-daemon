package main

import (
	"flag"
	"os"
	"os/exec"
	"testing"

	"github.com/stretchr/testify/require"
)

func TestCLIExitStatus(t *testing.T) {
	// Run main in a fresh process so the test observes the exit code a script sees.
	if os.Getenv("DIFY_TEST_CLI") == "1" {
		rootCommand.SetArgs(flag.Args())
		main()
		return
	}

	executable, err := os.Executable()
	require.NoError(t, err)

	tests := []struct {
		name     string
		args     []string
		exitCode int
		message  string
	}{
		{"version", []string{"version"}, 0, VersionX},
		{"help", []string{"plugin", "package", "--help"}, 0, "Usage:"},
		{"unknown command", []string{"unknown"}, 1, "unknown command"},
		{"unknown flag", []string{"plugin", "package", "example", "--unknown"}, 1, "unknown flag"},
		{"missing argument", []string{"plugin", "package"}, 1, "accepts 1 arg"},
		{"missing required flag", []string{"bundle", "append", "github", "example"}, 1, "repo_pattern"},
		{"plugin output path", []string{"plugin", "package", "./"}, 1, "invalid input path"},
		{"bundle output path", []string{"bundle", "package", "."}, 1, "invalid input path"},
		{"cleanup path", []string{"plugin", "cleanup", "--dry-run"}, 1, "--path is required"},
		{"github pattern", []string{"bundle", "append", "github", "example", "-r", "invalid"}, 1, "invalid github repo pattern"},
		{"marketplace pattern", []string{"bundle", "append", "marketplace", "example", "-m", "invalid"}, 1, "invalid marketplace pattern"},
		{"dependency index", []string{"bundle", "remove", "example", "-i", "invalid"}, 1, "invalid index"},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			args := append([]string{"-test.run=^TestCLIExitStatus$", "--"}, tt.args...)
			cmd := exec.CommandContext(t.Context(), executable, args...)
			cmd.Dir = t.TempDir()
			cmd.Env = append(cmd.Environ(), "DIFY_TEST_CLI=1", "HOME="+cmd.Dir)
			output, err := cmd.Output()
			if tt.exitCode == 0 {
				require.NoError(t, err)
				require.Contains(t, string(output), tt.message)
				return
			}

			var exitErr *exec.ExitError
			require.ErrorAs(t, err, &exitErr)
			require.Equal(t, tt.exitCode, exitErr.ExitCode())
			require.Contains(t, string(exitErr.Stderr), tt.message)
		})
	}
}
