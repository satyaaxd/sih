export const initialAuditLogs = [
  {
    id: "LOG-9801",
    timestamp: "2024-08-29 17:42:10 UTC",
    severity: "CRITICAL",
    category: "Integrity",
    title: "Data Integrity Mismatch",
    description: "Hash discrepancy detected during automated node sync for Employee record BEL0126.",
    status: "Investigating",
    actor: "Node Validator #03",
    actionTaken: "Flagged for manual cryptographic verification"
  },
  {
    id: "LOG-9802",
    timestamp: "2024-08-29 16:15:33 UTC",
    severity: "HIGH",
    category: "Access",
    title: "Unauthorized Access Attempt",
    description: "Unregistered wallet 0x4B20...910a attempted call to mintNFT on BEL Hardware Contract.",
    status: "Blocked",
    actor: "0x4B20993bc8012...",
    actionTaken: "Reverted by Smart Contract RBAC modifier"
  },
  {
    id: "LOG-9803",
    timestamp: "2024-08-29 14:02:18 UTC",
    severity: "MEDIUM",
    category: "DID",
    title: "Revoked DID Access Attempt",
    description: "Employee BEL0126 attempted gateway authentication with revoked DID credential.",
    status: "Logged",
    actor: "did:securechain:c912...",
    actionTaken: "Authentication refused at BEL Secure Gateway"
  },
  {
    id: "LOG-9804",
    timestamp: "2024-08-29 11:20:05 UTC",
    severity: "MEDIUM",
    category: "Asset",
    title: "Asset Transfer Flagged",
    description: "Out-of-department transfer requested for BEL-DEV-055 without secondary approval.",
    status: "Pending Review",
    actor: "0x15d34AAf...",
    actionTaken: "Transfer held in escrow pending Manager multi-sig"
  }
];

export const initialAuditSummary = {
  employeesVerified: 241,
  assetsVerified: 532,
  accessReviews: 18,
  openInvestigations: 2
};
