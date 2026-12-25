import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Cpu, Shield, User, HardDrive, CheckCircle2, Copy, History, Sparkles } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { AssignAssetModal } from "../../components/Modals/AssignAssetModal";

export const AssetDetailPage = () => {
  const { id } = useParams();
  const { assets, employees } = useBlockchain();
  const [isAssignOpen, setIsAssignOpen] = useState(false);

  const asset = assets.find((a) => a.id === id || a.nftId === id);

  if (!asset) {
    return (
      <div className="text-center py-16">
        <h2 className="text-lg font-bold text-slate-800">Asset Not Found</h2>
        <p className="text-xs text-slate-500 mt-1">No asset matching ID {id} was found.</p>
        <Link to="/admin/assets" className="mt-4 inline-block text-xs font-semibold text-purple-600 hover:underline">
          ← Back to Assets
        </Link>
      </div>
    );
  }

  const assignedEmp = employees.find((e) => e.id === asset.assignedTo);

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <Link
        to="/admin/assets"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Asset Registry</span>
      </Link>

      {/* Main Asset Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-slate-900 overflow-hidden flex items-center justify-center">
              {asset.image ? (
                <img src={asset.image} alt={asset.name} className="w-full h-full object-cover" />
              ) : (
                <Cpu className="w-8 h-8 text-purple-400" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">{asset.name}</h2>
                <StatusBadge status={asset.status} />
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                <span className="font-mono font-bold text-indigo-600">{asset.id}</span>
                <span>•</span>
                <span>{asset.department} Department</span>
                <span>•</span>
                <span className="font-mono font-bold text-purple-600">NFT #{asset.nftId}</span>
              </div>
            </div>
          </div>

          <div>
            {!asset.assignedTo && (
              <button
                onClick={() => setIsAssignOpen(true)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
              >
                Assign to Employee
              </button>
            )}
          </div>
        </div>

        {/* Specifications & On-chain Token Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 text-xs">
          <div className="space-y-4">
            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px] block mb-1">
                Hardware Specifications & Provisioning
              </span>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-slate-800 leading-relaxed">
                {asset.specs || "BEL Standard Enterprise Specification."}
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px] block mb-1">
                Mint Transaction Hash
              </span>
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 font-mono text-xs text-slate-700 break-all select-all">
                {asset.mintTx}
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px] block mb-1">
                Smart Contract Address
              </span>
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 font-mono text-xs text-slate-500 break-all">
                {asset.contractAddress}
              </div>
            </div>
          </div>

          <div className="space-y-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Ownership & Allocation</h4>

            <div className="flex items-center justify-between py-1.5 border-b border-slate-200/60">
              <span className="text-slate-500">Token Standard</span>
              <span className="font-mono font-bold text-purple-700">{asset.tokenStandard || "ERC-721"}</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-slate-200/60">
              <span className="text-slate-500">Mint Date</span>
              <span className="font-semibold text-slate-800">{asset.mintDate}</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-slate-200/60">
              <span className="text-slate-500">Assigned Employee</span>
              <span className="font-bold text-indigo-700">
                {asset.assignedEmployeeName || "Unassigned"}
              </span>
            </div>

            {assignedEmp && (
              <div className="pt-2">
                <span className="text-slate-400 text-[11px] block mb-1">Employee DID</span>
                <span className="font-mono text-[11px] text-slate-700 bg-white p-1.5 rounded border border-slate-200 block truncate">
                  {assignedEmp.did}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <AssignAssetModal
        isOpen={isAssignOpen}
        onClose={() => setIsAssignOpen(false)}
        asset={asset}
      />
    </div>
  );
};
