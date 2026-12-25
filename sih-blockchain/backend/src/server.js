import "dotenv/config";

import express from "express";
import cors from "cors";
import crypto from "crypto";

import {
  publicClient,
  account,
  registerIdentity,
  getIdentity,
  getWalletByDID,
  isIdentityActive,
  assetNFT,
} from "./blockchain.js";

import db from "./db/database.js";

// ==================================================
// APP
// ==================================================

const app = express();

app.use(cors());

app.use(express.json());

// ==================================================
// EXTRA DATABASE TABLE
// ==================================================

db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    transaction_hash TEXT UNIQUE,
    type TEXT,
    entity_id TEXT,
    description TEXT,
    block_number TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// ==================================================
// HELPERS
// ==================================================

function normalizeRole(role) {
  const value = String(role || "EMPLOYEE")
    .toUpperCase();

  if (
    !["ADMIN", "MANAGER", "EMPLOYEE", "AUDITOR"]
      .includes(value)
  ) {
    return "EMPLOYEE";
  }

  return value;
}

function roleToContractValue(role) {
  /*
   * IdentityRegistry enum:
   *
   * Employee = 0
   * Manager   = 1
   * Admin     = 2
   * Auditor   = 3
   */

  const map = {
    EMPLOYEE: 0,
    MANAGER: 1,
    ADMIN: 2,
    AUDITOR: 3,
  };

  return map[normalizeRole(role)];
}

// ==================================================
// HEALTH
// ==================================================

