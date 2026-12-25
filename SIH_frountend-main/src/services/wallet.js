import {
  createPublicClient,
  createWalletClient,
  custom,
  defineChain,
} from "viem";

/* =========================================================
   SECURECHAIN BESU CONFIGURATION
   ========================================================= */

export const BESU_CHAIN_ID = 2026;

export const BESU_RPC_URL = "http://127.0.0.1:8545";

export const besuChain = defineChain({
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

/* =========================================================
   DEPLOYED CONTRACTS
   ========================================================= */

export const CONTRACTS = {
  IdentityRegistry: import.meta.env.VITE_IDENTITY_REGISTRY_ADDRESS,
  RoleAccessControl: import.meta.env.VITE_ROLE_ACCESS_CONTROL_ADDRESS,
  SecurityClearance: import.meta.env.VITE_SECURITY_CLEARANCE_ADDRESS,
  AssetNFT: import.meta.env.VITE_ASSET_NFT_ADDRESS,
};

/* =========================================================
   ROLE NAMES
   IMPORTANT:
   Solidity enum:
       Employee = 0
       Manager  = 1
       Admin    = 2
       Auditor  = 3
   ========================================================= */

export const ROLE_NAMES = {
  0: "EMPLOYEE",
  1: "MANAGER",
  2: "ADMIN",
  3: "AUDITOR",
};

/* =========================================================
   IDENTITY REGISTRY ABI
   ========================================================= */

export const IDENTITY_REGISTRY_ABI = [
  {
    type: "function",
    name: "getIdentity",
    stateMutability: "view",
    inputs: [
      {
        name: "wallet",
        type: "address",
      },
    ],
outputs: [
  {
    name: "",
    type: "tuple",
    components: [
      {
        name: "did",
        type: "string",
      },
      {
        name: "wallet",
        type: "address",
      },
      {
        name: "role",
        type: "uint8",
      },
      {
        name: "active",
        type: "bool",
      },
      {
        name: "registeredAt",
        type: "uint256",
      },
    ],
  },
],
},
  {
    type: "function",
    name: "isActive",
    stateMutability: "view",
    inputs: [
      {
        name: "wallet",
        type: "address",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bool",
      },
    ],
  },
  {
    type: "function",
    name: "getWalletByDID",
    stateMutability: "view",
    inputs: [
      {
        name: "did",
        type: "string",
      },
    ],
    outputs: [
      {
        name: "",
        type: "address",
      },
    ],
  },
];

/* =========================================================
   METAMASK HELPERS
   ========================================================= */

export const hasMetaMask = () => {
  return (
    typeof window !== "undefined" &&
    typeof window.ethereum !== "undefined"
  );
};
/* =========================================================
   SHORTEN WALLET ADDRESS
   ========================================================= */

export const shortenAddress = (address) => {
  if (!address) {
    return "";
  }

  if (address.length <= 12) {
    return address;
  }

  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};
/* =========================================================
   METAMASK PUBLIC CLIENT
   ========================================================= */

export const getMetaMaskPublicClient = () => {
  if (!hasMetaMask()) {
    throw new Error(
      "MetaMask is not installed. Please install MetaMask."
    );
  }

  return createPublicClient({
    chain: besuChain,
    transport: custom(window.ethereum),
  });
};

/* =========================================================
   METAMASK WALLET CLIENT
   ========================================================= */

export const getMetaMaskWalletClient = () => {
  if (!hasMetaMask()) {
    throw new Error(
      "MetaMask is not installed. Please install MetaMask."
    );
  }

  return createWalletClient({
    chain: besuChain,
    transport: custom(window.ethereum),
  });
};

/* =========================================================
   SWITCH METAMASK TO BESU
   ========================================================= */

export const switchToBesuNetwork = async () => {
  if (!hasMetaMask()) {
    throw new Error(
      "MetaMask is not installed. Please install MetaMask."
    );
  }

  const chainIdHex = `0x${BESU_CHAIN_ID.toString(16)}`;

  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [
        {
          chainId: chainIdHex,
        },
      ],
    });
  } catch (error) {
    /*
     * 4902 = network not added to MetaMask
     */
    if (error?.code === 4902) {
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: chainIdHex,
            chainName: "SecureChain Besu",
            nativeCurrency: {
              name: "SecureChain ETH",
              symbol: "ETH",
              decimals: 18,
            },
            rpcUrls: [BESU_RPC_URL],
          },
        ],
      });
    } else {
      throw error;
    }
  }
};

/* =========================================================
   GET ON-CHAIN IDENTITY
   ========================================================= */

export const getOnChainIdentity = async (address) => {
  if (!address) {
    throw new Error("Wallet address is required.");
  }

  const publicClient = getMetaMaskPublicClient();

  const identity = await publicClient.readContract({
    address: CONTRACTS.IdentityRegistry,
    abi: IDENTITY_REGISTRY_ABI,
    functionName: "getIdentity",
    args: [address],
  });

  /*
   * IMPORTANT:
   * identity[4] is uint256 -> Viem returns BigInt.
   *
   * DO NOT use:
   *
   * Number(identity[4])
   *
   * because registeredAt can be larger than
   * JavaScript's safe integer range.
   */

const roleId = Number(identity.role);

return {
  did: identity.did,
  wallet: identity.wallet,
  roleId,
  role: ROLE_NAMES[roleId] || "UNKNOWN",
  active: identity.active,
  registeredAt: identity.registeredAt,
};
};

