import React from "react";
import { Activity, Clock, Shield } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";
import { DataTable } from "../../components/UI/DataTable";

export const ManagerActivityPage = () => {
  const { transactions } = useBlockchain();

  const columns = [
    {
      header: "Action / Event",
      render: (t) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{t.event}</div>
          <div className="text-[11px] text-slate-500 font-mono">{t.entity}</div>
        </div>
      )
    },
    {
      header: "Tx Hash",
      render: (t) => (
        <span className="font-mono text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
          {t.shortHash}
        </span>
      )
    },
    {
      header: "Timestamp",
      render: (t) => <span className="text-slate-500 text-xs">{t.timestamp}</span>
    },
    {
      header: "Status",
      render: (t) => (
        <span className="inline-flex items-center gap-1 font-semibold text-xs text-emerald-600">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Confirmed
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Department Activity Feed</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Real-time stream of Engineering department identity issuances, access approvals, and equipment assignments.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={transactions}
        keyField="txHash"
        emptyTitle="No Activity"
        emptyDescription="No department transactions recorded yet."
      />
    </div>
  );
};
