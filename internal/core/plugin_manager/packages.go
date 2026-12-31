package plugin_manager

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"os"

	"github.com/langgenius/dify-plugin-daemon/internal/db"
	"github.com/langgenius/dify-plugin-daemon/internal/types/models"
	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	"github.com/langgenius/dify-plugin-daemon/pkg/plugin_packager/decoder"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/cache"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/cache/helper"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
)

type PreparedPackage struct {
	UniqueIdentifier plugin_entities.PluginUniqueIdentifier
	Declaration      plugin_entities.PluginDeclaration
	Verification     *decoder.Verification
	Package          []byte
	Assets           map[string][]byte
	AssetIDs         []string

	signatureConfig      *decoder.ThirdPartySignatureVerificationConfig
	packageSaved         bool
	assetCleanupFailed   bool
	packageExisted       bool
	previousPackage      []byte
	createdDeclarationID string
}

func (p *PluginManager) PreparePackage(
	pkg []byte,
	thirdPartySignatureVerificationConfig *decoder.ThirdPartySignatureVerificationConfig,
) (*PreparedPackage, error) {
	// try to decode the package
	packageDecoder, err := decoder.NewZipPluginDecoderWithThirdPartySignatureVerificationConfig(pkg, thirdPartySignatureVerificationConfig)
	if err != nil {
		return nil, err
	}
	defer packageDecoder.Close()

	// get the declaration
	declaration, err := packageDecoder.Manifest()
	if err != nil {
		return nil, err
	}

	if err := declaration.ManifestValidate(); err != nil {
		return nil, errors.Join(err, fmt.Errorf("illegal plugin manifest"))
	}

	// get the assets
	assets, err := packageDecoder.Assets()
	if err != nil {
		return nil, err
	}

	uniqueIdentifier, err := packageDecoder.UniqueIdentity()
	if err != nil {
		return nil, err
	}

	verification, _ := packageDecoder.Verification()
	if verification == nil && packageDecoder.Verified() {
		verification = decoder.DefaultVerification()
	}

	return &PreparedPackage{
		UniqueIdentifier: uniqueIdentifier,
		Declaration:      declaration,
		Verification:     verification,
		Package:          pkg,
		Assets:           assets,
		signatureConfig:  thirdPartySignatureVerificationConfig,
	}, nil
}

var errVerifiedPackageReplacement = errors.New("an unverified package cannot replace a verified plugin package")

func lockPackageWrite(
	identifier plugin_entities.PluginUniqueIdentifier,
) (*cache.OwnedLock, func(), error) {
	lock, err := helper.AcquirePluginPackageLock(identifier)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to lock plugin package: %w", err)
	}

	ctx, cancel := context.WithCancel(context.Background())
	renewal := lock.KeepAlive(ctx, helper.PLUGIN_PACKAGE_LOCK_TTL)
	return lock, func() {
		cancel()
		if err := <-renewal; err != nil {
			log.Warn("failed to renew plugin package lock", "plugin", identifier.String(), "error_class", "package_lock")
		}
		if err := lock.Unlock(); err != nil {
			log.Warn("failed to release plugin package lock", "plugin", identifier.String(), "error_class", "package_lock")
		}
	}, nil
}

