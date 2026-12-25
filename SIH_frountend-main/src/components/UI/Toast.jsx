import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";

export const Toast = () => {
  const { toastMessage } = useBlockchain();

  if (!toastMessage) return null;

  const isError = toastMessage.type === "error";
  const isInfo = toastMessage.type === "info";
  const isSuccess = toastMessage.type === "success" || !toastMessage.type;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 border border-slate-700 text-slate-100 px-4 py-3 rounded-lg shadow-2xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
      {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
      {isError && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />}
      {isInfo && <Info className="w-5 h-5 text-blue-400 shrink-0" />}

      <span className="text-sm font-medium pr-2">{toastMessage.message}</span>
    </div>
  );
};
