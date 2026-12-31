package parser

import "testing"

func TestSnakeToCamel(t *testing.T) {
	tests := []struct {
		input string
		want  string
	}{
		{"my_tool", "MyTool"},
		{"my-tool", "MyTool"},
		{"my tool", "MyTool"},
		{"alreadyCamel", "AlreadyCamel"},
		{"tool", "Tool"},
		{"a", "A"},
		{"", ""},
		{"_tool", "Tool"},
		{"tool-", "Tool"},
		{"my--tool", "MyTool"},
		{"my  tool", "MyTool"},
		{"a__b", "AB"},
		{"___", ""},
		{"élan_vital", "ÉlanVital"},
	}

	for _, tt := range tests {
		t.Run(tt.input, func(t *testing.T) {
			if got := SnakeToCamel(tt.input); got != tt.want {
				t.Errorf("SnakeToCamel(%q) = %q, want %q", tt.input, got, tt.want)
			}
		})
	}
}
