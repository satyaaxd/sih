import React, { useState } from "react";
import { Modal } from "../UI/Modal";
import { KeyRound, Shield, Send } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";
import { useAuth } from "../../context/AuthContext";

export const RequestAccessModal = ({ isOpen, onClose }) => {
  const { submitAccessRequest } = useBlockchain();
  const { currentUser } = useAuth();

  const [formData, setFormData] = useState({
    requestedResource: "",
    resourceType: "System Access",
    reason: "",
    priority: "Medium"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.requestedResource || !formData.reason) return;

    setIsSubmitting(true);
    try {
      await submitAccessRequest({
        ...formData,
        employeeId: currentUser?.id || "BEL0123",
        employeeName: currentUser?.name || "Satyaa Prakash",
        department: currentUser?.department || "Engineering"
      });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Request System / Asset Access"
      subtitle="Submit verifiable access request to department manager"
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-medium text-slate-700 mb-1">Resource Name</label>
          <input
            type="text"
            required
            placeholder="e.g. High-Security Radar Testing Lab Access"
            value={formData.requestedResource}
            onChange={(e) => setFormData({ ...formData, requestedResource: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-medium text-slate-700 mb-1">Resource Type</label>
            <select
              value={formData.resourceType}
              onChange={(e) => setFormData({ ...formData, resourceType: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="Physical Access">Physical Lab Access</option>
              <option value="Cloud Credential">Cloud / Cluster Role</option>
              <option value="Software License">Software Tool License</option>
              <option value="Infrastructure">Infrastructure / SSH Bastion</option>
              <option value="Cryptographic Role">HSM Key Access</option>
            </select>
          </div>

          <div>
            <label className="block font-medium text-slate-700 mb-1">Priority Level</label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
              <option value="Critical">Critical Priority</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-medium text-slate-700 mb-1">Operational Justification / Reason</label>
          <textarea
            required
            rows={3}
            placeholder="Explain why this access is required for project deliverables..."
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900 flex items-start gap-2">
          <Shield className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            Your request will be signed by your DID (<code>{currentUser?.did?.slice(0, 20)}...</code>) and routed to your Department Manager.
          </span>
        </div>

        <div className="pt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm flex items-center gap-1.5 transition-colors disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Submit Request</span>
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
