import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Fingerprint,
  Cpu,
  Clock,
  ArrowRight,
  Plus,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Layers
} from "lucide-react";
import { StatCard } from "../../components/UI/StatCard";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { DIDBadge } from "../../components/UI/DIDBadge";
import { useBlockchain } from "../../context/BlockchainContext";
import { AddEmployeeModal } from "../../components/Modals/AddEmployeeModal";
import { MintNFTModal } from "../../components/Modals/MintNFTModal";
import { TxDetailModal } from "../../components/Modals/TxDetailModal";

export const AdminDashboard = () => {
  const { employees, assets, transactions, accessRequests } = useBlockchain();

  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [isMintNFTOpen, setIsMintNFTOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);

  const totalUsers = 240 + employees.length;
  const activeDIDs = 236 + employees.filter((e) => e.status !== "Revoked" && e.status !== "Inactive").length;
  const totalAssetsCount = 526 + assets.length;
  const pendingActionsCount = accessRequests.filter((r) => r.status === "Pending").length + 7;

  return (
    <div className="space-y-6">
      {/* Top Banner with Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="text-lg font-bold text-slate-900">System Administration Console</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage decentralized credentials, mint digital asset NFTs, and supervise BEL ledger state.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsAddEmployeeOpen(true)}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Onboard Employee</span>
          </button>
          <button
            onClick={() => setIsMintNFTOpen(true)}
            className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Mint NFT</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Matching Exact Reference */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={totalUsers}
          subtitle="Across 5 BEL Departments"
        />
        <StatCard
          title="Active DIDs"
          value={activeDIDs}
          subtitle="On-Chain Verified"
        />
        <StatCard
          title="Total Assets"
          value={totalAssetsCount}
          subtitle="ERC-721/1155 Tokenized"
        />
        <StatCard
          title="Pending Actions"
          value={pendingActionsCount}
          badge="Requires Action"
          badgeType="warning"
          subtitle="Onboarding & Reviews"
        />
      </div>

      {/* Main Grid: Left Activity Stream, Right DID Status & System Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Recent Activity (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
            <Link
              to="/admin/audit"
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {transactions.slice(0, 5).map((tx) => (
              <div
                key={tx.txHash}
                onClick={() => setSelectedTx(tx)}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50/70 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 transition-all cursor-pointer text-xs"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
  String(tx.event || "").includes("DID")
    ? "bg-emerald-100 text-emerald-700"
    : String(tx.event || "").includes("Minted")
    ? "bg-purple-100 text-purple-700"
    : String(tx.event || "").includes("Assigned")
    ? "bg-blue-100 text-blue-700"
    : "bg-amber-100 text-amber-700"
}`}
                  >
                    {String(tx.event || "").includes("DID") ? "🆔" : String(tx.event || "").includes("Minted") ? "💎" : "📦"}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{tx.event}</div>
                    <div className="text-slate-500 font-mono text-[11px] mt-0.5">{tx.entity}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-slate-400 font-mono text-[11px]">{tx.timestamp}</div>
                  <div className="text-indigo-600 text-[10px] font-mono mt-0.5">{tx.shortHash}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: DID Status & System Overview (5 Cols) (NO PIE CHART) */}
        <div className="lg:col-span-5 space-y-6">
          {/* DID Status Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">DID Status</h3>
              <Link to="/admin/dids" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
                Manage
              </Link>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100">
                <span className="font-medium text-emerald-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Active DIDs
                </span>
                <span className="font-mono font-bold text-emerald-800 text-sm">241</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-rose-50/60 border border-rose-100">
                <span className="font-medium text-rose-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  Revoked
                </span>
                <span className="font-mono font-bold text-rose-800 text-sm">3</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="font-medium text-slate-700 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-slate-400" />
                  Inactive / Suspended
                </span>
                <span className="font-mono font-bold text-slate-800 text-sm">1</span>
              </div>
            </div>
          </div>

          {/* System Overview (NO PIE CHART) */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900 pb-3 mb-3 border-b border-slate-100">
              System Overview
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="text-slate-400 text-[11px]">Departments</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">5</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="text-slate-400 text-[11px]">Managers</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">8</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="text-slate-400 text-[11px]">Auditors</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">3</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="text-slate-400 text-[11px]">Active Wallets</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">238</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddEmployeeModal
        isOpen={isAddEmployeeOpen}
        onClose={() => setIsAddEmployeeOpen(false)}
      />
      <MintNFTModal
        isOpen={isMintNFTOpen}
        onClose={() => setIsMintNFTOpen(false)}
      />
      <TxDetailModal
        isOpen={Boolean(selectedTx)}
        onClose={() => setSelectedTx(null)}
        transaction={selectedTx}
      />
    </div>
  );
};
