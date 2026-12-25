import React from "react";
import { Settings, Shield, User, Bell, Check } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export const ManagerSettingsPage = () => {
  const { currentUser, walletAddress } = useAuth();

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Manager Profile & Department Settings</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Manage notification routing, signing key bindings, and delegation rules for Engineering.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Department Authority Details</h3>

        <div className="space-y-3 text-xs">
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Manager Name</span>
            <span className="font-semibold text-slate-800">{currentUser?.name || "Vikramaditya Rao"}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Department</span>
            <span className="font-semibold text-slate-800">Engineering</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Authorized Wallet Address</span>
            <span className="font-mono text-slate-800">{walletAddress || "0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65"}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Approval Threshold</span>
            <span className="font-semibold text-slate-800">Single Signer (Up to Level-3 Resources)</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-slate-500">Status</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Active & Authorized
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
