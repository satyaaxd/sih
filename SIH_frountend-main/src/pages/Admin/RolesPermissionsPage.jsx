import React, { useState } from "react";
import { KeyRound, Shield, Check, X, Users, AlertCircle, Save } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";

export const RolesPermissionsPage = () => {
  const { roles, updateRolePermissions } = useBlockchain();
  const [selectedRole, setSelectedRole] = useState("ADMIN");

  const activeRoleData = roles.find((r) => r.id === selectedRole) || roles[0];

  const handleTogglePermission = (permId) => {
    if (!activeRoleData) return;
    const updatedPerms = activeRoleData.permissions.map((p) =>
      p.id === permId ? { ...p, granted: !p.granted } : p
    );
    updateRolePermissions(selectedRole, updatedPerms);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Role-Based Access Control (RBAC) Matrix</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure on-chain smart contract execution permissions and role separation policies.
        </p>
      </div>

      {/* Role Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {roles.map((r) => {
          const isSelected = selectedRole === r.id;
          return (
            <div
              key={r.id}
              onClick={() => setSelectedRole(r.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? "bg-indigo-50/50 border-indigo-600 ring-2 ring-indigo-600/20 shadow-xs"
                  : "bg-white border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded ${r.bgLight}`}>
                  {r.id}
                </span>
                <span className="text-[11px] text-slate-400 font-mono">{r.assignedCount} Users</span>
              </div>
              <h3 className="font-bold text-slate-900 text-sm">{r.title}</h3>
              <p className="text-xs text-slate-500 line-clamp-2 mt-1">{r.description}</p>
            </div>
          );
        })}
      </div>

      {/* Permission Matrix Table */}
      {activeRoleData && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                Permissions for Role: <span className="text-indigo-600">{activeRoleData.title}</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Toggle permissions to update smart contract modifier policies.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500 bg-white px-2.5 py-1 rounded border border-slate-200">
              Role ID: {activeRoleData.id}
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {activeRoleData.permissions.map((perm) => (
              <div
                key={perm.id}
                className="px-6 py-3.5 flex items-center justify-between hover:bg-slate-50/50 transition-colors"
              >
                <div>
                  <div className="font-semibold text-slate-800 text-xs">{perm.name}</div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">AUTH_MODIFIER::{perm.id}</div>
                </div>

                <button
                  onClick={() => handleTogglePermission(perm.id)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                    perm.granted
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                      : "bg-slate-100 text-slate-400 border border-slate-200 hover:bg-slate-200 hover:text-slate-600"
                  }`}
                >
                  {perm.granted ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Granted</span>
                    </>
                  ) : (
                    <>
                      <X className="w-3.5 h-3.5 text-slate-400" />
                      <span>Denied</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
