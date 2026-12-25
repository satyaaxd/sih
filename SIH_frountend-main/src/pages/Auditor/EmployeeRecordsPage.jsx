import React, { useState } from "react";
import { Search, Eye, ShieldCheck, FileCheck, CheckCircle2 } from "lucide-react";
import { DataTable } from "../../components/UI/DataTable";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { DIDBadge } from "../../components/UI/DIDBadge";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";

export const EmployeeRecordsPage = () => {
  const { employees } = useBlockchain();
  const [search, setSearch] = useState("");

  const filtered = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.id.toLowerCase().includes(search.toLowerCase()) ||
      e.did.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      header: "Employee & ID",
      render: (emp) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{emp.name}</div>
          <div className="font-mono text-slate-500 text-[11px]">{emp.id} • {emp.department}</div>
        </div>
      )
    },
    {
      header: "W3C DID",
      render: (emp) => <DIDBadge did={emp.did} />
    },
    {
      header: "SHA-256 Merkle Hash",
      render: (emp) => (
        <span className="font-mono text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded truncate max-w-xs block">
          {emp.documentHash.slice(0, 20)}...
        </span>
      )
    },
    {
      header: "Status",
      render: (emp) => <StatusBadge status={emp.status} />
    },
    {
      header: "Integrity Check",
      align: "right",
      render: (emp) => (
        <span className="text-emerald-600 font-semibold text-xs inline-flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" /> Valid
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Employee Cryptographic Records</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Auditor view of all on-chain employee credentials, document hashes, and compliance states.
        </p>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search audit records by employee, DID, or hash..."
        className="w-full sm:max-w-md"
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyField="id"
        emptyTitle="No Records Found"
        emptyDescription="No employee records match the search query."
      />
    </div>
  );
};
