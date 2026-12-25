export const initialAccessRequests = [
  {
    id: "REQ-1001",
    employeeId: "BEL0123",
    employeeName: "Satyaa Prakash",
    department: "Engineering",
    requestedResource: "BEL Secure Lab Hardware Access (Lab B-4)",
    resourceType: "Physical Access",
    reason: "Required for High-Speed Digital Signal Processing testing on Radar rig.",
    status: "Pending",
    submittedAt: "2024-08-29 15:30",
    priority: "High"
  },
  {
    id: "REQ-1002",
    employeeId: "BEL0124",
    employeeName: "Rohit Sharma",
    department: "Engineering",
    requestedResource: "Kubernetes Cluster Production Read-Only Role",
    resourceType: "Cloud Credential",
    reason: "Deploying telemetry observability probes for BEL Core Network.",
    status: "Pending",
    submittedAt: "2024-08-29 14:10",
    priority: "Medium"
  },
  {
    id: "REQ-1003",
    employeeId: "BEL0125",
    employeeName: "Neha Singh",
    department: "Engineering",
    requestedResource: "Figma Enterprise Design System Repository",
    resourceType: "Software License",
    reason: "Design tokens synchronization with BEL Tailwind Component Library.",
    status: "Pending",
    submittedAt: "2024-08-29 11:45",
    priority: "Low"
  },
  {
    id: "REQ-1004",
    employeeId: "BEL0234",
    employeeName: "Priyanshu Gupta",
    department: "Operations",
    requestedResource: "BEL Secure Gateway SSH Bastion Access",
    resourceType: "Infrastructure",
    reason: "Routine quarterly firmware vulnerability audit on edge nodes.",
    status: "Approved",
    submittedAt: "2024-08-28 09:15",
    reviewedAt: "2024-08-28 11:20",
    reviewedBy: "Vikramaditya Rao (Manager)",
    priority: "High"
  },
  {
    id: "REQ-1005",
    employeeId: "BEL0126",
    employeeName: "Aman Verma",
    department: "Cybersecurity",
    requestedResource: "HSM Master Key Signing Access",
    resourceType: "Cryptographic Role",
    reason: "Unspecified batch signing tests.",
    status: "Rejected",
    submittedAt: "2024-08-27 16:00",
    reviewedAt: "2024-08-27 16:45",
    reviewedBy: "Rajeshwar Nair (Admin)",
    priority: "Critical"
  }
];
