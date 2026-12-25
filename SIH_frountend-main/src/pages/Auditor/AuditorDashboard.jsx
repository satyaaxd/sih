import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  SearchCheck,
  Layers,
  AlertTriangle,
  FileCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Shield,
  Eye,
  Check
} from "lucide-react";
import { StatCard } from "../../components/UI/StatCard";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { useBlockchain } from "../../context/BlockchainContext";
import { DIDVerificationPanel } from "../../components/Verification/DIDVerificationPanel";
import { TxDetailModal } from "../../components/Modals/TxDetailModal";

export const AuditorDashboard = () => {
  const navigate = useNavigate();
  const { transactions, auditLogs, auditSummary, resolveAlert } = useBlockchain();
  const [selectedTx, setSelectedTx] = useState(null);

  const activeAlerts = auditLogs.filter((l) => l.status !== "Resolved");

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Compliance & Cryptographic Audit Console</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit Bharat Electronics Limited decentralized identities, verify merkle proofs, and resolve security alerts.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            to="/auditor/verify"
            className="px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <SearchCheck className="w-3.5 h-3.5" />
            <span>Verify DID Identity</span>
          </Link>
          <Link
            to="/auditor/blockchain"
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-orange-600" />
            <span>Blockchain Explorer</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Matching Reference Design */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Transactions"
          value="12,482"
          subtitle="Validated on BEL Chain"
        />
        <StatCard
          title="DID Events"
          value="245"
          subtitle="Identity Transactions"
        />
        <StatCard
          title="Asset Events"
          value="532"
          subtitle="NFT Mint & Transfers"
        />
        <StatCard
          title="Alerts"
          value={activeAlerts.length || 4}
          badge="Active Flags"
          badgeType="danger"
          subtitle="Require Investigation"
        />
      </div>

      {/* Live Verify Identity Section */}
      <DIDVerificationPanel defaultQuery="did:securechain:466a1e4e9b72a4c18f0e52b610c3d9a1" />

      {/* Lower Row: Recent Transactions on Left, Alerts & Audit Summary on Right (NO GRAPHS) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Transactions Table (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Recent Transactions</h3>
            <Link
              to="/auditor/blockchain"
              className="text-xs font-semibold text-orange-600 hover:text-orange-700 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3 text-xs">
            {transactions.slice(0, 5).map((tx) => (
              <div
                key={tx.txHash}
                onClick={() => setSelectedTx(tx)}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50/70 hover:bg-slate-100 border border-slate-100 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500" />
                  <div>
                    <div className="font-semibold text-slate-900">{tx.event}</div>
                    <div className="text-[11px] text-slate-500 font-mono mt-0.5">{tx.entity}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono text-orange-600 text-xs font-semibold">{tx.shortHash}</div>
                  <div className="text-slate-400 font-mono text-[11px] mt-0.5">{tx.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Recent Alerts & Audit Summary (5 Cols) (NO GRAPHS) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Recent Alerts Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Recent Alerts</h3>
              <Link to="/auditor/alerts" className="text-xs font-semibold text-orange-600 hover:text-orange-700">
                View All
              </Link>
            </div>

            <div className="space-y-2.5 text-xs">
              {auditLogs.slice(0, 3).map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 flex items-start justify-between gap-2"
                >
                  <div>
                    <div className="font-bold text-slate-900">{log.title}</div>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{log.description}</p>
                    <div className="text-[10px] font-mono text-slate-400 mt-1">{log.timestamp}</div>
                  </div>
                  {log.status !== "Resolved" ? (
                    <button
                      onClick={() => resolveAlert(log.id)}
                      className="px-2 py-1 bg-orange-50 hover:bg-orange-100 text-orange-700 rounded text-[10px] font-bold uppercase transition-colors shrink-0"
                    >
                      Resolve
                    </button>
                  ) : (
                    <span className="text-[10px] text-emerald-600 font-bold uppercase shrink-0">Resolved</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Audit Summary (NO GRAPHS - exact reference match) */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900 pb-3 mb-3 border-b border-slate-100">
              Audit Summary
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="text-slate-600">Employees Verified</span>
                <span className="font-bold text-slate-900 text-sm">{auditSummary.employeesVerified}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="text-slate-600">Assets Verified</span>
                <span className="font-bold text-slate-900 text-sm">{auditSummary.assetsVerified}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="text-slate-600">Access Reviews</span>
                <span className="font-bold text-slate-900 text-sm">{auditSummary.accessReviews}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="text-slate-600">Open Investigations</span>
                <span className="font-bold text-orange-600 text-sm">{auditSummary.openInvestigations}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TxDetailModal
        isOpen={Boolean(selectedTx)}
        onClose={() => setSelectedTx(null)}
        transaction={selectedTx}
      />
    </div>
  );
};
