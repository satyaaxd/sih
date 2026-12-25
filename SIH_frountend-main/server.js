// Lightweight mock Express server for SecureChain API demonstration
// In production, this connects to BEL EVM nodes, IPFS, and Oracle services.

import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock in-memory state
let validatorStatus = {
  nodeId: "BEL-Validator-Node-01",
  network: "BEL Enterprise Private Chain",
  blockHeight: 4891024,
  consensus: "IBFT 2.0 (PoA)",
  activePeers: 4,
  health: "OPTIMAL"
};

// Healthcheck & Node Status
app.get("/api/health", (req, res) => {
  res.json({ status: "UP", timestamp: new Date().toISOString(), validatorStatus });
});

// DID Resolution endpoint
app.get("/api/did/resolve/:did", (req, res) => {
  const { did } = req.params;
  res.json({
    did,
    status: "Verified",
    document: {
      "@context": ["https://www.w3.org/ns/did/v1", "https://w3id.org/security/suites/ed25519-2020/v1"],
      id: did,
      verificationMethod: [{
        id: `${did}#keys-1`,
        type: "Ed25519VerificationKey2020",
        controller: did,
        publicKeyMultibase: "z6MkpTHR8VNsBxYAAWHut2Geadd9jSwuBV8xRoAnwWsdvktH"
      }],
      authentication: [`${did}#keys-1`]
    },
    merkleProof: {
      root: "0x8fa9102c4b5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f",
      blockNumber: 4891024
    }
  });
});

if (process.env.NODE_ENV === "production") {
  app.use(express.static("dist"));
  app.get("*", (req, res) => {
    res.sendFile("dist/index.html", { root: "." });
  });
}

app.listen(PORT, () => {
  console.log(`[SecureChain Node] Mock API Server running on port ${PORT}`);
});
