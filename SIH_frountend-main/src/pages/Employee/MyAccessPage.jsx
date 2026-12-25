import React, { useState } from "react";
import { FolderLock, Plus, CheckCircle2, Clock, XCircle, Shield } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";
import { useAuth } from "../../context/AuthContext";
import { RequestAccessModal } from "../../components/Modals/RequestAccessModal";
import { StatusBadge } from "../../components/UI/StatusBadge";

export const MyAccessPage = () => {
  const { accessRequests } = useBlockchain();
  const { currentUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const myRequests = accessRequests.filter(
    (r) => r.employeeId === "BEL0123" || r.employeeId === currentUser?.id
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Resource Access & Permissions</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            View active system clearances and track verifiable access requests submitted to your manager.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Access Request</span>
        </button>
      </div>

      {/* Access Requests Table */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <h3 className="text-sm font-bold text-slate-900 pb-3 mb-3 border-b border-slate-100">
          My Submitted Access Requests
        </h3>

        {myRequests.length > 0 ? (
          <div className="space-y-3">
            {myRequests.map((req) => (
              <div
                key={req.id}
                className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{req.requestedResource}</span>
                    <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded font-mono">
                      {req.resourceType}
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs mt-1">{req.reason}</p>
                  <div className="text-[11px] text-slate-400 font-mono mt-1">Submitted: {req.submittedAt}</div>
                </div>

                <div className="sm:text-right shrink-0">
                  <StatusBadge status={req.status} />
                  {req.reviewedBy && (
                    <div className="text-[11px] text-slate-500 mt-1">Reviewed by: {req.reviewedBy}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-xs text-slate-500">
            No access requests submitted yet.
          </div>
        )}
      </div>

      <RequestAccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
