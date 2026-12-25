import React, { useState } from "react";
import { Modal } from "../UI/Modal";
import { HardDrive, UserCheck, Shield, Check } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";
import { DIDBadge } from "../UI/DIDBadge";

export const AssignAssetModal = ({ isOpen, onClose, asset }) => {
  const { employees, assignAsset } = useBlockchain();
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!asset) return null;

  const selectedEmployee = employees.find((e) => e.id === selectedEmployeeId);

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!selectedEmployeeId || !selectedEmployee) return;

    setIsSubmitting(true);
    try {
      await assignAsset(asset.id, selectedEmployee.id, selectedEmployee.name);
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
      title={`Assign Asset: ${asset.name}`}
      subtitle={`Bind NFT #${asset.nftId} (${asset.id}) to employee decentralized identity`}
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleAssign} className="space-y-4 text-xs">
        {/* Asset Summary */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
          <div>
            <div className="font-mono text-indigo-600 font-bold">{asset.id}</div>
            <div className="font-semibold text-slate-800 text-sm">{asset.name}</div>
            <div className="text-slate-500 text-[11px]">{asset.department} • NFT #{asset.nftId}</div>
          </div>
          <span className="px-2 py-1 rounded bg-indigo-100 text-indigo-800 font-mono text-[11px]">
            {asset.tokenStandard || "ERC-721"}
          </span>
        </div>

        {/* Employee Select */}
        <div>
          <label className="block font-medium text-slate-700 mb-1">Select Assignee Employee</label>
          <select
            required
            value={selectedEmployeeId}
            onChange={(e) => setSelectedEmployeeId(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs"
          >
            <option value="">-- Choose Employee --</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.id} - {emp.name} ({emp.department} • {emp.designation})
              </option>
            ))}
          </select>
        </div>

        {/* Target Employee Identity Preview */}
        {selectedEmployee && (
          <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-emerald-900">{selectedEmployee.name}</span>
              <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono">
                {selectedEmployee.id}
              </span>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block mb-0.5">Decentralized Identifier (DID)</span>
              <DIDBadge did={selectedEmployee.did} />
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block mb-0.5">Linked Wallet</span>
              <span className="font-mono text-[11px] text-slate-700">{selectedEmployee.walletAddress}</span>
            </div>
          </div>
        )}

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
            disabled={isSubmitting || !selectedEmployeeId}
            className="px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm flex items-center gap-1.5 transition-colors disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Broadcasting Assignment...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>Confirm Assignment</span>
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
