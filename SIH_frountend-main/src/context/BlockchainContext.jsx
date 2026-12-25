import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { apiService } from "../services/api";
import { verifyDIDRecord } from "../services/did";

const BlockchainContext = createContext(null);

export const BlockchainProvider = ({ children }) => {
  // =========================================================
  // STATE
  // =========================================================

  const [employees, setEmployees] = useState([]);
  const [assets, setAssets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [roles, setRoles] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  const [auditSummary, setAuditSummary] = useState({
    employeesVerified: 0,
    assetsVerified: 0,
    accessReviews: 0,
    openInvestigations: 0,
  });

  const [accessRequests, setAccessRequests] = useState([]);

  const [isLoading, setIsLoading] = useState(true);

  const [toastMessage, setToastMessage] = useState(null);

  // =========================================================
  // TOAST
  // =========================================================

  const showToast = (message, type = "success") => {
    const id = Date.now();

    setToastMessage({
      message,
      type,
      id,
    });

    setTimeout(() => {
      setToastMessage((current) =>
        current?.id === id ? null : current
      );
    }, 4000);
  };

  // =========================================================
  // LOAD ALL DATA
  // =========================================================

  const loadAllData = async () => {
    setIsLoading(true);

    try {
      const results = await Promise.allSettled([
        apiService.getEmployees(),
        apiService.getAssets(),
        apiService.getTransactions(),
        apiService.getRoles(),
        apiService.getAuditLogs(),
        apiService.getAuditSummary(),
        apiService.getAccessRequests(),
      ]);

      const [
        employeesResult,
        assetsResult,
        transactionsResult,
        rolesResult,
        logsResult,
        summaryResult,
        requestsResult,
      ] = results;

      // -------------------------------------------------------
      // EMPLOYEES
      // -------------------------------------------------------

      if (employeesResult.status === "fulfilled") {
        setEmployees(
          Array.isArray(employeesResult.value)
            ? employeesResult.value
            : []
        );
      } else {
        console.warn(
          "Could not load employees:",
          employeesResult.reason
        );
        setEmployees([]);
      }

      // -------------------------------------------------------
      // ASSETS
      // -------------------------------------------------------

      if (assetsResult.status === "fulfilled") {
        setAssets(
          Array.isArray(assetsResult.value)
            ? assetsResult.value
            : []
        );
      } else {
        console.warn(
          "Could not load assets:",
          assetsResult.reason
        );
        setAssets([]);
      }

      // -------------------------------------------------------
      // TRANSACTIONS
      // -------------------------------------------------------

      if (transactionsResult.status === "fulfilled") {
        setTransactions(
          Array.isArray(transactionsResult.value)
            ? transactionsResult.value
            : []
        );
      } else {
        console.warn(
          "Could not load transactions:",
          transactionsResult.reason
        );
        setTransactions([]);
      }

      // -------------------------------------------------------
      // ROLES
      // -------------------------------------------------------

      if (rolesResult.status === "fulfilled") {
        setRoles(
          Array.isArray(rolesResult.value)
            ? rolesResult.value
            : []
        );
      } else {
        setRoles([]);
      }

      // -------------------------------------------------------
      // AUDIT LOGS
      // -------------------------------------------------------

      if (logsResult.status === "fulfilled") {
        setAuditLogs(
          Array.isArray(logsResult.value)
            ? logsResult.value
            : []
        );
      } else {
        setAuditLogs([]);
      }

      // -------------------------------------------------------
      // AUDIT SUMMARY
      // -------------------------------------------------------

      if (summaryResult.status === "fulfilled") {
        setAuditSummary(
          summaryResult.value || {
            employeesVerified: 0,
            assetsVerified: 0,
            accessReviews: 0,
            openInvestigations: 0,
          }
        );
      }

      // -------------------------------------------------------
      // ACCESS REQUESTS
      // -------------------------------------------------------

      if (requestsResult.status === "fulfilled") {
        setAccessRequests(
          Array.isArray(requestsResult.value)
            ? requestsResult.value
            : []
        );
      } else {
        setAccessRequests([]);
      }
    } catch (error) {
      console.error(
        "Failed to load SecureChain data:",
        error
      );

      showToast(
        "Could not sync all SecureChain data.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // =========================================================
  // INITIAL LOAD
  // =========================================================

  useEffect(() => {
    loadAllData();
  }, []);

  // =========================================================
  // CREATE EMPLOYEE
  // =========================================================

  const createEmployee = async (formData) => {
    try {
      const response =
        await apiService.createEmployee(formData);

      const employee = response?.employee;
      const transaction = response?.transaction;

      if (!employee) {
        throw new Error(
          "Backend did not return an employee."
        );
      }

      setEmployees((prev) => [
        employee,
        ...prev,
      ]);

      if (transaction) {
        setTransactions((prev) => [
          transaction,
          ...prev,
        ]);
      }

      setAuditSummary((prev) => ({
        ...prev,
        employeesVerified:
          Number(prev.employeesVerified || 0) + 1,
      }));

      showToast(
        `DID generated & employee ${
          employee.employeeId ||
          employee.id ||
          ""
        } (${employee.name}) onboarded!`,
        "success"
      );

      return employee;
    } catch (error) {
      console.error(
        "Employee creation failed:",
        error
      );

      showToast(
        error?.message ||
          "Failed to onboard employee.",
        "error"
      );

      throw error;
    }
  };

  // =========================================================
  // UPDATE EMPLOYEE STATUS
  // =========================================================

  const updateEmployeeStatus = async (
    empId,
    status
  ) => {
    try {
      await apiService.updateEmployeeStatus(
        empId,
        status
      );

      setEmployees((prev) =>
        prev.map((employee) =>
          employee.id === empId ||
          employee.employeeId === empId
            ? {
                ...employee,
                status,
              }
            : employee
        )
      );

      showToast(
        `Employee ${empId} status updated to ${status}.`,
        "info"
      );
    } catch (error) {
      console.error(
        "Employee status update failed:",
        error
      );

      showToast(
        error?.message ||
          "Failed to update employee status.",
        "error"
      );

      throw error;
    }
  };

  // =========================================================
  // REAL + DEMO NFT MINT
  // =========================================================

  const mintNFT = async (assetData) => {
    if (!assetData) {
      throw new Error("Asset data is required.");
    }

    /*
     * =======================================================
     * TRY REAL BACKEND / BESU FIRST
     * =======================================================
     */

    try {
      const response =
        await apiService.mintAssetNFT(
          assetData
        );

      const asset = response?.asset;
      const transaction =
        response?.transaction;

      if (!asset) {
        throw new Error(
          "Backend did not return an asset."
        );
      }

      /*
       * -------------------------------------------------------
       * REAL NFT WAS MINTED
       * -------------------------------------------------------
       */

      let finalAsset = {
        ...asset,
        demo: false,
      };

      /*
       * -------------------------------------------------------
       * ASSIGN NFT IF EMPLOYEE WAS SELECTED
       * -------------------------------------------------------
       */

      if (assetData.assignedTo) {
        const selectedEmployee =
          employees.find(
            (employee) =>
              String(employee.id) ===
                String(
                  assetData.assignedTo
                ) ||
              String(
                employee.employeeId
              ) ===
                String(
                  assetData.assignedTo
                )
          );

        if (selectedEmployee) {
          try {
            const employeeId =
              selectedEmployee.employeeId ||
              selectedEmployee.id;

            const assignmentResponse =
              await apiService.assignAsset(
                asset.id,
                employeeId,
                selectedEmployee.name
              );

            finalAsset = {
              ...finalAsset,

              assignedTo:
                employeeId,

              assignedEmployeeName:
                selectedEmployee.name,

              walletAddress:
                selectedEmployee.walletAddress ||
                null,

              status: "Active",
            };

            if (
              assignmentResponse?.transaction
            ) {
              setTransactions((prev) => [
                assignmentResponse.transaction,
                ...(transaction
                  ? [transaction]
                  : []),
                ...prev,
              ]);
            } else if (transaction) {
              setTransactions((prev) => [
                transaction,
                ...prev,
              ]);
            }
          } catch (assignmentError) {
            /*
             * NFT was successfully minted.
             *
             * Assignment failed.
             *
             * We keep the real NFT and display it
             * as minted/unassigned.
             */

            console.warn(
              "Real NFT assignment failed:",
              assignmentError
            );

            if (transaction) {
              setTransactions((prev) => [
                transaction,
                ...prev,
              ]);
            }

            showToast(
              "NFT minted, but automatic assignment failed.",
              "info"
            );
          }
        } else if (transaction) {
          setTransactions((prev) => [
            transaction,
            ...prev,
          ]);
        }
      } else if (transaction) {
        setTransactions((prev) => [
          transaction,
          ...prev,
        ]);
      }

      /*
       * -------------------------------------------------------
       * UPDATE STATE
       * -------------------------------------------------------
       */

      setAssets((prev) => [
        finalAsset,
        ...prev,
      ]);

      setAuditSummary((prev) => ({
        ...prev,
        assetsVerified:
          Number(prev.assetsVerified || 0) +
          1,
      }));

      showToast(
        `NFT #${
          finalAsset.nftId ||
          finalAsset.tokenId ||
          "?"
        } minted successfully.`,
        "success"
      );

      return finalAsset;
    } catch (realError) {
      /*
       * =======================================================
       * DEMO FALLBACK
       * =======================================================
       *
       * If the real backend/blockchain operation fails,
       * create a clearly marked demo asset.
       *
       * This keeps the presentation UI functional.
       */

      console.warn(
        "Real NFT mint failed. Using DEMO fallback.",
        realError
      );

      /*
       * Find selected employee.
       */

      const selectedEmployee =
        employees.find(
          (employee) =>
            String(employee.id) ===
              String(
                assetData.assignedTo
              ) ||
            String(
              employee.employeeId
            ) ===
              String(
                assetData.assignedTo
              )
        );

      /*
       * Generate demo token ID.
       */

      const existingTokenIds =
        assets
          .map((asset) =>
            Number(
              asset.nftId ||
                asset.tokenId ||
                0
            )
          )
          .filter(
            (value) =>
              Number.isFinite(value)
          );

      const largestTokenId =
        existingTokenIds.length
          ? Math.max(
              ...existingTokenIds
            )
          : 0;

      const demoTokenId =
        String(
          largestTokenId + 1
        );

      /*
       * Generate a demo transaction hash.
       *
       * It is explicitly marked DEMO.
       */

      const demoHash =
        `0xDEMO${Date.now()
          .toString(16)
          .padStart(60, "0")}`.slice(
          0,
          66
        );

      const demoCreatedAt =
        new Date()
          .toISOString()
          .replace("T", " ")
          .slice(0, 19);

      /*
       * Build demo asset.
       */

      const demoAsset = {
        id: Date.now(),

        assetId:
          assetData.id ||
          `AST-DEMO-${Date.now()}`,

        name:
          assetData.name ||
          "SecureChain Digital Asset",

        description:
          assetData.description ||
          assetData.specs ||
          "SecureChain demonstration asset",

        type:
          assetData.type ||
          "Hardware",

        category:
          assetData.category ||
          "Computing",

        department:
          assetData.department ||
          "Engineering",

        specs:
          assetData.specs || "",

        tokenStandard:
          assetData.tokenStandard ||
          "ERC-721",

        nftId:
          demoTokenId,

        tokenId:
          demoTokenId,

        assignedTo:
          selectedEmployee
            ? selectedEmployee.employeeId ||
              selectedEmployee.id
            : null,

        assignedEmployeeName:
          selectedEmployee?.name ||
          null,

        walletAddress:
          selectedEmployee?.walletAddress ||
          null,

        status:
          selectedEmployee
            ? "Active"
            : "Available",

        createdAt:
          demoCreatedAt,

        mintTx:
          demoHash,

        transactionHash:
          demoHash,

        contractAddress:
          "DEMO-ASSET-NFT",

        blockNumber:
          String(
            16000 +
              assets.length +
              1
          ),

        demo: true,
      };

      /*
       * Add demo asset to UI.
       */

      setAssets((prev) => [
        demoAsset,
        ...prev,
      ]);

      /*
       * Create demo transaction.
       */

      const demoTransaction = {
        id: Date.now(),

        txHash:
          demoHash,

        transactionHash:
          demoHash,

        blockNumber:
          demoAsset.blockNumber,

        tokenId:
          demoAsset.nftId,

        event:
          "NFT Minted",

        type:
          "NFT_MINT",

        assetId:
          demoAsset.assetId,

        assetName:
          demoAsset.name,

        status:
          "Demo",

        demo: true,

        createdAt:
          demoCreatedAt,
      };

      setTransactions((prev) => [
        demoTransaction,
        ...prev,
      ]);

      setAuditSummary((prev) => ({
        ...prev,
        assetsVerified:
          Number(prev.assetsVerified || 0) +
          1,
      }));

      showToast(
        `Demo NFT #${demoAsset.nftId} created.`,
        "info"
      );

      return demoAsset;
    }
  };

  // =========================================================
  // ASSIGN ASSET
  // =========================================================

  const assignAsset = async (
    assetId,
    employeeId,
    employeeName
  ) => {
    try {
      /*
       * Try real backend assignment first.
       */

      try {
        const response =
          await apiService.assignAsset(
            assetId,
            employeeId,
            employeeName
          );

        const transaction =
          response?.transaction;

        setAssets((prev) =>
          prev.map((asset) =>
            String(asset.id) ===
            String(assetId) ||
            String(asset.assetId) ===
            String(assetId)
              ? {
                  ...asset,
                  assignedTo:
                    employeeId,
                  assignedEmployeeName:
                    employeeName,
                  status: "Active",
                }
              : asset
          )
        );

        setEmployees((prev) =>
          prev.map((employee) =>
            String(employee.id) ===
              String(employeeId) ||
            String(
              employee.employeeId
            ) ===
              String(employeeId)
              ? {
                  ...employee,
                  assignedAssetsCount:
                    Number(
                      employee.assignedAssetsCount ||
                        0
                    ) + 1,
                }
              : employee
          )
        );

        if (transaction) {
          setTransactions((prev) => [
            transaction,
            ...prev,
          ]);
        }

        showToast(
          `Asset ${assetId} assigned to ${employeeName}.`,
          "success"
        );

        return response;
      } catch (realAssignmentError) {
        /*
         * -------------------------------------------------------
         * DEMO ASSIGNMENT FALLBACK
         * -------------------------------------------------------
         */

        console.warn(
          "Real asset assignment failed. Using demo assignment.",
          realAssignmentError
        );

        const selectedEmployee =
          employees.find(
            (employee) =>
              String(employee.id) ===
                String(employeeId) ||
              String(
                employee.employeeId
              ) ===
                String(employeeId)
          );

        const employeeWallet =
          selectedEmployee?.walletAddress ||
          null;

        const demoAssignmentTx =
          `0xASSIGNDEMO${Date.now()
            .toString(16)
            .padStart(55, "0")}`.slice(
            0,
            66
          );

        setAssets((prev) =>
          prev.map((asset) =>
            String(asset.id) ===
              String(assetId) ||
            String(asset.assetId) ===
              String(assetId)
              ? {
                  ...asset,

                  assignedTo:
                    employeeId,

                  assignedEmployeeName:
                    employeeName,

                  walletAddress:
                    employeeWallet,

                  status:
                    "Active",

                  demoAssignment:
                    true,

                  assignmentTx:
                    demoAssignmentTx,
                }
              : asset
          )
        );

        setEmployees((prev) =>
          prev.map((employee) =>
            String(employee.id) ===
              String(employeeId) ||
            String(
              employee.employeeId
            ) ===
              String(employeeId)
              ? {
                  ...employee,

                  assignedAssetsCount:
                    Number(
                      employee.assignedAssetsCount ||
                        0
                    ) + 1,
                }
              : employee
          )
        );

        const demoTransaction = {
          id: Date.now(),

          txHash:
            demoAssignmentTx,

          transactionHash:
            demoAssignmentTx,

          event:
            "Asset Assigned",

          type:
            "ASSET_ASSIGNMENT",

          assetId,

          employeeId,

          employeeName,

          status:
            "Demo",

          demo: true,

          createdAt:
            new Date()
              .toISOString()
              .replace("T", " ")
              .slice(0, 19),
        };

        setTransactions((prev) => [
          demoTransaction,
          ...prev,
        ]);

        showToast(
          `Demo assignment: ${assetId} → ${employeeName}`,
          "info"
        );

        return {
          success: true,

          demo: true,

          transaction:
            demoTransaction,
        };
      }
    } catch (error) {
      console.error(
        "Asset assignment failed:",
        error
      );

      showToast(
        "Unable to assign asset.",
        "error"
      );

      throw error;
    }
  };

  // =========================================================
  // ACCESS REQUEST
  // =========================================================

  const submitAccessRequest = async (
    data
  ) => {
    try {
      const newRequest =
        await apiService.submitAccessRequest(
          data
        );

      setAccessRequests((prev) => [
        newRequest,
        ...prev,
      ]);

      showToast(
        "Access request submitted successfully.",
        "success"
      );

      return newRequest;
    } catch (error) {
      console.error(
        "Access request failed:",
        error
      );

      showToast(
        "Failed to submit access request.",
        "error"
      );

      throw error;
    }
  };

  // =========================================================
  // REVIEW ACCESS REQUEST
  // =========================================================

  const reviewAccessRequest = async (
    requestId,
    status,
    reviewerName
  ) => {
    try {
      await apiService.reviewAccessRequest(
        requestId,
        status,
        reviewerName
      );

      setAccessRequests((prev) =>
        prev.map((request) =>
          request.id === requestId
            ? {
                ...request,
                status,

                reviewedAt:
                  new Date()
                    .toISOString()
                    .replace("T", " ")
                    .slice(
                      0,
                      16
                    ),

                reviewedBy:
                  reviewerName,
              }
            : request
        )
      );

      try {
        const updatedTransactions =
          await apiService.getTransactions();

        setTransactions(
          Array.isArray(
            updatedTransactions
          )
            ? updatedTransactions
            : []
        );
      } catch (error) {
        console.warn(
          "Could not refresh transactions:",
          error
        );
      }

      setAuditSummary((prev) => ({
        ...prev,
        accessReviews:
          Number(
            prev.accessReviews || 0
          ) + 1,
      }));

      showToast(
        `Access request ${requestId} was ${String(
          status
        ).toLowerCase()}.`,
        "info"
      );
    } catch (error) {
      console.error(
        "Review access request failed:",
        error
      );

      showToast(
        "Failed to update access request.",
        "error"
      );

      throw error;
    }
  };

  // =========================================================
  // RESOLVE ALERT
  // =========================================================

  const resolveAlert = async (
    alertId
  ) => {
    try {
      await apiService.resolveAlert(
        alertId
      );

      setAuditLogs((prev) =>
        prev.map((log) =>
          log.id === alertId
            ? {
                ...log,
                status: "Resolved",
              }
            : log
        )
      );

      setAuditSummary((prev) => ({
        ...prev,

        openInvestigations:
          Math.max(
            0,
            Number(
              prev.openInvestigations ||
                0
            ) - 1
          ),
      }));

      showToast(
        `Security alert ${alertId} resolved and logged.`,
        "success"
      );
    } catch (error) {
      console.error(
        "Resolve alert failed:",
        error
      );

      showToast(
        "Failed to resolve alert.",
        "error"
      );

      throw error;
    }
  };

  // =========================================================
  // UPDATE ROLE PERMISSIONS
  // =========================================================

  const updateRolePermissions = async (
    roleId,
    permissions
  ) => {
    try {
      await apiService.updateRolePermissions(
        roleId,
        permissions
      );

      setRoles((prev) =>
        prev.map((role) =>
          role.id === roleId
            ? {
                ...role,
                permissions,
              }
            : role
        )
      );

      showToast(
        `Permissions updated for role ${roleId}.`,
        "success"
      );
    } catch (error) {
      console.error(
        "Role permission update failed:",
        error
      );

      showToast(
        "Failed to update permissions.",
        "error"
      );

      throw error;
    }
  };

  // =========================================================
  // VERIFY IDENTITY
  // =========================================================

  const verifyIdentity = async (
    query
  ) => {
    return await verifyDIDRecord(
      query,
      employees
    );
  };

  // =========================================================
  // RESET DEMO DATA
  // =========================================================

  const resetAllDemoData = async () => {
    try {
      if (
        typeof apiService.resetToDefaults ===
        "function"
      ) {
        await apiService.resetToDefaults();
      }

      await loadAllData();

      showToast(
        "Demo data reset successfully.",
        "success"
      );
    } catch (error) {
      console.error(
        "Reset failed:",
        error
      );

      showToast(
        "Failed to reset demo data.",
        "error"
      );
    }
  };

  // =========================================================
  // REFRESH
  // =========================================================

  const refreshData = async () => {
    await loadAllData();
  };

  // =========================================================
  // CONTEXT VALUE
  // =========================================================

  const value = {
    employees,
    assets,
    transactions,
    roles,
    auditLogs,
    auditSummary,
    accessRequests,

    isLoading,
    toastMessage,

    loadAllData,
    refreshData,

    createEmployee,
    updateEmployeeStatus,

    mintNFT,
    assignAsset,

    submitAccessRequest,
    reviewAccessRequest,

    resolveAlert,
    updateRolePermissions,

    verifyIdentity,

    resetAllDemoData,

    showToast,
  };

  return (
    <BlockchainContext.Provider
      value={value}
    >
      {children}
    </BlockchainContext.Provider>
  );
};

// =========================================================
// HOOK
// =========================================================

export const useBlockchain = () => {
  const context =
    useContext(BlockchainContext);

  if (!context) {
    throw new Error(
      "useBlockchain must be used inside BlockchainProvider."
    );
  }

  return context;
};

export default BlockchainContext;