/* =========================================================
   ALIAS
   Some existing components may use getIdentity().
   ========================================================= */

export const getIdentity = async (address) => {
  return await getOnChainIdentity(address);
};

/* =========================================================
   CONNECT REAL METAMASK WALLET
   ========================================================= */

export const connectMetaMaskWallet = async () => {
  if (!hasMetaMask()) {
    throw new Error(
      "MetaMask is not installed. Please install MetaMask to continue."
    );
  }

  try {
    /* -----------------------------------------------
       Switch to SecureChain Besu
       ----------------------------------------------- */

    await switchToBesuNetwork();

    /* -----------------------------------------------
       Request account
       ----------------------------------------------- */

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    if (!accounts || accounts.length === 0) {
      throw new Error("No accounts found in MetaMask.");
    }

    const address = accounts[0];

    /* -----------------------------------------------
       Wallet client
       ----------------------------------------------- */

    const walletClient = getMetaMaskWalletClient();

    const chainId = await walletClient.getChainId();

    if (chainId !== BESU_CHAIN_ID) {
      throw new Error(
        `Wrong network. Expected SecureChain Besu (2026), got ${chainId}.`
      );
    }

    /* -----------------------------------------------
       Read blockchain identity
       ----------------------------------------------- */

    const identity =
      await getOnChainIdentity(address);

    /* -----------------------------------------------
       Identity validation
       ----------------------------------------------- */

    if (!identity.active) {
      throw new Error(
        "This wallet does not have an active SecureChain identity."
      );
    }

    if (!identity.did) {
      throw new Error(
        "No DID is registered for this wallet on the SecureChain blockchain."
      );
    }

    return {
      address,
      isDemo: false,
      chainId,
      identity,
    };
  } catch (err) {
    console.error(
      "MetaMask connection failed:",
      err
    );

    if (err?.code === 4001) {
      throw new Error(
        "MetaMask connection was rejected."
      );
    }

    throw new Error(
      err?.message ||
        "Failed to connect to SecureChain."
    );
  }
};

/* =========================================================
   DEMO WALLETS
   ========================================================= */

export const DEMO_WALLETS = {
  ADMIN:
    "0x18e5512649991f19738a6ee8147d8804d3857610",

  MANAGER:
    "0x3c44cdddb6a900fa2b585dd299e03d12fa4293bc",

  EMPLOYEE:
    "0x70997970c51812dc3a010c7d01b50e0d17dc79c8",

  AUDITOR:
    "0x90f79bf6eb2c4f870365e785982e1f101e93b906",
};

/* =========================================================
   DEMO CONNECTION
   ========================================================= */

export const connectDemoWallet = async (
  role = "EMPLOYEE"
) => {
  await new Promise((resolve) =>
    setTimeout(resolve, 500)
  );

  const normalizedRole =
    String(role).toUpperCase();

  return {
    address:
      DEMO_WALLETS[normalizedRole] ||
      DEMO_WALLETS.EMPLOYEE,

    isDemo: true,

    role:
      normalizedRole in DEMO_WALLETS
        ? normalizedRole
        : "EMPLOYEE",
  };
};

/* =========================================================
   AUTHENTICATION SIGNATURE
   ========================================================= */

export const signAuthMessage = async (
  address,
  role,
  isDemo = false
) => {
  if (!address) {
    throw new Error(
      "Wallet address is required."
    );
  }

  const nonce = Math.floor(
    100000 + Math.random() * 900000
  );

  const timestamp =
    new Date().toISOString();

  const message =
    `SecureChain Authentication Challenge\n` +
    `Role: ${role}\n` +
    `Wallet: ${address}\n` +
    `Nonce: ${nonce}\n` +
    `Timestamp: ${timestamp}\n\n` +
    `By signing, you authenticate access to SecureChain.`;

  /* -----------------------------------------------
     Real MetaMask signature
     ----------------------------------------------- */

  if (!isDemo && hasMetaMask()) {
    try {
      const signature =
        await window.ethereum.request({
          method: "personal_sign",
          params: [
            message,
            address,
          ],
        });

      return {
        signature,
        message,
        nonce,
      };
    } catch (err) {
      if (err?.code === 4001) {
        throw new Error(
          "Signature request was rejected."
        );
      }

      throw new Error(
        err?.message ||
          "Signature request was rejected."
      );
    }
  }

  /* -----------------------------------------------
     Demo signature
     ----------------------------------------------- */

  await new Promise((resolve) =>
    setTimeout(resolve, 500)
  );

  return {
    signature:
      `0x${"0".repeat(130)}`,
    message,
    nonce,
  };
};

/* =========================================================
   EXPORT DEFAULT
   ========================================================= */

export default {
  BESU_CHAIN_ID,
  BESU_RPC_URL,
  besuChain,
  CONTRACTS,
  ROLE_NAMES,
  IDENTITY_REGISTRY_ABI,
  hasMetaMask,
  getMetaMaskPublicClient,
  getMetaMaskWalletClient,
  switchToBesuNetwork,
  getOnChainIdentity,
  getIdentity,
  connectMetaMaskWallet,
  DEMO_WALLETS,
  connectDemoWallet,
  signAuthMessage,
};
