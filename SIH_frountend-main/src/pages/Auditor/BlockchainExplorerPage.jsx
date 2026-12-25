import React, { useState } from "react";
import { Layers, Search, Eye, Filter, CheckCircle2, Clock, Fuel, Shield } from "lucide-react";
import { DataTable } from "../../components/UI/DataTable";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";
import { TxDetailModal } from "../../components/Modals/TxDetailModal";

export const BlockchainExplorerPage = () => {
  const { transactions } = useBlockchain();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [selectedTx, setSelectedTx] = useState(null);

  const filtered = transactions.filter((t) => {
    const matchesSearch =
      t.txHash.toLowerCase().includes(search.toLowerCase()) ||
      t.shortHash.toLowerCase().includes(search.toLowerCase()) ||
      t.event.toLowerCase().includes(search.toLowerCase()) ||
      t.entity.toLowerCase().includes(search.toLowerCase()) ||
      t.from.toLowerCase().includes(search.toLowerCase()) ||
      t.to.toLowerCase().includes(search.toLowerCase()) ||
      String(t.blockNumber).includes(search);

    const matchesCategory =
      categoryFilter === "ALL" || (t.category && t.category === categoryFilter);

    return matchesSearch && matchesCategory;
  });

  const columns = [
    {
      header: "Tx Hash",
      render: (t) => (
        <div>
          <span className="font-mono text-xs text-orange-600 bg-orange-50 font-bold px-2 py-0.5 rounded">
            {t.shortHash}
          </span>
          <div className="text-[10px] font-mono text-slate-400 mt-0.5 truncate max-w-[140px]">
            {t.txHash.slice(0, 18)}...
          </div>
        </div>
      )
    },
    {
      header: "Event & Entity",
      render: (t) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{t.event}</div>
          <div className="text-[11px] text-slate-500 font-mono">{t.entity}</div>
        </div>
      )
    },
    {
      header: "Block Height",
      render: (t) => (
        <span className="font-mono text-xs text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded font-bold">
          #{t.blockNumber}
        </span>
      )
    },
    {
      header: "From → To",
      render: (t) => (
        <div className="font-mono text-[11px] text-slate-600">
          <div>{t.from.slice(0, 8)}...</div>
          <div className="text-slate-400">→ {t.to.slice(0, 8)}...</div>
        </div>
      )
    },
    {
      header: "Gas & Time",
      render: (t) => (
        <div>
          <div className="font-mono text-xs text-slate-700">{t.gasUsed || "38,400 Gwei"}</div>
          <div className="text-[11px] text-slate-400 font-mono">{t.timestamp}</div>
        </div>
      )
    },
    {
      header: "Action",
      align: "right",
      render: (t) => (
        <button
          onClick={() => setSelectedTx(t)}
          className="p-1.5 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded transition-colors"
          title="Inspect Block Data"
        >
          <Eye className="w-4 h-4" />
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">BEL Blockchain Explorer & Merkle Inspector</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Real-time block ledger explorer. Search by DID, transaction hash, block height, wallet address, or asset ID.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by Tx Hash (0x...), Block (#489...), DID, or Employee ID..."
          className="w-full sm:max-w-lg"
        />

        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-1 focus:ring-orange-500"
          >
            <option value="ALL">All Categories</option>
            <option value="Identity">Identity (DIDs)</option>
            <option value="Asset">Assets (NFTs)</option>
            <option value="Access">Access Clearances</option>
            <option value="Audit">Audit Verifications</option>
          </select>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        keyField="txHash"
        onRowClick={(row) => setSelectedTx(row)}
        emptyTitle="No Transactions Found"
        emptyDescription="No blockchain ledger transactions match your query."
      />

      <TxDetailModal
        isOpen={Boolean(selectedTx)}
        onClose={() => setSelectedTx(null)}
        transaction={selectedTx}
      />
    </div>
  );
};
