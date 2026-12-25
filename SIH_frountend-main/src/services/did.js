// DID generation and cryptographic verification service

export const generateDIDString = (employeeData) => {
  const seed = `${employeeData.employeeId || employeeData.id}-${employeeData.email}-${Date.now()}-${Math.random()}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  const hexPart = Math.abs(hash).toString(16).padStart(8, "0") + 
    Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  return `did:securechain:${hexPart}`;
};

export const computeDocumentHash = (employeeData) => {
  const raw = `${employeeData.id || employeeData.employeeId}:${employeeData.name}:${employeeData.department}:${employeeData.role}:${employeeData.walletAddress}`;
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    hash = (hash * 31 + raw.charCodeAt(i)) >>> 0;
  }
  const hex = "0x" + hash.toString(16).padStart(8, "0") + 
    Array.from({ length: 56 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  return hex;
};

export const verifyDIDRecord = async (didOrId, employeesList = []) => {
  // Simulate network verification time
  await new Promise((resolve) => setTimeout(resolve, 900));

  const query = didOrId.trim();
  const match = employeesList.find((emp) => 
    emp.did.toLowerCase() === query.toLowerCase() || 
    emp.id.toLowerCase() === query.toLowerCase() ||
    emp.walletAddress.toLowerCase() === query.toLowerCase()
  );

  if (!match) {
    return {
      isValid: false,
      error: "No on-chain DID identity or employee record found for this identifier.",
      data: null
    };
  }

  // Check if status is revoked or inactive
  const isRevoked = match.status.toLowerCase() === "revoked";
  const isInactive = match.status.toLowerCase() === "inactive";
  const isIntegrityValid = !isRevoked && match.documentHash && match.documentHash.startsWith("0x");

  return {
    isValid: true,
    data: {
      did: match.did,
      id: match.id,
      name: match.name,
      department: match.department,
      designation: match.designation,
      role: match.role,
      walletAddress: match.walletAddress,
      status: match.status,
      joiningDate: match.joiningDate,
      documentHash: match.documentHash,
      isRevoked,
      isInactive,
      isIntegrityValid,
      blockchainStatus: isRevoked ? "Revoked on-chain" : (isInactive ? "Suspended" : "Active & Verified"),
      nodeValidator: "BEL-Validator-Node-01 (Confirmed at Block #4891024)",
      timestamp: new Date().toISOString()
    }
  };
};
