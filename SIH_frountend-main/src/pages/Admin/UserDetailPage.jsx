import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Fingerprint, Shield, Wallet, Cpu, Calendar, CheckCircle2, Copy } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { DIDBadge } from "../../components/UI/DIDBadge";
import { AssetCard } from "../../components/UI/AssetCard";

export const UserDetailPage = () => {
  const { id } = useParams();
  const { employees, assets } = useBlockchain();

  const employee = employees.find((e) => e.id === id || e.did === id);
  const employeeAssets = assets.filter((a) => a.assignedTo === id);

  if (!employee) {
    return (
      <div className="text-center py-16">
        <h2 className="text-lg font-bold text-slate-800">Employee Not Found</h2>
        <p className="text-xs text-slate-500 mt-1">No employee matching ID {id} was found.</p>
        <Link to="/admin/users" className="mt-4 inline-block text-xs font-semibold text-indigo-600 hover:underline">
          ← Back to Users
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <Link
        to="/admin/users"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to User List</span>
      </Link>

      {/* Main Profile Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <img
              src={employee.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
              alt={employee.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-slate-200"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">{employee.name}</h2>
                <StatusBadge status={employee.status} />
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {employee.designation} • {employee.department}
              </p>
              <span className="inline-block font-mono text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded mt-1">
                ID: {employee.id}
              </span>
            </div>
          </div>

          <div className="text-right text-xs">
            <span className="text-slate-400 block">System Role</span>
            <span className="font-bold text-indigo-700 uppercase">{employee.role}</span>
          </div>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 text-xs">
          <div className="space-y-4">
            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px] block mb-1">
                Decentralized Identifier (W3C DID)
              </span>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-xs text-indigo-700 break-all select-all flex items-center justify-between">
                <span>{employee.did}</span>
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px] block mb-1">
                Linked Wallet Address
              </span>
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 font-mono text-xs text-slate-800 break-all select-all">
                {employee.walletAddress}
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px] block mb-1">
                Cryptographic Document Hash (SHA-256)
              </span>
              <div className="p-2.5 bg-slate-900 text-emerald-400 rounded-lg font-mono text-[11px] break-all">
                {employee.documentHash}
              </div>
            </div>
          </div>

          <div className="space-y-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Identity Attributes</h4>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-200/60">
              <span className="text-slate-500">Corporate Email</span>
              <span className="font-semibold text-slate-800">{employee.email}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-200/60">
              <span className="text-slate-500">Onboarding Date</span>
              <span className="font-semibold text-slate-800">{employee.joiningDate}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-200/60">
              <span className="text-slate-500">Assigned Digital Assets</span>
              <span className="font-bold text-indigo-600">{employeeAssets.length} Assets</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-slate-500">Blockchain Validation</span>
              <span className="text-emerald-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Valid & Confirmed
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Assigned Assets */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900">Assigned Hardware & Digital Tokens</h3>
        {employeeAssets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {employeeAssets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-white rounded-xl border border-dashed border-slate-300 text-xs text-slate-500">
            No physical or digital assets currently assigned to this employee.
          </div>
        )}
      </div>
    </div>
  );
};
