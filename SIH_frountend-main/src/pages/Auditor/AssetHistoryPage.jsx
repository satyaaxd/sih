import React, { useState } from "react";
import { HardDrive, Search, History, Eye, CheckCircle2 } from "lucide-react";
import { DataTable } from "../../components/UI/DataTable";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";

export const AssetHistoryPage = () => {
  const { assets } = useBlockchain();
  const [search, setSearch] = useState("");

  const filtered = assets.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase()) ||
      (a.assignedEmployeeName && a.assignedEmployeeName.toLowerCase().includes(search.toLowerCase()))
  );

  const columns = [
    {
      header: "Asset & NFT ID",
      render: (a) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{a.name}</div>
          <div className="font-mono text-slate-500 text-[11px]">{a.id} • NFT #{a.nftId}</div>
        </div>
      )
    },
    {
      header: "Department",
      render: (a) => <span className="text-xs text-slate-700">{a.department}</span>
    },
    {
      header: "Current Assignee",
      render: (a) => (
        <span className="font-medium text-slate-900 text-xs">
          {a.assignedEmployeeName || "Unassigned"}
        </span>
      )
    },
    {
      header: "Mint Tx Hash",
      render: (a) => (
        <span className="font-mono text-[11px] text-orange-600 bg-orange-50 px-2 py-0.5 rounded truncate max-w-xs block">
          {a.mintTx.slice(0, 16)}...{a.mintTx.slice(-4)}
        </span>
      )
    },
    {
      header: "Status",
      render: (a) => <StatusBadge status={a.status} />
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Tokenized Asset Lifecycle & Provenance</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Auditable ledger history of hardware devices, computing nodes, and tokenized credentials.
        </p>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search assets by name, ID, or assignee..."
        className="w-full sm:max-w-md"
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyField="id"
        emptyTitle="No Assets Found"
        emptyDescription="No tokenized assets match your query."
      />
    </div>
  );
};
