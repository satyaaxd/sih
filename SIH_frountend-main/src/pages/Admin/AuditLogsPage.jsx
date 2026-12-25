import React, { useState } from "react";
import { History, Search, Filter, ShieldCheck, Eye, Layers } from "lucide-react";
import { DataTable } from "../../components/UI/DataTable";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";
import { TxDetailModal } from "../../components/Modals/TxDetailModal";

export const AuditLogsPage = () => {
  const { transactions } = useBlockchain();
  const [search, setSearch] = useState("");
  const [selectedTx, setSelectedTx] = useState(null);

  const filtered = transactions.filter(
    (t) =>
      t.event.toLowerCase().includes(search.toLowerCase()) ||
      t.txHash.toLowerCase().includes(search.toLowerCase()) ||
      t.entity.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      header: "Event",
      render: (t) => (
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-indigo-500" />
          <div>
            <div className="font-bold text-slate-900 text-xs">{t.event}</div>
            <div className="text-[11px] text-slate-500 font-mono">{t.entity}</div>
          </div>
        </div>
      )
    },
    {
      header: "Tx Hash",
      render: (t) => (
        <span className="font-mono text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
          {t.shortHash}
        </span>
      )
    },
    {
      header: "Block",
      render: (t) => <span className="font-mono text-xs text-slate-700">#{t.blockNumber}</span>
    },
    {
      header: "Timestamp",
      render: (t) => <span className="text-slate-500 text-xs">{t.timestamp}</span>
    },
    {
      header: "Gas Used",
      render: (t) => <span className="font-mono text-xs text-slate-600">{t.gasUsed}</span>
    },
    {
      header: "Action",
      align: "right",
      render: (t) => (
        <button
          onClick={() => setSelectedTx(t)}
          className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded transition-colors"
          title="Inspect Block & Gas Details"
        >
          <Eye className="w-4 h-4" />
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">System Audit Logs</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Chronological cryptographic audit logs of all identity, role, and asset lifecycle events.
        </p>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search transactions by event, hash, or entity..."
        className="w-full sm:max-w-md"
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyField="txHash"
        onRowClick={(row) => setSelectedTx(row)}
        emptyTitle="No Audit Logs Found"
        emptyDescription="No transaction logs match your criteria."
      />

      <TxDetailModal
        isOpen={Boolean(selectedTx)}
        onClose={() => setSelectedTx(null)}
        transaction={selectedTx}
      />
    </div>
  );
};
