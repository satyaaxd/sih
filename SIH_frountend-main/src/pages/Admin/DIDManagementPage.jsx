import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Fingerprint, CheckCircle2, XCircle, Search, ShieldCheck, ExternalLink, RefreshCw } from "lucide-react";
import { DataTable } from "../../components/UI/DataTable";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { DIDBadge } from "../../components/UI/DIDBadge";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";

export const DIDManagementPage = () => {
  const { employees, updateEmployeeStatus } = useBlockchain();
  const [search, setSearch] = useState("");

  const filtered = employees.filter(
    (e) =>
      e.did.toLowerCase().includes(search.toLowerCase()) ||
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.id.toLowerCase().includes(search.toLowerCase()) ||
      e.walletAddress.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      header: "Decentralized Identifier (DID)",
      render: (emp) => (
        <div>
          <DIDBadge did={emp.did} />
          <div className="text-[11px] font-mono text-slate-400 mt-1 truncate max-w-xs">
            Hash: {emp.documentHash.slice(0, 18)}...
          </div>
        </div>
      )
    },
    {
      header: "Employee & Role",
      render: (emp) => (
        <div>
          <div className="font-semibold text-slate-900 text-xs">{emp.name}</div>
          <div className="text-[11px] text-slate-500 font-mono">{emp.id} • {emp.role}</div>
        </div>
      )
    },
    {
      header: "Linked Wallet",
      render: (emp) => (
        <span className="font-mono text-xs text-slate-700 bg-slate-100 px-2 py-1 rounded">
          {emp.walletAddress.slice(0, 6)}...{emp.walletAddress.slice(-4)}
        </span>
      )
    },
    {
      header: "DID Status",
      render: (emp) => <StatusBadge status={emp.status} />
    },
    {
      header: "Actions",
      align: "right",
      render: (emp) => (
        <div className="flex items-center justify-end gap-2">
          {emp.status !== "Revoked" ? (
            <button
              onClick={() => updateEmployeeStatus(emp.id, "Revoked")}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded transition-colors"
            >
              Revoke
            </button>
          ) : (
            <button
              onClick={() => updateEmployeeStatus(emp.id, "Active")}
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded transition-colors"
            >
              Reactivate
            </button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Decentralized Identifier (DID) Registry</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Immutable on-chain registry of W3C DIDs mapped to BEL employee identities and cryptographic key pairs.
        </p>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search by DID string, employee name, ID or wallet address..."
        className="w-full sm:max-w-md"
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyField="id"
        emptyTitle="No DIDs Found"
        emptyDescription="No decentralized identifiers match your query."
      />
    </div>
  );
};
