import React from "react";
import { Settings, Shield, RefreshCw, Server, KeyRound, HardDrive, CheckCircle2 } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";

export const AdminSettingsPage = () => {
  const { resetAllDemoData } = useBlockchain();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">System & Blockchain Node Settings</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure validator node connections, smart contract addresses, and demo environment variables.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Node Information */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5">
            <Server className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-slate-900 text-sm">BEL Node Parameters</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Consensus Engine</span>
              <span className="font-semibold text-slate-800">IBFT 2.0 (Proof of Authority)</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Current Block Height</span>
              <span className="font-mono font-bold text-indigo-600">#4891024</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Block Time</span>
              <span className="font-semibold text-slate-800">2.0 seconds</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Gas Price</span>
              <span className="font-mono text-slate-800">0 Gwei (BEL Internal Network)</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-500">Validator Status</span>
              <span className="text-emerald-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Healthy (4 Nodes Active)
              </span>
            </div>
          </div>
        </div>

        {/* Smart Contracts */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-slate-900 text-sm">Deployed Smart Contracts</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-500 text-[11px] block mb-0.5">DID Registry Contract (W3C Standard)</span>
              <div className="font-mono text-[11px] bg-slate-50 p-2 rounded border border-slate-200 text-slate-700 truncate">
                0x71C569D7122eC82312b918BFA632598371302A09
              </div>
            </div>

            <div>
              <span className="text-slate-500 text-[11px] block mb-0.5">Asset Registry Contract (ERC-721/1155)</span>
              <div className="font-mono text-[11px] bg-slate-50 p-2 rounded border border-slate-200 text-slate-700 truncate">
                0x3F91A39b695C6Cd28A613768bF2450c26f634fA5
              </div>
            </div>

            <div>
              <span className="text-slate-500 text-[11px] block mb-0.5">RBAC & Access Control Contract</span>
              <div className="font-mono text-[11px] bg-slate-50 p-2 rounded border border-slate-200 text-slate-700 truncate">
                0x129BFA632598371302A0971C569D7122eC82312b
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Reset Zone */}
      <div className="bg-rose-50/70 rounded-xl border border-rose-200 p-6">
        <h3 className="text-sm font-bold text-rose-900">SIH Hackathon Presentation Controls</h3>
        <p className="text-xs text-rose-700 mt-1 mb-4">
          Reset all mock employees, minted NFT tokens, and access requests back to pristine default demo state for a fresh judge walkthrough.
        </p>
        <button
          onClick={resetAllDemoData}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors shadow-xs"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset All Mock Data to Default</span>
        </button>
      </div>
    </div>
  );
};
