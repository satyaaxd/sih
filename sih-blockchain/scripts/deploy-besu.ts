import fs from "node:fs/promises";
import path from "node:path";
import { network } from "hardhat";

const DEPLOYMENTS_DIR = path.join(process.cwd(), "deployments");
const DEPLOYMENTS_FILE = path.join(
  DEPLOYMENTS_DIR,
  "besu.json",
);

async function main() {
  // Connect to the configured Besu network
  const connection = await network.connect();
  const { viem } = connection;

  // We have only ONE private key configured:
  // BESU_PRIVATE_KEY
  //
  // Therefore, only the admin needs to be a wallet client.
  const [admin] = await viem.getWalletClients();

  if (!admin?.account) {
    throw new Error(
      "No admin wallet found. Check BESU_PRIVATE_KEY.",
    );
  }

  const publicClient = await viem.getPublicClient();

  // --------------------------------------------------
  // Verify network
  // --------------------------------------------------

  const chainId = await publicClient.getChainId();

  if (chainId !== 2026) {
    throw new Error(
      `Expected chain ID 2026, got ${chainId.toString()}`,
    );
  }

  console.log("Deploying to Besu QBFT network");
  console.log(
    "Deployer:",
    admin.account.address,
  );
  console.log(
    "Chain ID:",
    chainId.toString(),
  );

  // --------------------------------------------------
  // Deploy IdentityRegistry
  // --------------------------------------------------

  const identityRegistry =
    await viem.deployContract(
      "IdentityRegistry",
      [admin.account.address],
    );

  console.log(
    "IdentityRegistry:",
    identityRegistry.address,
  );

  // --------------------------------------------------
  // Deploy RoleAccessControl
  // --------------------------------------------------

  const roleAccessControl =
    await viem.deployContract(
      "RoleAccessControl",
      [identityRegistry.address],
    );

  console.log(
    "RoleAccessControl:",
    roleAccessControl.address,
  );

  // --------------------------------------------------
  // Deploy SecurityClearance
  // --------------------------------------------------

  const securityClearance =
    await viem.deployContract(
      "SecurityClearance",
      [
        admin.account.address,
        identityRegistry.address,
      ],
    );

  console.log(
    "SecurityClearance:",
    securityClearance.address,
  );

  // --------------------------------------------------
  // Deploy AssetNFT
  // --------------------------------------------------

  const assetNft =
    await viem.deployContract(
      "AssetNFT",
      [
        identityRegistry.address,
        roleAccessControl.address,
      ],
    );

  console.log(
    "AssetNFT:",
    assetNft.address,
  );

  // --------------------------------------------------
  // Role addresses
  // --------------------------------------------------
  //
  // These are addresses stored in IdentityRegistry.
  //
  // IMPORTANT:
  // They are completely lowercase so Viem accepts
  // them without checksum validation problems.
  //
  // Later, replace these with the actual MetaMask
  // wallet addresses of your users.
  // --------------------------------------------------

  const adminAddress =
    admin.account.address;

  const employeeAddress =
    "0x70997970c51812dc3a010c7d01b50e0d17dc79c8";

  const managerAddress =
    "0x3c44cdddb6a900fa2b585dd299e03d12fa4293bc";

  const auditorAddress =
    "0x90f79bf6eb2c4f870365e785982e1f101e93b906";

  // --------------------------------------------------
  // Identity definitions
  // --------------------------------------------------

  const identities = [
    {
      label: "admin",
      wallet: adminAddress,
      did: "did:securechain:admin",
      role: 2,
    },
    {
      label: "employee",
      wallet: employeeAddress,
      did: "did:securechain:employee",
      role: 0,
    },
    {
      label: "manager",
      wallet: managerAddress,
      did: "did:securechain:manager",
      role: 1,
    },
    {
      label: "auditor",
      wallet: auditorAddress,
      did: "did:securechain:auditor",
      role: 3,
    },
  ] as const;

  // --------------------------------------------------
  // Register identities
  // --------------------------------------------------

  for (const identity of identities) {
    console.log(
      `Registering ${identity.label}: ${identity.wallet}`,
    );

    const txHash =
      await identityRegistry.write.registerIdentity(
        [
          identity.wallet,
          identity.did,
          identity.role,
        ],
        {
          account: admin.account,
        },
      );

    // Wait until the transaction is included
    await publicClient.waitForTransactionReceipt({
      hash: txHash,
    });

    console.log(
      `Registered ${identity.label}`,
    );
  }

  // --------------------------------------------------
  // Verify registrations
  // --------------------------------------------------

  console.log("\nVerifying identities...");

  for (const identity of identities) {
    const result =
      await identityRegistry.read.getIdentity([
        identity.wallet,
      ]);

    console.log(
      `${identity.label}:`,
      {
        wallet: result.wallet,
        did: result.did,
        role: Number(result.role),
        active: result.active,
      },
    );
  }

  // --------------------------------------------------
  // Save deployment information
  // --------------------------------------------------

  const deployment = {
    network: "besu",
    chainId: Number(chainId),

    rpcUrl: "http://127.0.0.1:8545",

    deployedAt:
      new Date().toISOString(),

    deployer:
      admin.account.address,

    contracts: {
      IdentityRegistry:
        identityRegistry.address,

      RoleAccessControl:
        roleAccessControl.address,

      SecurityClearance:
        securityClearance.address,

      AssetNFT:
        assetNft.address,
    },

    accounts: {
      admin: adminAddress,
      employee: employeeAddress,
      manager: managerAddress,
      auditor: auditorAddress,
    },
  };

  await fs.mkdir(
    DEPLOYMENTS_DIR,
    {
      recursive: true,
    },
  );

  await fs.writeFile(
    DEPLOYMENTS_FILE,
    `${JSON.stringify(
      deployment,
      null,
      2,
    )}\n`,
  );

  console.log(
    `\nDeployment saved to ${DEPLOYMENTS_FILE}`,
  );
}

await main();