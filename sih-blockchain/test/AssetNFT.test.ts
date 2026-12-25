import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { network } from "hardhat";

describe("AssetNFT", async function () {
  async function deployContracts() {
    const { viem } = await network.connect();

    const [admin, employee, manager, auditor] =
      await viem.getWalletClients();

    // Deploy IdentityRegistry
    const registry = await viem.deployContract(
      "IdentityRegistry",
      [admin.account.address]
    );

    // Register Admin
    await registry.write.registerIdentity(
      [
        admin.account.address,
        "did:securechain:admin",
        2,
      ],
      {
        account: admin.account,
      }
    );

    // Register Employee
    await registry.write.registerIdentity(
      [
        employee.account.address,
        "did:securechain:employee",
        0,
      ],
      {
        account: admin.account,
      }
    );

    // Register Manager
    await registry.write.registerIdentity(
      [
        manager.account.address,
        "did:securechain:manager",
        1,
      ],
      {
        account: admin.account,
      }
    );

    // Register Auditor
    await registry.write.registerIdentity(
      [
        auditor.account.address,
        "did:securechain:auditor",
        3,
      ],
      {
        account: admin.account,
      }
    );

    // Deploy RoleAccessControl
    const accessControl = await viem.deployContract(
      "RoleAccessControl",
      [registry.address]
    );

    // Deploy AssetNFT
    const assetNFT = await viem.deployContract(
      "AssetNFT",
      [
        registry.address,
        accessControl.address,
      ]
    );

    return {
      registry,
      accessControl,
      assetNFT,
      admin,
      employee,
      manager,
      auditor,
    };
  }

  it("should allow an admin to create an asset", async function () {
    const {
      assetNFT,
      admin,
    } = await deployContracts();

    await assetNFT.write.createAsset(
      [
        "ASSET-001",
        "Secure Laptop",
        "ipfs://asset-001",
      ],
      {
        account: admin.account,
      }
    );

    const asset = await assetNFT.read.getAsset([1n]);

    assert.equal(asset.assetId, "ASSET-001");
    assert.equal(asset.assetType, "Secure Laptop");
    assert.equal(asset.metadataURI, "ipfs://asset-001");
    assert.equal(asset.status, 0);
  });

  it("should allow a manager to create an asset", async function () {
    const {
      assetNFT,
      manager,
    } = await deployContracts();

    await assetNFT.write.createAsset(
      [
        "ASSET-002",
        "Secure Device",
        "ipfs://asset-002",
      ],
      {
        account: manager.account,
      }
    );

    const owner =
      await assetNFT.read.ownerOf([1n]);

    assert.equal(
      owner.toLowerCase(),
      manager.account.address.toLowerCase()
    );
  });

  it("should prevent an employee from creating an asset", async function () {
    const {
      assetNFT,
      employee,
    } = await deployContracts();

    await assert.rejects(
      assetNFT.write.createAsset(
        [
          "ASSET-003",
          "Laptop",
          "ipfs://asset-003",
        ],
        {
          account: employee.account,
        }
      )
    );
  });

  it("should prevent an auditor from creating an asset", async function () {
    const {
      assetNFT,
      auditor,
    } = await deployContracts();

    await assert.rejects(
      assetNFT.write.createAsset(
        [
          "ASSET-004",
          "Audit Device",
          "ipfs://asset-004",
        ],
        {
          account: auditor.account,
        }
      )
    );
  });

  it("should allow a manager to assign an asset to an employee", async function () {
    const {
      assetNFT,
      manager,
      employee,
    } = await deployContracts();

    await assetNFT.write.createAsset(
      [
        "ASSET-005",
        "Secure Laptop",
        "ipfs://asset-005",
      ],
      {
        account: manager.account,
      }
    );

    await assetNFT.write.assignAsset(
      [
        1n,
        employee.account.address,
      ],
      {
        account: manager.account,
      }
    );

    const owner =
      await assetNFT.read.ownerOf([1n]);

    assert.equal(
      owner.toLowerCase(),
      employee.account.address.toLowerCase()
    );
  });

  it("should allow an employee to view their asset", async function () {
    const {
      assetNFT,
      manager,
      employee,
    } = await deployContracts();

    await assetNFT.write.createAsset(
      [
        "ASSET-006",
        "Secure Laptop",
        "ipfs://asset-006",
      ],
      {
        account: manager.account,
      }
    );

    await assetNFT.write.assignAsset(
      [
        1n,
        employee.account.address,
      ],
      {
        account: manager.account,
      }
    );

    const assets =
      await assetNFT.read.getOwnedAssets([
        employee.account.address,
      ]);

    assert.equal(assets.length, 1);
    assert.equal(assets[0], 1n);
  });

  it("should reject assigning an asset to an inactive employee", async function () {
    const {
      assetNFT,
      registry,
      admin,
      manager,
      employee,
    } = await deployContracts();

    await assetNFT.write.createAsset(
      [
        "ASSET-007",
        "Secure Laptop",
        "ipfs://asset-007",
      ],
      {
        account: manager.account,
      }
    );

    await registry.write.deactivateIdentity(
      [
        employee.account.address,
      ],
      {
        account: admin.account,
      }
    );

    await assert.rejects(
      assetNFT.write.assignAsset(
        [
          1n,
          employee.account.address,
        ],
        {
          account: manager.account,
        }
      )
    );
  });

  it("should prevent duplicate asset IDs", async function () {
    const {
      assetNFT,
      admin,
    } = await deployContracts();

    await assetNFT.write.createAsset(
      [
        "ASSET-008",
        "Secure Laptop",
        "ipfs://asset-008",
      ],
      {
        account: admin.account,
      }
    );

    await assert.rejects(
      assetNFT.write.createAsset(
        [
          "ASSET-008",
          "Another Laptop",
          "ipfs://asset-008-2",
        ],
        {
          account: admin.account,
        }
      )
    );
  });

  it("should allow a manager to suspend an asset", async function () {
    const {
      assetNFT,
      manager,
    } = await deployContracts();

    await assetNFT.write.createAsset(
      [
        "ASSET-009",
        "Secure Laptop",
        "ipfs://asset-009",
      ],
      {
        account: manager.account,
      }
    );

    await assetNFT.write.updateAssetStatus(
      [
        1n,
        1, // Suspended
      ],
      {
        account: manager.account,
      }
    );

    const asset =
      await assetNFT.read.getAsset([1n]);

    assert.equal(asset.status, 1);
  });
});