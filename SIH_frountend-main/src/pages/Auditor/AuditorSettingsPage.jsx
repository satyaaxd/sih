import React from "react";
import { Settings, Shield, User, Key, Check } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export const AuditorSettingsPage = () => {
  const { currentUser, walletAddress } = useAuth();

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Auditor Identity & Verification Scope</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Compliance authority key configuration for auditing BEL enterprise decentralized identities.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Auditor Authority Credentials</h3>

        <div className="space-y-3 text-xs">
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Lead Auditor</span>
            <span className="font-semibold text-slate-800">{currentUser?.name || "Sunita Deshmukh"}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Department</span>
            <span className="font-semibold text-slate-800">Audit & Compliance</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Auditor Wallet</span>
            <span className="font-mono text-slate-800">{walletAddress || "0x9965507D1a55bcC2695C58ba16FB37d819B0A4df"}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Auditor DID</span>
            <span className="font-mono text-slate-800">did:securechain:a9947812bc8812fa440129bc3378aa10</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-slate-500">Access Level</span>
            <span className="text-orange-600 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Full Read & Cryptographic Verification Access
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
