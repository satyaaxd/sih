import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { network } from "hardhat";

describe("SecurityClearance", async function () {
  async function deployContracts() {
    const { viem } = await network.connect();

    const [admin, employee, manager, auditor] = await viem.getWalletClients();

    const registry = await viem.deployContract("IdentityRegistry", [
      admin.account.address,
    ]);

    const clearance = await viem.deployContract("SecurityClearance", [
      admin.account.address,
      registry.address,
    ]);

    return {
      registry,
      clearance,
      admin,
      employee,
      manager,
      auditor,
    };
  }

  async function registerEmployee(registry: any, admin: any, employee: any) {
    await registry.write.registerIdentity(
      [employee.account.address, "did:securechain:employee001", 0],
      {
        account: admin.account,
      },
    );
  }

  it("should issue a SECRET clearance to an active employee", async function () {
    const { registry, clearance, admin, employee } = await deployContracts();

    await registerEmployee(registry, admin, employee);

    await clearance.write.issueClearance(
      [
        employee.account.address,
        2, // SECRET
      ],
      {
        account: admin.account,
      },
    );

    const result = await clearance.read.getClearance([
  employee.account.address,
]);

    assert.equal(result[0], 1n);
    assert.equal(result[1], 2);
    assert.equal(result[3], true);
  });

  it("should reject clearance for an unregistered employee", async function () {
    const { clearance, admin, employee } = await deployContracts();

    await assert.rejects(
      clearance.write.issueClearance([employee.account.address, 2], {
        account: admin.account,
      }),
    );
  });

  it("should prevent a second clearance for the same employee", async function () {
    const { registry, clearance, admin, employee } = await deployContracts();

    await registerEmployee(registry, admin, employee);

    await clearance.write.issueClearance([employee.account.address, 2], {
      account: admin.account,
    });

    await assert.rejects(
      clearance.write.issueClearance([employee.account.address, 3], {
        account: admin.account,
      }),
    );
  });

  it("should allow the admin to change the clearance level", async function () {
    const { registry, clearance, admin, employee } = await deployContracts();

    await registerEmployee(registry, admin, employee);

    await clearance.write.issueClearance(
      [
        employee.account.address,
        2, // SECRET
      ],
      {
        account: admin.account,
      },
    );

    await clearance.write.updateClearanceLevel(
      [
        employee.account.address,
        3, // TOP_SECRET
      ],
      {
        account: admin.account,
      },
    );

    const level = await clearance.read.clearanceLevel([
      employee.account.address,
    ]);

    assert.equal(level, 3);
  });

  it("should revoke a clearance", async function () {
    const { registry, clearance, admin, employee } = await deployContracts();

    await registerEmployee(registry, admin, employee);

    await clearance.write.issueClearance([employee.account.address, 2], {
      account: admin.account,
    });

    await clearance.write.revokeClearance([employee.account.address], {
      account: admin.account,
    });

    const active = await clearance.read.hasActiveClearance([
      employee.account.address,
    ]);

    assert.equal(active, false);
  });

  it("should reject transferring a security clearance", async function () {
    const { registry, clearance, admin, employee, manager } =
      await deployContracts();

    await registerEmployee(registry, admin, employee);

    await clearance.write.issueClearance([employee.account.address, 2], {
      account: admin.account,
    });

    await assert.rejects(
      clearance.write.transferFrom(
        [employee.account.address, manager.account.address, 1n],
        {
          account: employee.account,
        },
      ),
    );
  });
});
