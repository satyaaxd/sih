import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { network } from "hardhat";

describe("RoleAccessControl", async function () {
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
        2, // Admin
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
        0, // Employee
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
        1, // Manager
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
        3, // Auditor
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

    return {
      registry,
      accessControl,
      admin,
      employee,
      manager,
      auditor,
    };
  }

  it("should allow an employee to view assets", async function () {
    const {
      accessControl,
      employee,
    } = await deployContracts();

    const result =
      await accessControl.read.canViewAssets([
        employee.account.address,
      ]);

    assert.equal(result, true);
  });

  it("should prevent an employee from managing assets", async function () {
    const {
      accessControl,
      employee,
    } = await deployContracts();

    const result =
      await accessControl.read.canManageAssets([
        employee.account.address,
      ]);

    assert.equal(result, false);
  });

  it("should allow a manager to manage assets", async function () {
    const {
      accessControl,
      manager,
    } = await deployContracts();

    const result =
      await accessControl.read.canManageAssets([
        manager.account.address,
      ]);

    assert.equal(result, true);
  });

  it("should allow a manager to approve assets", async function () {
    const {
      accessControl,
      manager,
    } = await deployContracts();

    const result =
      await accessControl.read.canApproveAssets([
        manager.account.address,
      ]);

    assert.equal(result, true);
  });

  it("should allow an auditor to audit the system", async function () {
    const {
      accessControl,
      auditor,
    } = await deployContracts();

    const result =
      await accessControl.read.canAudit([
        auditor.account.address,
      ]);

    assert.equal(result, true);
  });

  it("should prevent an auditor from managing assets", async function () {
    const {
      accessControl,
      auditor,
    } = await deployContracts();

    const result =
      await accessControl.read.canManageAssets([
        auditor.account.address,
      ]);

    assert.equal(result, false);
  });

  it("should give the admin full permissions", async function () {
    const {
      registry,
      accessControl,
      admin,
    } = await deployContracts();

    // Read the admin identity directly from IdentityRegistry
    const identity = await registry.read.getIdentity([
      admin.account.address,
    ]);

    console.log("\nADMIN IDENTITY:");
    console.log(identity);

    const viewIdentity =
      await accessControl.read.canViewIdentity([
        admin.account.address,
      ]);

    const manageIdentity =
      await accessControl.read.canManageIdentity([
        admin.account.address,
      ]);

    const issueClearance =
      await accessControl.read.canIssueClearance([
        admin.account.address,
      ]);

    const manageClearance =
      await accessControl.read.canManageClearance([
        admin.account.address,
      ]);

    const viewAssets =
      await accessControl.read.canViewAssets([
        admin.account.address,
      ]);

    const manageAssets =
      await accessControl.read.canManageAssets([
        admin.account.address,
      ]);

    const approveAssets =
      await accessControl.read.canApproveAssets([
        admin.account.address,
      ]);

    const audit =
      await accessControl.read.canAudit([
        admin.account.address,
      ]);

    console.log("\nADMIN PERMISSIONS:");
    console.log({
      viewIdentity,
      manageIdentity,
      issueClearance,
      manageClearance,
      viewAssets,
      manageAssets,
      approveAssets,
      audit,
    });

    assert.equal(viewIdentity, true);
    assert.equal(manageIdentity, true);
    assert.equal(issueClearance, true);
    assert.equal(manageClearance, true);
    assert.equal(viewAssets, true);
    assert.equal(manageAssets, true);
    assert.equal(approveAssets, true);
    assert.equal(audit, true);
  });

  it("should deny all permissions to a deactivated employee", async function () {
    const {
      registry,
      accessControl,
      admin,
      employee,
    } = await deployContracts();

    // Deactivate employee
    await registry.write.deactivateIdentity(
      [
        employee.account.address,
      ],
      {
        account: admin.account,
      }
    );

    const viewIdentity =
      await accessControl.read.canViewIdentity([
        employee.account.address,
      ]);

    const viewAssets =
      await accessControl.read.canViewAssets([
        employee.account.address,
      ]);

    const manageAssets =
      await accessControl.read.canManageAssets([
        employee.account.address,
      ]);

    assert.equal(viewIdentity, false);
    assert.equal(viewAssets, false);
    assert.equal(manageAssets, false);
  });
});