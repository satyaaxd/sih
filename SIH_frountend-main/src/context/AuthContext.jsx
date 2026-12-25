import React, {
  createContext,
  useContext,
  useState,
} from "react";

import {
  connectMetaMaskWallet,
  connectDemoWallet,
  signAuthMessage,
  shortenAddress,
  DEMO_WALLETS,
} from "../services/wallet";

const AuthContext = createContext(null);

const normalizeRole = (role) => {
  if (!role) return "EMPLOYEE";
  return String(role).toUpperCase();
};

export const AuthProvider = ({ children }) => {
  // --------------------------------------------------
  // SESSION STATE
  // --------------------------------------------------

  const [selectedRole, setSelectedRole] = useState(() => {
    return localStorage.getItem("sc_selected_role") || "EMPLOYEE";
  });

  const [walletAddress, setWalletAddress] = useState(() => {
    return localStorage.getItem("sc_wallet_address") || "";
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("sc_is_authenticated") === "true";
  });

  const [isDemo, setIsDemo] = useState(() => {
    return localStorage.getItem("sc_is_demo") !== "false";
  });

  const [currentUser, setCurrentUser] = useState(null);

  const [did, setDid] = useState(() => {
    return localStorage.getItem("sc_did") || "";
  });

  const [onChainRole, setOnChainRole] = useState(() => {
    return localStorage.getItem("sc_on_chain_role") || "";
  });

  const [identityActive, setIdentityActive] = useState(() => {
    return localStorage.getItem("sc_identity_active") === "true";
  });

  // --------------------------------------------------
  // ROLE SELECTION
  // --------------------------------------------------

  const selectRole = (role) => {
    const upper = normalizeRole(role);

    setSelectedRole(upper);

    localStorage.setItem(
      "sc_selected_role",
      upper
    );
  };

  // --------------------------------------------------
  // WALLET LOGIN
  // --------------------------------------------------

  const loginWithWallet = async (useDemo = false) => {
    try {
      let walletResult;

      // ==================================================
      // DEMO MODE
      // ==================================================

      if (useDemo) {
        walletResult = await connectDemoWallet(
          selectedRole
        );

        const demoRole =
          normalizeRole(selectedRole);

        const {
          signature,
          message,
          nonce,
        } = await signAuthMessage(
          walletResult.address,
          demoRole,
          true
        );

        setWalletAddress(walletResult.address);
        setIsAuthenticated(true);
        setIsDemo(true);
        setSelectedRole(demoRole);
        setOnChainRole(demoRole);
        setDid("");
        setIdentityActive(true);

        /*
         * Demo session state only.
         *
         * This does NOT create a blockchain identity.
         */

        localStorage.setItem(
          "sc_wallet_address",
          walletResult.address
        );

        localStorage.setItem(
          "sc_is_authenticated",
          "true"
        );

        localStorage.setItem(
          "sc_is_demo",
          "true"
        );

        localStorage.setItem(
          "sc_selected_role",
          demoRole
        );

        localStorage.setItem(
          "sc_on_chain_role",
          demoRole
        );

        localStorage.setItem(
          "sc_identity_active",
          "true"
        );

        return {
          success: true,
          address: walletResult.address,
          signature,
          message,
          nonce,
          role: demoRole,
          did: "",
          active: true,
          isDemo: true,
        };
      }

      // ==================================================
      // REAL METAMASK MODE
      // ==================================================

      walletResult =
        await connectMetaMaskWallet();

      if (!walletResult?.address) {
        throw new Error(
          "MetaMask wallet address was not returned."
        );
      }

      const blockchainIdentity =
        walletResult.identity;

      if (!blockchainIdentity) {
        throw new Error(
          "No identity was returned from the SecureChain blockchain."
        );
      }

      // --------------------------------------------------
      // Identity must be active
      // --------------------------------------------------

      if (!blockchainIdentity.active) {
        throw new Error(
          "This wallet has an inactive SecureChain identity."
        );
      }

      // --------------------------------------------------
      // Identity must have a DID
      // --------------------------------------------------

      if (!blockchainIdentity.did) {
        throw new Error(
          "This wallet does not have a registered DID."
        );
      }

      // --------------------------------------------------
      // Role comes from IdentityRegistry
      // --------------------------------------------------

      const blockchainRole =
        normalizeRole(
          blockchainIdentity.role
        );

      // --------------------------------------------------
      // Sign authentication challenge
      // --------------------------------------------------

      const {
        signature,
        message,
        nonce,
      } = await signAuthMessage(
        walletResult.address,
        blockchainRole,
        false
      );

      // --------------------------------------------------
      // Update React state
      // --------------------------------------------------

      setWalletAddress(
        walletResult.address
      );

      setIsAuthenticated(true);

      setIsDemo(false);

      setSelectedRole(
        blockchainRole
      );

      setOnChainRole(
        blockchainRole
      );

      setDid(
        blockchainIdentity.did
      );

      setIdentityActive(
        blockchainIdentity.active
      );

      /*
       * We no longer create currentUser
       * from mockEmployees.
       *
       * The real identity is:
       *
       * walletAddress
       * DID
       * role
       * active
       */

      setCurrentUser({
        walletAddress: walletResult.address,
        did: blockchainIdentity.did,
        role: blockchainRole,
        active: blockchainIdentity.active,
      });

      // --------------------------------------------------
      // Save session
      // --------------------------------------------------

      localStorage.setItem(
        "sc_wallet_address",
        walletResult.address
      );

      localStorage.setItem(
        "sc_is_authenticated",
        "true"
      );

      localStorage.setItem(
        "sc_is_demo",
        "false"
      );

      localStorage.setItem(
        "sc_selected_role",
        blockchainRole
      );

      localStorage.setItem(
        "sc_on_chain_role",
        blockchainRole
      );

      localStorage.setItem(
        "sc_did",
        blockchainIdentity.did
      );

      localStorage.setItem(
        "sc_identity_active",
        String(
          blockchainIdentity.active
        )
      );

      return {
        success: true,
        address: walletResult.address,
        signature,
        message,
        nonce,

        // Blockchain-derived role
        role: blockchainRole,

        // Blockchain-derived DID
        did: blockchainIdentity.did,

        active:
          blockchainIdentity.active,

        chainId:
          walletResult.chainId,

        isDemo: false,
      };
    } catch (err) {
      console.error(
        "Wallet login failed:",
        err
      );

      throw err;
    }
  };

  // --------------------------------------------------
  // LOGOUT
  // --------------------------------------------------

  const logout = () => {
    setIsAuthenticated(false);

    setWalletAddress("");

    setIsDemo(false);

    setCurrentUser(null);

    setDid("");

    setOnChainRole("");

    setIdentityActive(false);

    localStorage.removeItem(
      "sc_is_authenticated"
    );

    localStorage.removeItem(
      "sc_wallet_address"
    );

    localStorage.removeItem(
      "sc_is_demo"
    );

    localStorage.removeItem(
      "sc_did"
    );

    localStorage.removeItem(
      "sc_on_chain_role"
    );

    localStorage.removeItem(
      "sc_identity_active"
    );
  };

  // --------------------------------------------------
  // DEMO ROLE SWITCHING
  // --------------------------------------------------

  const switchRole = (newRole) => {
    /*
     * Real blockchain users cannot
     * change their role from the UI.
     */

    if (!isDemo) {
      console.warn(
        "Cannot switch roles while using a real blockchain identity."
      );

      return;
    }

    const upper =
      normalizeRole(newRole);

    selectRole(upper);

    const newAddress =
      DEMO_WALLETS[upper] ||
      DEMO_WALLETS.EMPLOYEE;

    setWalletAddress(
      newAddress
    );

    setOnChainRole(
      upper
    );

    setIdentityActive(true);

    setCurrentUser({
      walletAddress: newAddress,
      did: "",
      role: upper,
      active: true,
    });

    localStorage.setItem(
      "sc_wallet_address",
      newAddress
    );

    localStorage.setItem(
      "sc_on_chain_role",
      upper
    );

    localStorage.setItem(
      "sc_identity_active",
      "true"
    );
  };

  // --------------------------------------------------
  // CONTEXT
  // --------------------------------------------------

  return (
    <AuthContext.Provider
      value={{
        selectedRole,

        selectRole,

        walletAddress,

        shortAddress:
          shortenAddress(
            walletAddress
          ),

        isAuthenticated,

        isDemo,

        currentUser,

        loginWithWallet,

        logout,

        switchRole,

        did,

        onChainRole,

        identityActive,

        role:
          onChainRole ||
          selectedRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// --------------------------------------------------
// HOOK
// --------------------------------------------------

export const useAuth = () => {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within an AuthProvider"
    );
  }

  return context;
};
