import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Fingerprint,
  HardDrive,
  FolderLock,
  Activity,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Plus,
  ArrowRight,
  ExternalLink
} from "lucide-react";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { DIDBadge } from "../../components/UI/DIDBadge";
import { AssetCard } from "../../components/UI/AssetCard";
import { useBlockchain } from "../../context/BlockchainContext";
import { useAuth } from "../../context/AuthContext";
import { RequestAccessModal } from "../../components/Modals/RequestAccessModal";

export const EmployeeDashboard = () => {
  const { assets, transactions, accessRequests } = useBlockchain();
  const { currentUser, walletAddress } = useAuth();
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  // Satyaa Prakash's assigned assets
  const myAssets = assets.filter((a) => a.assignedTo === "BEL0123" || a.assignedTo === currentUser?.id);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Employee Decentralized Identity Portal</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Your self-sovereign enterprise identity, verified credentials, and hardware asset registry.
          </p>
        </div>
        <button
          onClick={() => setIsRequestModalOpen(true)}
          className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Request New Access</span>
        </button>
      </div>

      {/* Main Grid: My Identity & My Assets matching reference layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* MY IDENTITY Card (6 Cols) */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Fingerprint className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">My Identity</h3>
              </div>
              <Link
                to="/employee/identity"
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
              >
                <span>View</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Name</span>
                <span className="font-semibold text-slate-900">{currentUser?.name || "Satyaa Prakash"}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Employee ID</span>
                <span className="font-mono font-semibold text-slate-900">{currentUser?.id || "BEL0123"}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Department</span>
                <span className="font-medium text-slate-800">{currentUser?.department || "Engineering"}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Designation</span>
                <span className="text-slate-800">{currentUser?.designation || "Software Engineer"}</span>
              </div>

              <div className="py-1 border-b border-slate-100">
                <span className="text-slate-500 block mb-1">Decentralized ID (DID)</span>
                <DIDBadge did={currentUser?.did || "did:securechain:466a1e4e9b72a4c18f0e52b610c3d9a1"} />
              </div>

              <div className="py-1 border-b border-slate-100">
                <span className="text-slate-500 block mb-1">Wallet Address</span>
                <span className="font-mono text-[11px] text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                  {walletAddress || currentUser?.walletAddress || "0xF39Fd6e51aad88F6F4ce6aB8827279cffFb92266"}
                </span>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-500">Status</span>
                <StatusBadge status="Verified" />
              </div>
            </div>
          </div>
        </div>

        {/* MY ASSETS Card (6 Cols) */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">My Assets</h3>
              </div>
              <Link
                to="/employee/assets"
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {myAssets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {myAssets.slice(0, 2).map((asset) => (
                  <div
                    key={asset.id}
                    className="p-3 rounded-lg border border-slate-200 bg-slate-50/60 hover:bg-slate-100/80 transition-all flex flex-col justify-between"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <img
                        src={asset.image}
                        alt={asset.name}
                        className="w-12 h-12 rounded-lg object-cover border border-slate-200"
                      />
                      <div>
                        <div className="font-bold text-slate-900 text-xs">{asset.name.split(" ")[1] || asset.name}</div>
                        <div className="text-[11px] font-mono text-slate-500">{asset.id}</div>
                        <div className="text-[10px] font-mono text-purple-600 font-semibold">NFT #{asset.nftId}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-[11px]">
                      <span className="text-slate-400">Status</span>
                      <StatusBadge status={asset.status} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500">
                No hardware assets or credentials assigned yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lower Row: My Access / Role & My Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* MY ACCESS / ROLE (6 Cols) */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <FolderLock className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">My Access / Role</h3>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full uppercase">
              EMPLOYEE
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Assigned Permissions
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>View Profile & W3C Decentralized Identity</span>
              </div>
              <div className="flex items-center gap-2 text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>View Assigned Hardware & Tokenized Assets</span>
              </div>
              <div className="flex items-center gap-2 text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Submit Verifiable Resource Access Requests</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <XCircle className="w-4 h-4 text-slate-300 shrink-0" />
                <span>Manage Users & Employee Onboarding</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <XCircle className="w-4 h-4 text-slate-300 shrink-0" />
                <span>Mint New ERC-721 Hardware NFTs</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <XCircle className="w-4 h-4 text-slate-300 shrink-0" />
                <span>Modify Role RBAC Policies</span>
              </div>
            </div>
          </div>
        </div>

        {/* MY ACTIVITY (6 Cols) */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">My Activity</h3>
            </div>
            <Link to="/employee/activity" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">
              View All
            </Link>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <div className="font-semibold text-slate-800">NFT Assigned</div>
                <div className="text-[11px] text-slate-500 font-mono">BEL-LAP-001 (ThinkPad P14s)</div>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">2 days ago</span>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <div className="font-semibold text-slate-800">Access Approved</div>
                <div className="text-[11px] text-slate-500 font-mono">Lab B-4 High-Speed Testing</div>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">3 days ago</span>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <div className="font-semibold text-slate-800">DID Created & Verified</div>
                <div className="text-[11px] text-slate-500 font-mono">did:securechain:466a...</div>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">15 Mar 2024</span>
            </div>
          </div>
        </div>
      </div>

      <RequestAccessModal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
      />
    </div>
  );
};
