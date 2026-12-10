package slim

import (
	"bytes"
	"errors"
	"os"
	"path/filepath"
	"testing"
)

func TestTruncate(t *testing.T) {
	tests := []struct {
		input string
		max   int
		want  string
	}{
		{"hello", 10, "hello"},
		{"hello", 5, "hello"},
		{"hello world", 5, "hello..."},
		{"", 5, ""},
		{"abc", 0, "..."},
	}
	for _, tt := range tests {
		got := truncate(tt.input, tt.max)
		if got != tt.want {
			t.Errorf("truncate(%q, %d) = %q; want %q", tt.input, tt.max, got, tt.want)
		}
	}
}

func TestPluginWorkingPath(t *testing.T) {
	tests := []struct {
		folder   string
		pluginID string
		wantEnd  string
	}{
		{"/plugins", "author/plugin:1.0.0", "author/plugin-1.0.0"},
		{"/plugins", "simple", "simple"},
		{"/plugins", "a:b:c", "a-b-c"},
		{"/plugins", "..prefixed", "..prefixed"},
	}
	for _, tt := range tests {
		got, err := pluginWorkingPath(tt.folder, tt.pluginID)
		if err != nil {
			t.Fatalf("pluginWorkingPath(%q, %q) unexpected error: %v", tt.folder, tt.pluginID, err)
		}
		want := filepath.Join(tt.folder, filepath.FromSlash(tt.wantEnd))
		if got != want {
			t.Errorf("pluginWorkingPath(%q, %q) = %q; want %q",
				tt.folder, tt.pluginID, got, want)
		}
	}
}

func TestPluginWorkingPath_RejectsTraversal(t *testing.T) {
	invalidIDs := []string{
		"",
		"   ",
		".",
		"..",
		"../outside",
		"author/../../outside",
		"author/./plugin",
		"/abs/path",
		"author/",
		"author//plugin",
		"..\\outside",
		"author\\plugin",
		"author/plugin\x00name",
	}
	for _, id := range invalidIDs {
		got, err := pluginWorkingPath("/plugins", id)
		if err == nil {
			t.Errorf("pluginWorkingPath(\"/plugins\", %q) = %q; want error", id, got)
			continue
		}
		var slimErr *SlimError
		if !errors.As(err, &slimErr) || slimErr.Code != ErrInvalidInput {
			t.Errorf("pluginWorkingPath(\"/plugins\", %q) error = %v; want %s", id, err, ErrInvalidInput)
		}
	}
}

func TestLocalEntryPointsRejectTraversalPluginID(t *testing.T) {
	parentDir := t.TempDir()
	pluginFolder := filepath.Join(parentDir, "plugins")
	outsideDir := filepath.Join(parentDir, "outside")
	if err := os.MkdirAll(pluginFolder, 0755); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(outsideDir, 0755); err != nil {
		t.Fatal(err)
	}
	sentinel := filepath.Join(outsideDir, "keep.txt")
	if err := os.WriteFile(sentinel, []byte("keep"), 0644); err != nil {
		t.Fatal(err)
	}

	localCfg := &LocalConfig{
		Folder:         pluginFolder,
		MarketplaceURL: "http://127.0.0.1:1",
	}

	err := RunLocal(&InvokeContext{PluginID: "../outside"}, localCfg, NewOutputWriter(&bytes.Buffer{}))
	var slimErr *SlimError
	if !errors.As(err, &slimErr) || slimErr.Code != ErrInvalidInput {
		t.Fatalf("RunLocal error = %v; want %s", err, ErrInvalidInput)
	}

	_, err = ExtractLocal(ExtractOptions{PluginID: "../outside"}, localCfg)
	if !errors.As(err, &slimErr) || slimErr.Code != ErrInvalidInput {
		t.Fatalf("ExtractLocal error = %v; want %s", err, ErrInvalidInput)
	}

	if _, statErr := os.Stat(sentinel); statErr != nil {
		t.Fatalf("outside directory should not be modified: %v", statErr)
	}
}

func TestEnv(t *testing.T) {
	t.Setenv("SLIM_TEST_VAR", "value")
	if got := env("SLIM_TEST_VAR", "default"); got != "value" {
		t.Errorf("env() = %q; want %q", got, "value")
	}
	if got := env("SLIM_TEST_UNSET_VAR", "default"); got != "default" {
		t.Errorf("env() = %q; want %q", got, "default")
	}
}

func TestEnvInt(t *testing.T) {
	t.Setenv("SLIM_TEST_INT", "42")
	if got := envInt("SLIM_TEST_INT", 0); got != 42 {
		t.Errorf("envInt() = %d; want 42", got)
	}

	t.Setenv("SLIM_TEST_INT_BAD", "abc")
	if got := envInt("SLIM_TEST_INT_BAD", 99); got != 99 {
		t.Errorf("envInt() = %d; want 99 (default on parse error)", got)
	}

	if got := envInt("SLIM_TEST_INT_UNSET", 10); got != 10 {
		t.Errorf("envInt() = %d; want 10", got)
	}
}
