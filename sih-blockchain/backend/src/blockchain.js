import "dotenv/config";

import {
  createPublicClient,
  createWalletClient,
  http,
  defineChain,
  getContract,
} from "viem";

import { privateKeyToAccount } from "viem/accounts";

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ==================================================
// BESU NETWORK
// ==================================================

const BESU_RPC_URL =
  process.env.BESU_RPC_URL || "http://127.0.0.1:8545";

const BESU_CHAIN_ID =
  Number(process.env.BESU_CHAIN_ID || 2026);

const besuChain = defineChain({
  id: BESU_CHAIN_ID,

  name: "SecureChain Besu",

  nativeCurrency: {
    name: "SecureChain ETH",
    symbol: "ETH",
    decimals: 18,
  },

  rpcUrls: {
    default: {
      http: [BESU_RPC_URL],
    },
  },
});

// ==================================================
// PUBLIC CLIENT
// ==================================================

const publicClient = createPublicClient({
  chain: besuChain,
  transport: http(BESU_RPC_URL),
});

// ==================================================
// ADMIN ACCOUNT
// ==================================================

const privateKey = process.env.BESU_PRIVATE_KEY;

if (!privateKey) {
  throw new Error(
    "BESU_PRIVATE_KEY is missing from .env"
  );
}

const normalizedPrivateKey =
  privateKey.startsWith("0x")
    ? privateKey
    : `0x${privateKey}`;

if (!/^0x[0-9a-fA-F]{64}$/.test(normalizedPrivateKey)) {
  throw new Error(
    "BESU_PRIVATE_KEY must contain exactly 32 bytes / 64 hexadecimal characters."
  );
}

const account =
  privateKeyToAccount(normalizedPrivateKey);

console.log("Backend signer:", account.address);

// ==================================================
// WALLET CLIENT
// ==================================================

const walletClient = createWalletClient({
  account,
  chain: besuChain,
  transport: http(BESU_RPC_URL),
});

// ==================================================
// PROJECT PATH
// ==================================================

const projectRoot = path.resolve(
  __dirname,
  "../.."
);

// ==================================================
// DEPLOYMENT
// ==================================================

const deploymentPath = path.join(
  projectRoot,
  "deployments",
  "besu.json"
);

if (!fs.existsSync(deploymentPath)) {
  throw new Error(
    `Deployment file not found: ${deploymentPath}`
  );
}

const deployment = JSON.parse(
  fs.readFileSync(deploymentPath, "utf8")
);

// ==================================================
// IDENTITY REGISTRY
// ==================================================

const identityRegistryAddress =
  deployment.contracts?.IdentityRegistry;

if (!identityRegistryAddress) {
  throw new Error(
    "IdentityRegistry address not found in deployments/besu.json"
  );
}

const identityRegistryArtifactPath = path.join(
  projectRoot,
  "artifacts",
  "contracts",
  "IdentityRegistry.sol",
  "IdentityRegistry.json"
);

if (!fs.existsSync(identityRegistryArtifactPath)) {
  throw new Error(
    `IdentityRegistry artifact not found: ${identityRegistryArtifactPath}`
  );
}

const identityRegistryArtifact =
  JSON.parse(
    fs.readFileSync(
      identityRegistryArtifactPath,
      "utf8"
    )
  );

const identityRegistry =
  getContract({
    address: identityRegistryAddress,
    abi: identityRegistryArtifact.abi,
    client: {
      public: publicClient,
      wallet: walletClient,
    },
  });

// ==================================================
// ROLE ACCESS CONTROL
// ==================================================

const roleAccessControlAddress =
  deployment.contracts?.RoleAccessControl;

if (!roleAccessControlAddress) {
  throw new Error(
    "RoleAccessControl address not found in deployments/besu.json"
  );
}

const roleAccessControlArtifactPath =
  path.join(
    projectRoot,
    "artifacts",
    "contracts",
    "RoleAccessControl.sol",
    "RoleAccessControl.json"
  );

if (!fs.existsSync(roleAccessControlArtifactPath)) {
  throw new Error(
    `RoleAccessControl artifact not found: ${roleAccessControlArtifactPath}`
  );
}

const roleAccessControlArtifact =
  JSON.parse(
    fs.readFileSync(
      roleAccessControlArtifactPath,
      "utf8"
    )
  );

const roleAccessControl =
  getContract({
    address: roleAccessControlAddress,
    abi: roleAccessControlArtifact.abi,
    client: {
      public: publicClient,
      wallet: walletClient,
    },
  });

// ==================================================
// ASSET NFT
// ==================================================

const assetNFTAddress =
  deployment.contracts?.AssetNFT;

if (!assetNFTAddress) {
  throw new Error(
    "AssetNFT address not found in deployments/besu.json"
  );
}

const assetNFTArtifactPath = path.join(
  projectRoot,
  "artifacts",
  "contracts",
  "AssetNFT.sol",
  "AssetNFT.json"
);

if (!fs.existsSync(assetNFTArtifactPath)) {
  throw new Error(
    `AssetNFT artifact not found: ${assetNFTArtifactPath}`
  );
}

const assetNFTArtifact =
  JSON.parse(
    fs.readFileSync(
      assetNFTArtifactPath,
      "utf8"
    )
  );

const assetNFT =
  getContract({
    address: assetNFTAddress,
    abi: assetNFTArtifact.abi,
    client: {
      public: publicClient,
      wallet: walletClient,
    },
  });

// ==================================================
// REGISTER IDENTITY
// ==================================================

async function registerIdentity(
  wallet,
  did,
  role
) {
  console.log(
    "Registering identity on Besu..."
  );

  console.log("Wallet:", wallet);
  console.log("DID:", did);
  console.log("Role:", role);

  const hash =
    await identityRegistry.write.registerIdentity([
      wallet,
      did,
      role,
    ]);

  console.log(
    "Identity transaction:",
    hash
  );

  const receipt =
    await publicClient.waitForTransactionReceipt({
      hash,
    });

  console.log(
    "Identity registration confirmed in block:",
    receipt.blockNumber.toString()
  );

  return {
    hash,
    blockNumber:
      receipt.blockNumber.toString(),
  };
}

// ==================================================
// READ IDENTITY
// ==================================================

async function getIdentity(wallet) {
  return await identityRegistry.read.getIdentity([
    wallet,
  ]);
}

// ==================================================
// DID → WALLET
// ==================================================

async function getWalletByDID(did) {
  return await identityRegistry.read.getWalletByDID([
    did,
  ]);
}

// ==================================================
// ACTIVE IDENTITY CHECK
// ==================================================

async function isIdentityActive(wallet) {
  return await identityRegistry.read.isActive([
    wallet,
  ]);
}

// ==================================================
// EXPORTS
// ==================================================

export {
  besuChain,
  publicClient,
  walletClient,
  account,

  identityRegistry,
  identityRegistryAddress,

  roleAccessControl,
  roleAccessControlAddress,

  assetNFT,
  assetNFTAddress,

  registerIdentity,
  getIdentity,
  getWalletByDID,
  isIdentityActive,
};
