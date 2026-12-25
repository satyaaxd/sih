import React, { useState } from "react";
import { AlertTriangle, Search, Filter, ShieldCheck, CheckCircle2, Check } from "lucide-react";
import { DataTable } from "../../components/UI/DataTable";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";

export const AlertsPage = () => {
  const { auditLogs, resolveAlert } = useBlockchain();
  const [search, setSearch] = useState("");

  const filtered = auditLogs.filter(
    (l) =>
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.description.toLowerCase().includes(search.toLowerCase()) ||
      l.id.toLowerCase().includes(search.toLowerCase()) ||
      l.actor.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      header: "Severity & ID",
      render: (l) => (
        <div>
          <span
            className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
              l.severity === "CRITICAL"
                ? "bg-rose-100 text-rose-800"
                : l.severity === "HIGH"
                ? "bg-orange-100 text-orange-800"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {l.severity}
          </span>
          <div className="font-mono text-slate-400 text-[10px] mt-0.5">{l.id}</div>
        </div>
      )
    },
    {
      header: "Alert Title & Description",
      render: (l) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{l.title}</div>
          <p className="text-xs text-slate-500 max-w-sm mt-0.5">{l.description}</p>
          <div className="text-[10px] font-mono text-slate-400 mt-1">Actor: {l.actor}</div>
        </div>
      )
    },
    {
      header: "Timestamp",
      render: (l) => <span className="font-mono text-xs text-slate-500">{l.timestamp}</span>
    },
    {
      header: "Status",
      render: (l) => <StatusBadge status={l.status} />
    },
    {
      header: "Action",
      align: "right",
      render: (l) => {
        if (l.status === "Resolved") {
          return <span className="text-emerald-600 font-semibold text-xs">Resolved ✓</span>;
        }

        return (
          <button
            onClick={() => resolveAlert(l.id)}
            className="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white rounded text-xs font-semibold shadow-2xs transition-colors"
          >
            Resolve
          </button>
        );
      }
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Security Alerts & Integrity Violations</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Real-time incident feed of cryptographic hash mismatches, unauthorized token minting attempts, and revoked access logs.
        </p>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search alerts by title, description, or actor..."
        className="w-full sm:max-w-md"
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyField="id"
        emptyTitle="No Alerts Found"
        emptyDescription="All security checks and integrity monitors are clean."
      />
    </div>
  );
};
