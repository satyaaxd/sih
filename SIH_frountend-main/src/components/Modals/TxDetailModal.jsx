import React from "react";
import { Modal } from "../UI/Modal";
import { CheckCircle2, Copy, Shield, Layers, Fuel, Clock } from "lucide-react";
import { DIDBadge } from "../UI/DIDBadge";

export const TxDetailModal = ({ isOpen, onClose, transaction }) => {
  if (!transaction) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Blockchain Transaction Details"
      subtitle={`Block #${transaction.blockNumber} • Cryptographic Confirmation`}
      maxWidth="max-w-xl"
    >
      <div className="space-y-4 text-xs">
        {/* Status Header */}
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <div>
              <div className="font-bold text-emerald-900">{transaction.event}</div>
              <div className="text-emerald-700 text-[11px]">Validated on BEL Private Validator Node #01</div>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded bg-emerald-200/60 text-emerald-900 font-semibold font-mono text-[11px]">
            {transaction.status}
          </span>
        </div>

        {/* Details Grid */}
        <div className="bg-slate-50 rounded-lg border border-slate-200 p-3.5 space-y-3">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
              Transaction Hash
            </span>
            <div className="font-mono text-xs font-bold text-slate-900 bg-white p-2 rounded border border-slate-200 break-all select-all">
              {transaction.txHash}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-slate-700">
            <div>
              <span className="text-slate-400 block text-[11px]">Block Height</span>
              <div className="font-mono font-bold text-indigo-600">#{transaction.blockNumber}</div>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Gas Used</span>
              <div className="font-mono">{transaction.gasUsed || "38,420 Gwei"}</div>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Event Category</span>
              <span className="font-semibold text-slate-800">{transaction.category || "Identity"}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Timestamp</span>
              <span className="text-slate-600">{transaction.timestamp} ({transaction.rawTimestamp ? new Date(transaction.rawTimestamp).toLocaleTimeString() : "Recent"})</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-2">
            <div>
              <span className="text-slate-400 block text-[11px]">From (Signer / Originator)</span>
              <div className="font-mono text-[11px] text-slate-800 bg-white p-1.5 rounded border border-slate-200 truncate">
                {transaction.from}
              </div>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">To (Target Contract / Recipient)</span>
              <div className="font-mono text-[11px] text-slate-800 bg-white p-1.5 rounded border border-slate-200 truncate">
                {transaction.to}
              </div>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Payload Entity</span>
              <div className="font-semibold text-slate-800 bg-white p-1.5 rounded border border-slate-200">
                {transaction.entity}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-900 rounded-lg transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </Modal>
  );
};
