import React from "react";
import { DIDVerificationPanel } from "../../components/Verification/DIDVerificationPanel";

export const ManagerVerifyPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Verify Department Identity</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Verify employee W3C DID cryptographic credentials before authorizing physical lab access or equipment transfers.
        </p>
      </div>

      <DIDVerificationPanel defaultQuery="BEL0123" />
    </div>
  );
};
