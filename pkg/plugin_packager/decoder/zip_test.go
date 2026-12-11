package decoder

import (
	"testing"

	"github.com/stretchr/testify/require"
)

func TestZipPluginDecoderRejectsDuplicatePaths(t *testing.T) {
	for _, second := range []string{"docs/note.txt", "./docs/note.txt", `docs\note.txt`} {
		t.Run(second, func(t *testing.T) {
			pkg := buildTestZip(t,
				testZipEntry{"manifest.yaml", "name: test"},
				testZipEntry{"docs/note.txt", "first"},
				testZipEntry{second, "second"},
			)
			_, err := NewZipPluginDecoder(pkg)
			require.ErrorContains(t, err, "duplicate path in plugin package")
		})
	}
}

func TestCalculateChecksumRejectsDuplicatePaths(t *testing.T) {
	pkg := buildTestZip(t, testZipEntry{"note.txt", "first"}, testZipEntry{"note.txt", "second"})
	// Exercise the checksum function independently of constructor validation.
	decoder := &ZipPluginDecoder{reader: mustZipReader(t, pkg)}
	checksum, err := CalculateChecksum(decoder)
	require.ErrorContains(t, err, "duplicate path in plugin package")
	require.Empty(t, checksum)
}

func TestChecksumIncludesSameFilenameInDifferentDirectories(t *testing.T) {
	pkg := buildTestZip(t,
		testZipEntry{"two/note.txt", "two"},
		testZipEntry{"one/note.txt", "one"},
		testZipEntry{"manifest.yaml", "name: test"},
	)
	decoder, err := NewZipPluginDecoder(pkg)
	require.NoError(t, err)
	checksum, err := decoder.Checksum()
	require.NoError(t, err)
	require.Equal(t, "bba6368fa671046d29d7ff32fa5d0ff61c2dc5a7ab546ba4bc0ebff641bc3b6a", checksum)
}
