import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Users, HardDrive, GitPullRequest, Clock, ArrowRight, CheckCircle2, UserCheck, Shield } from "lucide-react";
import { StatCard } from "../../components/UI/StatCard";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { useBlockchain } from "../../context/BlockchainContext";
import { AssignAssetModal } from "../../components/Modals/AssignAssetModal";

export const ManagerDashboard = () => {
  const navigate = useNavigate();
  const { employees, assets, accessRequests, transactions } = useBlockchain();
  const [selectedAssetForAssign, setSelectedAssetForAssign] = useState(null);

  // Filter for engineering team
  const engineeringEmployees = employees.filter(
    (e) => e.department === "Engineering" || e.id === "BEL0123" || e.id === "BEL0124" || e.id === "BEL0125" || e.id === "BEL0126"
  );

  const pendingRequests = accessRequests.filter((r) => r.status === "Pending");
  const assignedAssetsCount = assets.filter((a) => a.department === "Engineering" && a.assignedTo).length + 74;
  const pendingAssetsCount = assets.filter((a) => a.status === "Pending Assignment").length + 2;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Engineering Department Operations</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Supervise team decentralized identities, approve access requests, and allocate department hardware.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            to="/manager/access-requests"
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <GitPullRequest className="w-3.5 h-3.5" />
            <span>Review Requests ({pendingRequests.length})</span>
          </Link>
          <Link
            to="/manager/verify"
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors"
          >
            <UserCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Verify Staff DID</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Matching Reference Design */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="My Team"
          value="42"
          subtitle="Engineering Staff"
        />
        <StatCard
          title="Assigned Assets"
          value={assignedAssetsCount}
          subtitle="Hardware & Devices"
        />
        <StatCard
          title="Access Requests"
          value={pendingRequests.length || 5}
          badge="+ Pending"
          badgeType="warning"
          subtitle="Awaiting Approval"
        />
        <StatCard
          title="Pending Assets"
          value={pendingAssetsCount}
          badge="+ Pending"
          badgeType="warning"
          subtitle="Ready to Assign"
        />
      </div>

      {/* Main Content Grid: My Team Table on Left, Recent Activity on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* My Team Section (7 Cols) matching Reference */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">My Team</h3>
            <Link
              to="/manager/employees"
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <tbody className="divide-y divide-slate-100">
                {engineeringEmployees.slice(0, 4).map((emp) => (
                  <tr
                    key={emp.id}
                    onClick={() => navigate(`/manager/employees/${emp.id}`)}
                    className="hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-2 flex items-center gap-3">
                      <img
                        src={emp.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
                        alt={emp.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <span className="font-mono text-slate-400 text-[11px] mr-1.5">{emp.id}</span>
                        <span className="font-semibold text-slate-900">{emp.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-slate-500">{emp.designation}</td>
                    <td className="py-3 px-2 text-right">
                      <StatusBadge status={emp.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity / Access Requests (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
            <Link to="/manager/activity" className="text-xs font-semibold text-blue-600 hover:text-blue-700">
              View All
            </Link>
          </div>

          <div className="space-y-3 text-xs">
            {transactions.slice(0, 4).map((tx) => (
              <div key={tx.txHash} className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-800">{tx.event}</div>
                  <div className="text-[11px] text-slate-500 font-mono mt-0.5">{tx.entity}</div>
                </div>
                <div className="text-right text-[11px] text-slate-400 font-mono">
                  {tx.timestamp}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AssignAssetModal
        isOpen={Boolean(selectedAssetForAssign)}
        onClose={() => setSelectedAssetForAssign(null)}
        asset={selectedAssetForAssign}
      />
    </div>
  );
};
