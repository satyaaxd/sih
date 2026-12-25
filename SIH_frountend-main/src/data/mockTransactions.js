export const initialTransactions = [
  {
    txHash: "0xF39Fd6e51aad88F6F4ce6aB8827279cffFb92266a1b2c3d4e5f6a7b8c9d0e1f2",
    shortHash: "0xF39F...2266",
    blockNumber: 4891024,
    event: "DID Created",
    entity: "BEL0234 (Priyanshu Gupta)",
    from: "0x976EA74026E726554dB657fA54763abd0C3a0aa9", // Admin
    to: "0x23618e81E3f5cdF7f54C3d65f7FBc0aBf5B21E8f", // Priyanshu
    timestamp: "2 mins ago",
    rawTimestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    status: "Confirmed",
    gasUsed: "42,180 Gwei",
    category: "Identity"
  },
  {
    txHash: "0x8a3a2b1c4e9f7d01823456789abcdef0123456789abcdef0123456789abcdef0",
    shortHash: "0x8a3A...1132",
    blockNumber: 4891019,
    event: "NFT Minted",
    entity: "BEL-LAP-092 (Secure Laptop Pro)",
    from: "0x976EA74026E726554dB657fA54763abd0C3a0aa9", // Admin
    to: "0x3F91A39b695C6Cd28A613768bF2450c26f634fA5", // Contract
    timestamp: "15 mins ago",
    rawTimestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    status: "Confirmed",
    gasUsed: "128,450 Gwei",
    category: "Asset"
  },
  {
    txHash: "0x91bc44fa0012e87901abcdef7766554433221100fedcba9876543210abcdef12",
    shortHash: "0x91bc...ef12",
    blockNumber: 4891010,
    event: "Asset Assigned",
    entity: "BEL-SRV-002 → BEL0234",
    from: "0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65", // Manager
    to: "0x23618e81E3f5cdF7f54C3d65f7FBc0aBf5B21E8f", // Priyanshu
    timestamp: "30 mins ago",
    rawTimestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    status: "Confirmed",
    gasUsed: "64,200 Gwei",
    category: "Asset"
  },
  {
    txHash: "0x778899aabbccddeeff00112233445566778899aabbccddeeff00112233445566",
    shortHash: "0x7788...5566",
    blockNumber: 4890980,
    event: "Role Updated",
    entity: "Manager → Employee (BEL0126)",
    from: "0x976EA74026E726554dB657fA54763abd0C3a0aa9", // Admin
    to: "0x90F79bf6EB2c4f870365E785982E1f101E93b906", // Aman
    timestamp: "1 hr ago",
    rawTimestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    status: "Confirmed",
    gasUsed: "31,900 Gwei",
    category: "Access"
  },
  {
    txHash: "0xaa112233445566778899aabbccddeeff00112233445566778899aabbccddeeff",
    shortHash: "0xaa11...eeff",
    blockNumber: 4890945,
    event: "Access Request Approved",
    entity: "BEL0234 (Cyber Lab Access)",
    from: "0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65", // Manager
    to: "0x23618e81E3f5cdF7f54C3d65f7FBc0aBf5B21E8f",
    timestamp: "2 hrs ago",
    rawTimestamp: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
    status: "Confirmed",
    gasUsed: "48,320 Gwei",
    category: "Access"
  },
  {
    txHash: "0xbb2233445566778899aabbccddeeff00112233445566778899aabbccddeeff11",
    shortHash: "0xbb22...ff11",
    blockNumber: 4890900,
    event: "DID Verified",
    entity: "did:securechain:466a1e4e... (BEL0123)",
    from: "0x9965507D1a55bcC2695C58ba16FB37d819B0A4df", // Auditor
    to: "0x3F91A39b695C6Cd28A613768bF2450c26f634fA5",
    timestamp: "4 hrs ago",
    rawTimestamp: new Date(Date.now() - 240 * 60 * 1000).toISOString(),
    status: "Confirmed",
    gasUsed: "21,050 Gwei",
    category: "Audit"
  }
];
