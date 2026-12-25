// src/services/api.js
// SecureChain frontend API layer
// No mock data.
// No localStorage data.
// All persistent application data comes from the backend.

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  let response;

  try {
    response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
  } catch (error) {
    throw new Error(
      `Cannot connect to SecureChain backend at ${API_BASE_URL}. ` +
      `Make sure the backend is running.`
    );
  }

  let data = null;

  try {
    data = await response.json();
  } catch {
    // Backend returned no JSON body.
  }

  if (!response.ok) {
    throw new Error(
      data?.error ||
      data?.message ||
      `Backend request failed with HTTP ${response.status}`
    );
  }

  return data;
}

export const apiService = {
  // =========================================================
  // HEALTH
  // =========================================================

  async health() {
    return await request("/health");
  },

  // =========================================================
  // EMPLOYEES
  // =========================================================

  async getEmployees() {
    const data = await request("/employees");

    return Array.isArray(data?.employees)
      ? data.employees
      : [];
  },

  async getEmployeeById(id) {
    if (!id) {
      throw new Error("Employee ID is required.");
    }

    const data = await request(
      `/employees/${encodeURIComponent(id)}`
    );

    return data?.employee || null;
  },

  async createEmployee(employeeData) {
    if (!employeeData) {
      throw new Error("Employee data is required.");
    }

    const {
      employeeId,
      name,
      email,
      department,
      designation,
      role,
      walletAddress,
      joiningDate,
    } = employeeData;

    if (!employeeId) {
      throw new Error("Employee ID is required.");
    }

    if (!name) {
      throw new Error("Employee name is required.");
    }

    if (!email) {
      throw new Error("Employee email is required.");
    }

    if (!walletAddress) {
      throw new Error(
        "Employee MetaMask wallet address is required."
      );
    }

    if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress)) {
      throw new Error(
        "Invalid Ethereum wallet address."
      );
    }

    return await request("/employees", {
      method: "POST",
      body: JSON.stringify({
        employeeId,
        name,
        email,
        department,
        designation,
        role: role || "EMPLOYEE",
        walletAddress,
        joiningDate,
      }),
    });
  },

  async updateEmployeeStatus(employeeId, status) {
    if (!employeeId) {
      throw new Error("Employee ID is required.");
    }

    if (!status) {
      throw new Error("Employee status is required.");
    }

    return await request(
      `/employees/${encodeURIComponent(employeeId)}/status`,
      {
        method: "PATCH",
        body: JSON.stringify({
          status,
        }),
      }
    );
  },

  // =========================================================
  // ASSETS
  // =========================================================
  //
  // These methods expect the corresponding backend routes
  // to exist. They do NOT use mock data.
  //

  async getAssets() {
    const data = await request("/assets");

    return Array.isArray(data?.assets)
      ? data.assets
      : [];
  },

  async getAssetById(id) {
    if (!id) {
      throw new Error("Asset ID is required.");
    }

    const data = await request(
      `/assets/${encodeURIComponent(id)}`
    );

    return data?.asset || null;
  },

  async mintAssetNFT(assetData) {
    if (!assetData) {
      throw new Error("Asset data is required.");
    }

    return await request("/assets", {
      method: "POST",
      body: JSON.stringify(assetData),
    });
  },

  async assignAsset(
    assetId,
    employeeId,
    employeeName
  ) {
    if (!assetId) {
      throw new Error("Asset ID is required.");
    }

    if (!employeeId) {
      throw new Error("Employee ID is required.");
    }

    return await request(
      `/assets/${encodeURIComponent(assetId)}/assign`,
      {
        method: "PATCH",
        body: JSON.stringify({
          employeeId,
          employeeName,
        }),
      }
    );
  },

  // =========================================================
  // TRANSACTIONS
  // =========================================================

  async getTransactions() {
    const data = await request("/transactions");

    return Array.isArray(data?.transactions)
      ? data.transactions
      : [];
  },

  async getTransactionByHash(hash) {
    if (!hash) {
      throw new Error("Transaction hash is required.");
    }

    const data = await request(
      `/transactions/${encodeURIComponent(hash)}`
    );

    return data?.transaction || null;
  },

  // =========================================================
  // ROLES
  // =========================================================

  async getRoles() {
    const data = await request("/roles");

    return Array.isArray(data?.roles)
      ? data.roles
      : [];
  },

  async updateRolePermissions(roleId, permissions) {
    if (!roleId) {
      throw new Error("Role ID is required.");
    }

    return await request(
      `/roles/${encodeURIComponent(roleId)}`,
      {
        method: "PATCH",
        body: JSON.stringify({
          permissions,
        }),
      }
    );
  },

  // =========================================================
  // AUDIT LOGS
  // =========================================================

  async getAuditLogs() {
    const data = await request("/audit-logs");

    return Array.isArray(data?.logs)
      ? data.logs
      : [];
  },

  async getAuditSummary() {
    return await request("/audit-logs/summary");
  },

  async resolveAlert(alertId) {
    if (!alertId) {
      throw new Error("Alert ID is required.");
    }

    return await request(
      `/audit-logs/${encodeURIComponent(alertId)}/resolve`,
      {
        method: "PATCH",
      }
    );
  },

  // =========================================================
  // ACCESS REQUESTS
  // =========================================================

  async getAccessRequests() {
    const data = await request("/access-requests");

    return Array.isArray(data?.requests)
      ? data.requests
      : [];
  },

  async submitAccessRequest(requestData) {
    if (!requestData) {
      throw new Error("Access request data is required.");
    }

    return await request("/access-requests", {
      method: "POST",
      body: JSON.stringify(requestData),
    });
  },

  async reviewAccessRequest(
    requestId,
    status,
    reviewerName = "Manager"
  ) {
    if (!requestId) {
      throw new Error("Request ID is required.");
    }

    return await request(
      `/access-requests/${encodeURIComponent(requestId)}`,
      {
        method: "PATCH",
        body: JSON.stringify({
          status,
          reviewerName,
        }),
      }
    );
  },

  // =========================================================
  // LEGACY RESET
  // =========================================================
  //
  // Mock/localStorage data has been removed.
  // There is intentionally nothing to reset on the frontend.
  //

  resetToDefaults() {
    console.warn(
      "resetToDefaults() is disabled because SecureChain no longer uses mock data."
    );
  },
};