app.get("/health", async (req, res) => {
  try {
    const [
      chainId,
      blockNumber,
    ] = await Promise.all([
      publicClient.getChainId(),
      publicClient.getBlockNumber(),
    ]);

    const employeeCount = db
      .prepare(
        "SELECT COUNT(*) AS count FROM employees"
      )
      .get();

    const assetCount = db
      .prepare(
        "SELECT COUNT(*) AS count FROM assets"
      )
      .get();

    res.json({
      success: true,

      service: "SecureChain Backend",

      blockchain: {
        connected: true,
        chainId,
        blockNumber:
          blockNumber.toString(),
        rpc:
          process.env.BESU_RPC_URL ||
          "http://127.0.0.1:8545",
      },

      database: {
        connected: true,
        type: "SQLite",
        employees:
          employeeCount.count,
        assets:
          assetCount.count,
      },

      signer: account.address,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// ==================================================
// CREATE EMPLOYEE
// ==================================================

app.post("/employees", async (req, res) => {
  try {
    const {
      employeeId,
      name,
      department,
      email,
      designation,
      walletAddress,
      role = "EMPLOYEE",
    } = req.body;

    // ----------------------------------------------
    // VALIDATION
    // ----------------------------------------------

    if (!employeeId) {
      return res.status(400).json({
        success: false,
        error: "employeeId is required",
      });
    }

    if (!name) {
      return res.status(400).json({
        success: false,
        error: "name is required",
      });
    }

    if (!email) {
      return res.status(400).json({
        success: false,
        error: "email is required",
      });
    }

    if (!walletAddress) {
      return res.status(400).json({
        success: false,
        error: "walletAddress is required",
      });
    }

    if (
      !/^0x[0-9a-fA-F]{40}$/.test(
        walletAddress
      )
    ) {
      return res.status(400).json({
        success: false,
        error:
          "Invalid Ethereum wallet address",
      });
    }

    // ----------------------------------------------
    // DUPLICATE EMPLOYEE
    // ----------------------------------------------

    const existingEmployee = db
      .prepare(
        "SELECT * FROM employees WHERE employee_id = ?"
      )
      .get(employeeId);

    if (existingEmployee) {
      return res.status(409).json({
        success: false,
        error: "Employee already exists",
      });
    }

    // ----------------------------------------------
    // DUPLICATE WALLET
    // ----------------------------------------------

    const existingWallet = db
      .prepare(
        "SELECT * FROM employees WHERE LOWER(wallet_address) = LOWER(?)"
      )
      .get(walletAddress);

    if (existingWallet) {
      return res.status(409).json({
        success: false,
        error:
          "Wallet is already registered in SecureChain",
      });
    }

    // ----------------------------------------------
    // CHECK BLOCKCHAIN IDENTITY
    // ----------------------------------------------

    const alreadyActive =
      await isIdentityActive(walletAddress);

    if (alreadyActive) {
      return res.status(409).json({
        success: false,
        error:
          "This wallet already has an active SecureChain identity",
      });
    }

    // ----------------------------------------------
    // GENERATE DID
    // ----------------------------------------------

    const did =
      `did:securechain:${crypto.randomUUID()}`;

    // ----------------------------------------------
    // CONVERT ROLE
    // ----------------------------------------------

    const normalizedRole =
      normalizeRole(role);

    const blockchainRole =
      roleToContractValue(
        normalizedRole
      );

    console.log(
      "Creating employee identity..."
    );

    console.log(
      "Employee:",
      employeeId
    );

    console.log(
      "Wallet:",
      walletAddress
    );

    console.log(
      "DID:",
      did
    );

    console.log(
      "Role:",
      normalizedRole,
      blockchainRole
    );

    // ----------------------------------------------
    // REGISTER ON BLOCKCHAIN
    // ----------------------------------------------

    const blockchainResult =
      await registerIdentity(
        walletAddress,
        did,
        blockchainRole
      );

    // ----------------------------------------------
    // SAVE SQLITE
    // ----------------------------------------------

    db.prepare(`
      INSERT INTO employees (
        employee_id,
        name,
        department,
        email,
        did,
        wallet_address,
        role,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      employeeId,
      name,
      department || "",
      email,
      did,
      walletAddress,
      normalizedRole,
      "Active"
    );

    // ----------------------------------------------
    // AUDIT LOG
    // ----------------------------------------------

    db.prepare(`
      INSERT INTO audit_logs (
        employee_id,
        action,
        details,
        transaction_hash
      )
      VALUES (?, ?, ?, ?)
    `).run(
      employeeId,
      "IDENTITY_REGISTERED",
      `DID ${did} registered with role ${normalizedRole}`,
      blockchainResult.hash
    );

    // ----------------------------------------------
    // RESPONSE
    // ----------------------------------------------

    return res.status(201).json({
      success: true,

      message:
        "Employee registered successfully",

      employee: {
        employeeId,
        name,
        department:
          department || "",
        email,
        designation:
          designation || "",
        did,
        walletAddress,
        role: normalizedRole,
        status: "Active",
      },

      blockchain: {
        transactionHash:
          blockchainResult.hash,

        blockNumber:
          blockchainResult.blockNumber,
      },
    });
  } catch (error) {
    console.error(
      "Employee creation failed:",
      error
    );

    return res.status(500).json({
      success: false,
      error:
        error.shortMessage ||
        error.message ||
        "Failed to create employee",
    });
  }
});

// ==================================================
// GET EMPLOYEES
// ==================================================

app.get("/employees", (req, res) => {
  try {
    const employees = db
      .prepare(`
        SELECT
          id,
          employee_id,
          name,
          department,
          email,
          did,
          wallet_address,
          role,
          status,
          created_at
        FROM employees
        ORDER BY id DESC
      `)
      .all();

    return res.json({
      success: true,
      count: employees.length,

      employees: employees.map(
        (employee) => ({
          id: employee.id,
          employeeId:
            employee.employee_id,
          name: employee.name,
          department:
            employee.department,
          email: employee.email,
          did: employee.did,
          walletAddress:
            employee.wallet_address,
          role: employee.role,
          status: employee.status,
          createdAt:
            employee.created_at,
        })
      ),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// ==================================================
// GET EMPLOYEE BY ID
// ==================================================

app.get(
  "/employees/:employeeId",
  (req, res) => {
    try {
      const employee =
        db.prepare(`
          SELECT *
          FROM employees
          WHERE employee_id = ?
        `).get(req.params.employeeId);

      if (!employee) {
        return res.status(404).json({
          success: false,
          error: "Employee not found",
        });
      }

      return res.json({
        success: true,

        employee: {
          id: employee.id,
          employeeId:
            employee.employee_id,
          name: employee.name,
          department:
            employee.department,
          email: employee.email,
          did: employee.did,
          walletAddress:
            employee.wallet_address,
          role: employee.role,
          status: employee.status,
          createdAt:
            employee.created_at,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

// ==================================================
// UPDATE EMPLOYEE STATUS
// ==================================================

app.patch(
  "/employees/:employeeId/status",
  (req, res) => {
    try {
      const {
        status,
      } = req.body;

      if (!status) {
        return res.status(400).json({
          success: false,
          error: "status is required",
        });
      }

      const result = db
        .prepare(`
          UPDATE employees
          SET status = ?
          WHERE employee_id = ?
        `)
        .run(
          status,
          req.params.employeeId
        );

      if (result.changes === 0) {
        return res.status(404).json({
          success: false,
          error: "Employee not found",
        });
      }

      return res.json({
        success: true,
        message:
          "Employee status updated",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

// ==================================================
// GET IDENTITY BY DID
// ==================================================

app.get(
  "/identity/did/:did",
  async (req, res) => {
    try {
      const did =
        decodeURIComponent(
          req.params.did
        );

      const wallet =
        await getWalletByDID(did);

      if (
        !wallet ||
        wallet ===
          "0x0000000000000000000000000000000000000000"
      ) {
        return res.status(404).json({
          success: false,
          error: "DID not found",
        });
      }

      const identity =
        await getIdentity(wallet);

      return res.json({
        success: true,
        identity: {
          did: identity[0],
          wallet: identity[1],
          role: Number(identity[2]),
          active: identity[3],
          registeredAt:
            identity[4].toString(),
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

// ==================================================
// CREATE / MINT ASSET NFT
// ==================================================

app.post("/assets", async (req, res) => {
  try {
    const {
      assetId,
      name,
      description,
      assetType,
      metadataURI = "",
    } = req.body;

    // ----------------------------------------------
    // VALIDATION
    // ----------------------------------------------

    if (!assetId) {
      return res.status(400).json({
        success: false,
        error: "assetId is required",
      });
    }

    if (!name) {
      return res.status(400).json({
        success: false,
        error: "name is required",
      });
    }

    // ----------------------------------------------
    // SQLITE DUPLICATE
    // ----------------------------------------------

    const existing = db
      .prepare(
        "SELECT * FROM assets WHERE asset_id = ?"
      )
      .get(assetId);

    if (existing) {
      return res.status(409).json({
        success: false,
        error: "Asset already exists",
      });
    }

    // ----------------------------------------------
    // BLOCKCHAIN DUPLICATE
    // ----------------------------------------------

    const existingToken =
      await assetNFT.read.getTokenByAssetId([
        assetId,
      ]);

    if (
      existingToken &&
      existingToken !== 0n
    ) {
      return res.status(409).json({
        success: false,
        error:
          "Asset already exists on blockchain",
      });
    }

    // ----------------------------------------------
    // MINT NFT
    // ----------------------------------------------

    console.log(
      "Creating Asset NFT..."
    );

    console.log(
      "Asset ID:",
      assetId
    );

    const txHash =
      await assetNFT.write.createAsset([
        assetId,
        assetType || name,
        metadataURI,
      ]);

    console.log(
      "Asset NFT transaction:",
      txHash
    );

    // ----------------------------------------------
    // WAIT
    // ----------------------------------------------

    const receipt =
      await publicClient.waitForTransactionReceipt({
        hash: txHash,
      });

    const tokenId =
      await assetNFT.read.getTokenByAssetId([
        assetId,
      ]);

    // ----------------------------------------------
    // SQLITE
    // ----------------------------------------------

    db.prepare(`
      INSERT INTO assets (
        asset_id,
        name,
        description,
        nft_id,
        assigned_to,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      assetId,
      name,
      description || "",
      tokenId.toString(),
      null,
      "Available"
    );

    // ----------------------------------------------
    // TRANSACTION
    // ----------------------------------------------

    db.prepare(`
      INSERT INTO transactions (
        transaction_hash,
        type,
        entity_id,
        description,
        block_number
      )
      VALUES (?, ?, ?, ?, ?)
    `).run(
      txHash,
      "ASSET_NFT_MINT",
      assetId,
      `NFT minted for ${name}`,
      receipt.blockNumber.toString()
    );

    // ----------------------------------------------
    // AUDIT
    // ----------------------------------------------

    db.prepare(`
      INSERT INTO audit_logs (
        employee_id,
        action,
        details,
        transaction_hash
      )
      VALUES (?, ?, ?, ?)
    `).run(
      null,
      "ASSET_NFT_MINTED",
      `Asset ${assetId} minted as NFT ${tokenId}`,
      txHash
    );

    const asset = db
      .prepare(
        "SELECT * FROM assets WHERE asset_id = ?"
      )
      .get(assetId);

    return res.status(201).json({
      success: true,

      message:
        "Asset NFT minted successfully",

      asset: {
        id: asset.id,
        assetId: asset.asset_id,
        name: asset.name,
        description:
          asset.description,
        nftId: asset.nft_id,
        assignedTo:
          asset.assigned_to,
        status: asset.status,
        createdAt:
          asset.created_at,
      },

      transaction: {
        transactionHash: txHash,
        blockNumber:
          receipt.blockNumber.toString(),
        tokenId:
          tokenId.toString(),
      },
    });
  } catch (error) {
    console.error(
      "Asset NFT creation failed:",
      error
    );

    return res.status(500).json({
      success: false,
      error:
        error.shortMessage ||
        error.message ||
        "Failed to mint asset NFT",
    });
  }
});

// ==================================================
// GET ALL ASSETS
// ==================================================

app.get("/assets", async (req, res) => {
  try {
    const assets = db
      .prepare(`
        SELECT *
        FROM assets
        ORDER BY id DESC
      `)
      .all();

    return res.json({
      success: true,
      count: assets.length,

      assets: assets.map(
        (asset) => ({
          id: asset.id,
          assetId:
            asset.asset_id,
          name: asset.name,
          description:
            asset.description,
          nftId: asset.nft_id,
          assignedTo:
            asset.assigned_to,
          status: asset.status,
          createdAt:
            asset.created_at,
        })
      ),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// ==================================================
// GET SINGLE ASSET
// ==================================================

app.get(
  "/assets/:assetId",
  async (req, res) => {
    try {
      const asset = db
        .prepare(
          "SELECT * FROM assets WHERE asset_id = ?"
        )
        .get(req.params.assetId);

      if (!asset) {
        return res.status(404).json({
          success: false,
          error: "Asset not found",
        });
      }

      return res.json({
        success: true,

        asset: {
          id: asset.id,
          assetId:
            asset.asset_id,
          name: asset.name,
          description:
            asset.description,
          nftId: asset.nft_id,
          assignedTo:
            asset.assigned_to,
          status: asset.status,
          createdAt:
            asset.created_at,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

// ==================================================
// ASSIGN ASSET
// ==================================================

app.patch(
  "/assets/:assetId/assign",
  async (req, res) => {
    try {
      const {
        employeeId,
      } = req.body;

      if (!employeeId) {
        return res.status(400).json({
          success: false,
          error:
            "employeeId is required",
        });
      }

      const asset = db
        .prepare(
          "SELECT * FROM assets WHERE asset_id = ?"
        )
        .get(req.params.assetId);

      if (!asset) {
        return res.status(404).json({
          success: false,
          error: "Asset not found",
        });
      }

      const employee = db
        .prepare(
          "SELECT * FROM employees WHERE employee_id = ?"
        )
        .get(employeeId);

      if (!employee) {
        return res.status(404).json({
          success: false,
          error: "Employee not found",
        });
      }

      if (
        employee.status !== "Active"
      ) {
        return res.status(400).json({
          success: false,
          error:
            "Employee identity is not active",
        });
      }

      if (!employee.wallet_address) {
        return res.status(400).json({
          success: false,
          error:
            "Employee has no wallet address",
        });
      }

      const tokenId =
        BigInt(asset.nft_id);

      const txHash =
        await assetNFT.write.assignAsset([
          tokenId,
          employee.wallet_address,
        ]);

      const receipt =
        await publicClient.waitForTransactionReceipt({
          hash: txHash,
        });

      db.prepare(`
        UPDATE assets
        SET assigned_to = ?, status = ?
        WHERE asset_id = ?
      `).run(
        employeeId,
        "Assigned",
        req.params.assetId
      );

      db.prepare(`
        INSERT INTO transactions (
          transaction_hash,
          type,
          entity_id,
          description,
          block_number
        )
        VALUES (?, ?, ?, ?, ?)
      `).run(
        txHash,
        "ASSET_ASSIGNMENT",
        req.params.assetId,
        `Asset assigned to ${employeeId}`,
        receipt.blockNumber.toString()
      );

      return res.json({
        success: true,

        message:
          "Asset assigned successfully",

        transaction: {
          transactionHash:
            txHash,

          blockNumber:
            receipt.blockNumber.toString(),
        },
      });
    } catch (error) {
      console.error(
        "Asset assignment failed:",
        error
      );

      return res.status(500).json({
        success: false,
        error:
          error.shortMessage ||
          error.message ||
          "Failed to assign asset",
      });
    }
  }
);

// ==================================================
// TRANSACTIONS
// ==================================================

app.get(
  "/transactions",
  (req, res) => {
    try {
      const transactions =
        db.prepare(`
          SELECT *
          FROM transactions
          ORDER BY id DESC
        `).all();

      return res.json({
        success: true,
        count:
          transactions.length,

        transactions:
          transactions.map(
            (tx) => ({
              id: tx.id,
              transactionHash:
                tx.transaction_hash,
              type: tx.type,
              entityId:
                tx.entity_id,
              description:
                tx.description,
              blockNumber:
                tx.block_number,
              createdAt:
                tx.created_at,
            })
          ),
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

// ==================================================
// ROLES
// ==================================================

app.get("/roles", (req, res) => {
  try {
    const roles = [
      {
        role: "ADMIN",
        blockchainValue: 2,
      },
      {
        role: "MANAGER",
        blockchainValue: 1,
      },
      {
        role: "EMPLOYEE",
        blockchainValue: 0,
      },
      {
        role: "AUDITOR",
        blockchainValue: 3,
      },
    ];

    return res.json({
      success: true,
      roles,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// ==================================================
// ACCESS REQUESTS
// ==================================================

app.get(
  "/access-requests",
  (req, res) => {
    try {
      const requests =
        db.prepare(`
          SELECT *
          FROM access_requests
          ORDER BY id DESC
        `).all();

      return res.json({
        success: true,
        count:
          requests.length,

        requests:
          requests.map(
            (request) => ({
              id: request.id,
              requestId:
                request.request_id,
              employeeId:
                request.employee_id,
              reason:
                request.reason,
              status:
                request.status,
              reviewedBy:
                request.reviewed_by,
              reviewedAt:
                request.reviewed_at,
              createdAt:
                request.created_at,
            })
          ),
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

// ==================================================
// CREATE ACCESS REQUEST
// ==================================================

app.post(
  "/access-requests",
  (req, res) => {
    try {
      const {
        employeeId,
        reason,
      } = req.body;

      if (!employeeId) {
        return res.status(400).json({
          success: false,
          error:
            "employeeId is required",
        });
      }

      const requestId =
        `REQ-${Date.now()}`;

      db.prepare(`
        INSERT INTO access_requests (
          request_id,
          employee_id,
          reason,
          status
        )
        VALUES (?, ?, ?, ?)
      `).run(
        requestId,
        employeeId,
        reason || "",
        "Pending"
      );

      return res.status(201).json({
        success: true,
        requestId,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

// ==================================================
// AUDIT LOGS
// ==================================================

app.get(
  "/audit-logs",
  (req, res) => {
    try {
      const logs =
        db.prepare(`
          SELECT *
          FROM audit_logs
          ORDER BY id DESC
        `).all();

      return res.json({
        success: true,
        count: logs.length,

        logs: logs.map(
          (log) => ({
            id: log.id,
            employeeId:
              log.employee_id,
            action:
              log.action,
            details:
              log.details,
            transactionHash:
              log.transaction_hash,
            createdAt:
              log.created_at,
          })
        ),
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

// ==================================================
// AUDIT SUMMARY
// ==================================================

app.get(
  "/audit-logs/summary",
  (req, res) => {
    try {
      const total =
        db.prepare(`
          SELECT COUNT(*) AS count
          FROM audit_logs
        `).get();

      const identities =
        db.prepare(`
          SELECT COUNT(*) AS count
          FROM audit_logs
          WHERE action = 'IDENTITY_REGISTERED'
        `).get();

      const assets =
        db.prepare(`
          SELECT COUNT(*) AS count
          FROM audit_logs
          WHERE action = 'ASSET_NFT_MINTED'
        `).get();

      return res.json({
        success: true,

        summary: {
          totalEvents:
            total.count,

          identityRegistrations:
            identities.count,

          assetNFTMints:
            assets.count,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

// ==================================================
// START SERVER
// ==================================================

const PORT =
  process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `SecureChain backend running on http://localhost:${PORT}`
  );

  console.log(
    `Besu RPC: ${
      process.env.BESU_RPC_URL ||
      "http://127.0.0.1:8545"
    }`
  );

  console.log(
    `Backend signer: ${account.address}`
  );
});
