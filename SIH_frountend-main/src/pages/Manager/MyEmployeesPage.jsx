import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Eye, ShieldCheck, UserCheck, HardDrive } from "lucide-react";
import { DataTable } from "../../components/UI/DataTable";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { DIDBadge } from "../../components/UI/DIDBadge";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";

export const MyEmployeesPage = () => {
  const { employees, assets } = useBlockchain();
  const [search, setSearch] = useState("");

  const engineeringEmployees = employees.filter(
    (e) => e.department === "Engineering" || e.id.startsWith("BEL012")
  );

  const filtered = engineeringEmployees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.id.toLowerCase().includes(search.toLowerCase()) ||
      emp.designation.toLowerCase().includes(search.toLowerCase()) ||
      emp.did.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      header: "Employee ID & Name",
      render: (emp) => (
        <div className="flex items-center gap-3">
          <img
            src={emp.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
            alt={emp.name}
            className="w-8 h-8 rounded-full object-cover border border-slate-200"
          />
          <div>
            <div className="font-semibold text-slate-900 text-xs">{emp.name}</div>
            <div className="text-[11px] text-slate-500 font-mono">{emp.id} • {emp.email}</div>
          </div>
        </div>
      )
    },
    {
      header: "Designation",
      render: (emp) => <span className="text-xs text-slate-700 font-medium">{emp.designation}</span>
    },
    {
      header: "Decentralized ID (DID)",
      render: (emp) => <DIDBadge did={emp.did} />
    },
    {
      header: "Assigned Assets",
      render: (emp) => {
        const count = assets.filter((a) => a.assignedTo === emp.id).length;
        return (
          <span className="inline-flex items-center gap-1 font-mono text-xs text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
            <HardDrive className="w-3 h-3 text-indigo-500" />
            {count} Active
          </span>
        );
      }
    },
    {
      header: "Status",
      render: (emp) => <StatusBadge status={emp.status} />
    },
    {
      header: "Actions",
      align: "right",
      render: (emp) => (
        <Link
          to={`/admin/users/${emp.id}`}
          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-slate-100 rounded transition-colors inline-block"
          title="Inspect Credentials"
        >
          <Eye className="w-4 h-4" />
        </Link>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Engineering Department Team Roster</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          View team member decentralized identities, hardware assignments, and on-chain verification statuses.
        </p>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search team members by name, ID, or designation..."
        className="w-full sm:max-w-md"
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyField="id"
        emptyTitle="No Team Members Found"
        emptyDescription="No employees in your department match the search query."
      />
    </div>
  );
};
