import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Filter, ShieldCheck, Eye, Trash2, CheckCircle2, XCircle, Upload } from "lucide-react";
import { DataTable } from "../../components/UI/DataTable";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { DIDBadge } from "../../components/UI/DIDBadge";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";
import { AddEmployeeModal } from "../../components/Modals/AddEmployeeModal";

export const UsersPage = () => {
  const { employees, updateEmployeeStatus } = useBlockchain();
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.id.toLowerCase().includes(search.toLowerCase()) ||
      emp.did.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase());

    const matchesDept =
      departmentFilter === "ALL" || emp.department === departmentFilter;

    return matchesSearch && matchesDept;
  });

  const columns = [
    {
      header: "Employee",
      render: (emp) => (
        <div className="flex items-center gap-3">
          <img
            src={emp.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
            alt={emp.name}
            className="w-8 h-8 rounded-full object-cover border border-slate-200"
          />
          <div>
            <div className="font-semibold text-slate-900">{emp.name}</div>
            <div className="text-[11px] text-slate-500 font-mono">{emp.id} • {emp.email}</div>
          </div>
        </div>
      )
    },
    {
      header: "Department & Role",
      render: (emp) => (
        <div>
          <div className="font-medium text-slate-800 text-xs">{emp.department}</div>
          <div className="text-[11px] text-slate-500">{emp.designation}</div>
        </div>
      )
    },
    {
      header: "Decentralized ID (DID)",
      render: (emp) => <DIDBadge did={emp.did} />
    },
    {
      header: "Status",
      render: (emp) => <StatusBadge status={emp.status} />
    },
    {
      header: "Actions",
      align: "right",
      render: (emp) => (
        <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
          <Link
            to={`/admin/users/${emp.id}`}
            className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-md transition-colors"
            title="View DID Document & Credentials"
          >
            <Eye className="w-4 h-4" />
          </Link>
          {emp.status !== "Revoked" ? (
            <button
              onClick={() => updateEmployeeStatus(emp.id, "Revoked")}
              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
              title="Revoke DID On-Chain"
            >
              <XCircle className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => updateEmployeeStatus(emp.id, "Active")}
              className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors"
              title="Reactivate DID"
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Employee User Management</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage employee identities, generate decentralized credentials, and revoke DIDs.
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Employee (Generate DID)</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by name, ID, email, or DID..."
          className="w-full sm:max-w-md"
        />

        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="ALL">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Operations">Operations</option>
            <option value="Audit & Compliance">Audit & Compliance</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filteredEmployees}
        keyField="id"
        emptyTitle="No Employees Found"
        emptyDescription="No employee records match your search query or filter."
      />

      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};
