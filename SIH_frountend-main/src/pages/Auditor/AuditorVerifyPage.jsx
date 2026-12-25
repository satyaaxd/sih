import React from "react";
import { DIDVerificationPanel } from "../../components/Verification/DIDVerificationPanel";

export const AuditorVerifyPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Decentralized Identity Cryptographic Verification</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Verify employee W3C DIDs, signature credentials, and cryptographic merkle tree proofs against the BEL blockchain.
        </p>
      </div>

      <DIDVerificationPanel defaultQuery="did:securechain:466a1e4e9b72a4c18f0e52b610c3d9a1" />
    </div>
  );
};
