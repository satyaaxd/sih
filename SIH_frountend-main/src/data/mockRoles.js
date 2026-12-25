export const initialRoles = [
  {
    id: "ADMIN",
    title: "Admin",
    subtitle: "System Administrator",
    badgeColor: "purple",
    colorHex: "#7C3AED",
    bgLight: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    description: "Manage system, users, roles and assets",
    assignedCount: 2,
    permissions: [
      { id: "MANAGE_USERS", name: "Manage Users & Onboarding", granted: true },
      { id: "GENERATE_DID", name: "Generate & Revoke DIDs", granted: true },
      { id: "MANAGE_ROLES", name: "Configure Roles & Permissions", granted: true },
      { id: "MINT_NFTS", name: "Mint & Burn Asset NFTs", granted: true },
      { id: "ASSIGN_ASSETS", name: "Assign Hardware & Digital Assets", granted: true },
      { id: "VIEW_AUDIT_LOGS", name: "Full Audit Logs Access", granted: true },
      { id: "SYSTEM_SETTINGS", name: "Manage System Settings", granted: true }
    ]
  },
  {
    id: "MANAGER",
    title: "Manager",
    subtitle: "Department Operations",
    badgeColor: "blue",
    colorHex: "#2563EB",
    bgLight: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    description: "Manage team, assets and access requests",
    assignedCount: 8,
    permissions: [
      { id: "VIEW_TEAM", name: "View Department Employees", granted: true },
      { id: "ASSIGN_ASSETS", name: "Assign & Reallocate Department Assets", granted: true },
      { id: "APPROVE_ACCESS", name: "Approve / Reject Access Requests", granted: true },
      { id: "VERIFY_IDENTITY", name: "Verify Subordinate Identities", granted: true },
      { id: "MANAGE_USERS", name: "Manage Users & Onboarding", granted: false },
      { id: "MINT_NFTS", name: "Mint & Burn Asset NFTs", granted: false },
      { id: "MANAGE_ROLES", name: "Configure Roles & Permissions", granted: false }
    ]
  },
  {
    id: "EMPLOYEE",
    title: "Employee",
    subtitle: "Staff Member",
    badgeColor: "green",
    colorHex: "#16A34A",
    bgLight: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    description: "View your identity, assets and access",
    assignedCount: 232,
    permissions: [
      { id: "VIEW_PROFILE", name: "View Profile & W3C DID", granted: true },
      { id: "VIEW_ASSETS", name: "View Assigned Hardware & NFTs", granted: true },
      { id: "REQUEST_ACCESS", name: "Request System & Resource Access", granted: true },
      { id: "VIEW_ACTIVITY", name: "View Personal Activity Log", granted: true },
      { id: "MANAGE_USERS", name: "Manage Users & Onboarding", granted: false },
      { id: "MINT_NFTS", name: "Mint & Burn Asset NFTs", granted: false },
      { id: "MANAGE_ROLES", name: "Configure Roles & Permissions", granted: false }
    ]
  },
  {
    id: "AUDITOR",
    title: "Auditor",
    subtitle: "Compliance & Security",
    badgeColor: "orange",
    colorHex: "#EA580C",
    bgLight: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    description: "Audit records, verify identities and assets",
    assignedCount: 3,
    permissions: [
      { id: "VERIFY_DID", name: "Verify DID Cryptographic Signatures", granted: true },
      { id: "BLOCKCHAIN_EXPLORER", name: "Access Full Blockchain Explorer", granted: true },
      { id: "SECURITY_ALERTS", name: "Investigate Security & Tamper Alerts", granted: true },
      { id: "EXPORT_REPORTS", name: "Generate & Export Compliance Reports", granted: true },
      { id: "MANAGE_USERS", name: "Manage Users & Onboarding", granted: false },
      { id: "MINT_NFTS", name: "Mint & Burn Asset NFTs", granted: false },
      { id: "ASSIGN_ASSETS", name: "Assign & Reallocate Department Assets", granted: false }
    ]
  }
];
