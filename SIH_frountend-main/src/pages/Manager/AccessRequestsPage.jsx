import React, { useState } from "react";
import { GitPullRequest, CheckCircle2, XCircle, Search, Clock, ShieldCheck } from "lucide-react";
import { DataTable } from "../../components/UI/DataTable";
import { StatusBadge } from "../../components/UI/StatusBadge";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";

export const AccessRequestsPage = () => {
  const { accessRequests, reviewAccessRequest } = useBlockchain();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  const filtered = accessRequests.filter((r) => {
    const matchesSearch =
      r.requestedResource.toLowerCase().includes(search.toLowerCase()) ||
      r.employeeName.toLowerCase().includes(search.toLowerCase()) ||
      r.employeeId.toLowerCase().includes(search.toLowerCase()) ||
      r.reason.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = filterStatus === "ALL" || r.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      header: "Employee",
      render: (r) => (
        <div>
          <div className="font-semibold text-slate-900 text-xs">{r.employeeName}</div>
          <div className="text-[11px] text-slate-500 font-mono">{r.employeeId} • {r.department}</div>
        </div>
      )
    },
    {
      header: "Requested Resource",
      render: (r) => (
        <div>
          <div className="font-semibold text-slate-800 text-xs">{r.requestedResource}</div>
          <div className="text-[11px] text-slate-400">{r.resourceType}</div>
        </div>
      )
    },
    {
      header: "Justification / Reason",
      render: (r) => (
        <p className="text-xs text-slate-600 max-w-xs line-clamp-2" title={r.reason}>
          {r.reason}
        </p>
      )
    },
    {
      header: "Priority & Time",
      render: (r) => (
        <div>
          <span
            className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
              r.priority === "High" || r.priority === "Critical"
                ? "bg-rose-100 text-rose-800"
                : r.priority === "Medium"
                ? "bg-amber-100 text-amber-800"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {r.priority}
          </span>
          <div className="text-[11px] text-slate-400 font-mono mt-1">{r.submittedAt}</div>
        </div>
      )
    },
    {
      header: "Status",
      render: (r) => <StatusBadge status={r.status} />
    },
    {
      header: "Actions",
      align: "right",
      render: (r) => {
        if (r.status !== "Pending") {
          return (
            <span className="text-[11px] text-slate-400 italic">
              {r.status} by {r.reviewedBy || "Manager"}
            </span>
          );
        }

        return (
          <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => reviewAccessRequest(r.id, "Approved", "Vikramaditya Rao (Manager)")}
              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold flex items-center gap-1 shadow-2xs transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Approve</span>
            </button>
            <button
              onClick={() => reviewAccessRequest(r.id, "Rejected", "Vikramaditya Rao (Manager)")}
              className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded text-xs font-semibold flex items-center gap-1 border border-rose-200 transition-colors"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Reject</span>
            </button>
          </div>
        );
      }
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Access Request Authorization</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Review, approve, or deny employee requests for physical laboratory access, HSM keys, and cluster roles.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search requests by resource, employee, or reason..."
          className="w-full sm:max-w-md"
        />

        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="ALL">All Statuses</option>
            <option value="Pending">Pending Review</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        keyField="id"
        emptyTitle="No Access Requests Found"
        emptyDescription="There are no access requests matching your query."
      />
    </div>
  );
};