func (p *PluginManager) PersistPackage(
	prepared *PreparedPackage,
) (*plugin_entities.PluginDeclaration, error) {
	lock, release, err := lockPackageWrite(prepared.UniqueIdentifier)
	if err != nil {
		return nil, err
	}
	defer release()

	declaration := prepared.Declaration
	prepared.AssetIDs = nil
	prepared.packageSaved = false
	prepared.assetCleanupFailed = false
	prepared.packageExisted = false
	prepared.previousPackage = nil
	prepared.createdDeclarationID = ""

	identifier := prepared.UniqueIdentifier.String()
	stored, err := db.GetOne[models.PluginDeclaration](db.Equal("plugin_unique_identifier", identifier))
	if err != nil && !errors.Is(err, db.ErrDatabaseNotFound) {
		return nil, err
	}
	if stored.Declaration.Verified && !declaration.Verified {
		return nil, errVerifiedPackageReplacement
	}

	prepared.packageExisted, err = p.packageBucket.Exists(identifier)
	if err != nil {
		return nil, err
	}
	if prepared.packageExisted {
		prepared.previousPackage, err = p.packageBucket.Get(identifier)
		if err != nil {
			return nil, err
		}
		if !declaration.Verified {
			existing, err := decoder.NewZipPluginDecoderWithThirdPartySignatureVerificationConfig(
				prepared.previousPackage, prepared.signatureConfig,
			)
			if err != nil {
				return nil, fmt.Errorf("failed to check stored plugin package: %w", err)
			}
			defer existing.Close()
			if existing.Verified() {
				return nil, errVerifiedPackageReplacement
			}
		}
	}

	if err := helper.InvalidatePluginPackageDeclarationCache(prepared.UniqueIdentifier); err != nil {
		return nil, fmt.Errorf("failed to invalidate plugin declaration cache: %w", err)
	}

	cleanupAssets := !prepared.packageExisted && stored.ID == ""
	defer func() {
		if cleanupAssets {
			p.deletePreparedAssets(prepared)
		}
	}()
	prepared.AssetIDs, err = p.mediaBucket.RemapAssets(&declaration, prepared.Assets)
	if err != nil {
		return nil, fmt.Errorf("failed to remap assets: %w", err)
	}

	if err := lock.Renew(helper.PLUGIN_PACKAGE_LOCK_TTL); err != nil {
		return nil, err
	}
	if err := p.packageBucket.Save(identifier, prepared.Package); err != nil {
		return nil, err
	}
	prepared.packageSaved = true
	cleanupAssets = false

	if err := lock.Renew(helper.PLUGIN_PACKAGE_LOCK_TTL); err != nil {
		return nil, err
	}
	if err := prepared.saveDeclaration(stored, declaration); err != nil {
		current, lookupErr := db.GetOne[models.PluginDeclaration](db.Equal("plugin_unique_identifier", identifier))
		if lookupErr != nil && !errors.Is(lookupErr, db.ErrDatabaseNotFound) {
			return nil, errors.Join(err, lookupErr)
		}
		if lookupErr != nil || current.Declaration.Verified != declaration.Verified {
			if lockErr := lock.Renew(helper.PLUGIN_PACKAGE_LOCK_TTL); lockErr != nil {
				return nil, errors.Join(err, lockErr)
			}
			restoreErr := p.restorePreviousPackage(prepared)
			cleanupAssets = restoreErr == nil && !prepared.packageExisted && current.ID == ""
			return nil, errors.Join(err, restoreErr)
		}
	}

	prepared.Declaration = declaration
	return &prepared.Declaration, nil
}

func (prepared *PreparedPackage) saveDeclaration(
	stored models.PluginDeclaration,
	declaration plugin_entities.PluginDeclaration,
) error {
	if stored.ID == "" {
		record := &models.PluginDeclaration{
			PluginUniqueIdentifier: prepared.UniqueIdentifier.String(),
			PluginID:               prepared.UniqueIdentifier.PluginID(),
			Declaration:            declaration,
		}
		if err := db.Create(record); err != nil {
			existing, lookupErr := db.GetOne[models.PluginDeclaration](
				db.Equal("plugin_unique_identifier", prepared.UniqueIdentifier.String()),
			)
			if lookupErr != nil {
				return errors.Join(err, lookupErr)
			}
			stored = existing
		} else {
			prepared.createdDeclarationID = record.ID
			return nil
		}
	}

	if stored.Declaration.Verified == declaration.Verified {
		return nil
	}
	if !declaration.Verified {
		return errVerifiedPackageReplacement
	}
	stored.Declaration.Verified = true
	return db.Update(&stored)
}

func (p *PluginManager) SavePackage(
	plugin_unique_identifier plugin_entities.PluginUniqueIdentifier,
	pkg []byte,
	thirdPartySignatureVerificationConfig *decoder.ThirdPartySignatureVerificationConfig,
) (*plugin_entities.PluginDeclaration, error) {
	prepared, err := p.PreparePackage(pkg, thirdPartySignatureVerificationConfig)
	if err != nil {
		return nil, err
	}

	if prepared.UniqueIdentifier != plugin_unique_identifier {
		return nil, fmt.Errorf("plugin unique identifier mismatch")
	}

	return p.PersistPackage(prepared)
}

