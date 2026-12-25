import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { network } from "hardhat";

describe("IdentityRegistry", async function () {
  async function deployRegistry() {
    const { viem } = await network.connect();

    const [admin, employee, manager, auditor] =
      await viem.getWalletClients();

    const registry = await viem.deployContract("IdentityRegistry", [
      admin.account.address,
    ]);

    return {
      registry,
      admin,
      employee,
      manager,
      auditor,
    };
  }

  it("should register an employee identity", async function () {
    const {
      registry,
      admin,
      employee,
    } = await deployRegistry();

    const did = "did:securechain:employee001";

    await registry.write.registerIdentity(
      [
        employee.account.address,
        did,
        0,
      ],
      {
        account: admin.account,
      }
    );

    const identity = await registry.read.getIdentity([
      employee.account.address,
    ]);

    assert.equal(identity.did, did);

    assert.equal(
      identity.wallet.toLowerCase(),
      employee.account.address.toLowerCase()
    );

    assert.equal(identity.role, 0);

    assert.equal(identity.active, true);
  });

  it("should resolve a DID to its wallet", async function () {
    const {
      registry,
      admin,
      employee,
    } = await deployRegistry();

    const did = "did:securechain:employee002";

    await registry.write.registerIdentity(
      [
        employee.account.address,
        did,
        0,
      ],
      {
        account: admin.account,
      }
    );

    const wallet = await registry.read.getWalletByDID([
      did,
    ]);

    assert.equal(
      wallet.toLowerCase(),
      employee.account.address.toLowerCase()
    );
  });

  it("should allow an admin to update an employee role", async function () {
    const {
      registry,
      admin,
      employee,
    } = await deployRegistry();

    await registry.write.registerIdentity(
      [
        employee.account.address,
        "did:securechain:employee003",
        0,
      ],
      {
        account: admin.account,
      }
    );

    await registry.write.updateIdentity(
      [
        employee.account.address,
        1,
      ],
      {
        account: admin.account,
      }
    );

    const identity = await registry.read.getIdentity([
      employee.account.address,
    ]);

    assert.equal(identity.role, 1);
  });

  it("should deactivate an identity", async function () {
    const {
      registry,
      admin,
      employee,
    } = await deployRegistry();

    await registry.write.registerIdentity(
      [
        employee.account.address,
        "did:securechain:employee004",
        0,
      ],
      {
        account: admin.account,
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

    const active = await registry.read.isActive([
      employee.account.address,
    ]);

    assert.equal(active, false);
  });

  it("should prevent duplicate DIDs", async function () {
    const {
      registry,
      admin,
      employee,
      manager,
    } = await deployRegistry();

    const did = "did:securechain:duplicate";

    await registry.write.registerIdentity(
      [
        employee.account.address,
        did,
        0,
      ],
      {
        account: admin.account,
      }
    );

    await assert.rejects(
      registry.write.registerIdentity(
        [
          manager.account.address,
          did,
          0,
        ],
        {
          account: admin.account,
        }
      )
    );
  });
});