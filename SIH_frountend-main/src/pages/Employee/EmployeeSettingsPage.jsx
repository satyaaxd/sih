import React from "react";
import { User, Wallet, Shield, Check } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export const EmployeeSettingsPage = () => {
  const { currentUser, walletAddress } = useAuth();

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Employee Account Settings</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          View linked cryptographic wallet credentials and identity recovery configuration.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Personal Identity Credentials</h3>

        <div className="space-y-3 text-xs">
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Full Name</span>
            <span className="font-semibold text-slate-800">{currentUser?.name || "Satyaa Prakash"}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Employee ID</span>
            <span className="font-mono text-slate-800">{currentUser?.id || "BEL0123"}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Department</span>
            <span className="font-semibold text-slate-800">{currentUser?.department || "Engineering"}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Linked MetaMask Wallet</span>
            <span className="font-mono text-slate-800">{walletAddress || "0xF39Fd6e51aad88F6F4ce6aB8827279cffFb92266"}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-slate-500">Credential Status</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> W3C Verified & Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