// HasPendingWrites reports leftovers known from the existing persistence path.
func (prepared *PreparedPackage) HasPendingWrites() bool {
	return prepared.packageSaved || prepared.assetCleanupFailed
}

// RollbackPackage returns true only when restoration actually ran to completion.
func (p *PluginManager) RollbackPackage(prepared *PreparedPackage) bool {
	if prepared.createdDeclarationID == "" || !prepared.packageSaved {
		return false
	}
	if prepared.packageExisted && prepared.Declaration.Verified {
		return false
	}
	if err := p.rollbackPreparedPackage(prepared); err != nil {
		log.Warn("failed to roll back plugin package", "plugin", prepared.UniqueIdentifier.String(), "error_class", "rollback")
		return false
	}
	return !prepared.HasPendingWrites()
}

func (p *PluginManager) rollbackPreparedPackage(prepared *PreparedPackage) error {
	lock, release, err := lockPackageWrite(prepared.UniqueIdentifier)
	if err != nil {
		return err
	}
	defer release()

	identifier := prepared.UniqueIdentifier.String()
	current, err := p.packageBucket.Get(identifier)
	if err != nil {
		return err
	}
	if !bytes.Equal(current, prepared.Package) {
		return nil
	}

	stored, err := db.GetOne[models.PluginDeclaration](db.Equal("plugin_unique_identifier", identifier))
	if errors.Is(err, db.ErrDatabaseNotFound) {
		return nil
	}
	if err != nil {
		return err
	}
	if stored.ID != prepared.createdDeclarationID || stored.Declaration.Verified != prepared.Declaration.Verified {
		return nil
	}

	if err := helper.InvalidatePluginPackageDeclarationCache(prepared.UniqueIdentifier); err != nil {
		return err
	}
	if err := lock.Renew(helper.PLUGIN_PACKAGE_LOCK_TTL); err != nil {
		return err
	}
	if err := db.Delete(&stored); err != nil {
		return err
	}
	if err := lock.Renew(helper.PLUGIN_PACKAGE_LOCK_TTL); err != nil {
		return err
	}
	if err := p.restorePreviousPackage(prepared); err != nil {
		return err
	}
	if !prepared.packageExisted {
		p.deletePreparedAssets(prepared)
	}
	return nil
}

func (p *PluginManager) restorePreviousPackage(prepared *PreparedPackage) error {
	identifier := prepared.UniqueIdentifier.String()
	var err error
	if prepared.packageExisted {
		err = p.packageBucket.Save(identifier, prepared.previousPackage)
	} else {
		err = p.packageBucket.Delete(identifier)
	}
	if err != nil {
		return fmt.Errorf("failed to restore stored plugin package: %w", err)
	}
	prepared.packageSaved = false
	return nil
}

func (p *PluginManager) deletePreparedAssets(prepared *PreparedPackage) {
	for _, assetID := range prepared.AssetIDs {
		if err := p.mediaBucket.Delete(assetID); err != nil {
			prepared.assetCleanupFailed = true
		}
	}
}

func (p *PluginManager) GetPackage(
	plugin_unique_identifier plugin_entities.PluginUniqueIdentifier,
) ([]byte, error) {
	file, err := p.packageBucket.Get(plugin_unique_identifier.String())
	if err != nil {
		if os.IsNotExist(err) {
			return nil, errors.New("plugin package not found, please upload it firstly")
		}
		return nil, err
	}

	return file, nil
}

func (p *PluginManager) GetDeclaration(
	plugin_unique_identifier plugin_entities.PluginUniqueIdentifier,
	tenant_id string,
	runtime_type plugin_entities.PluginRuntimeType,
) (
	*plugin_entities.PluginDeclaration, error,
) {
	return helper.CombinedGetPluginDeclaration(
		plugin_unique_identifier, runtime_type,
	)
}
