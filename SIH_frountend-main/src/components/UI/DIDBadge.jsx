import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

export const DIDBadge = ({ did, isAddress = false, className = "" }) => {
  const [copied, setCopied] = useState(false);

  if (!did) return <span className="text-slate-500 text-xs italic">Not assigned</span>;

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(did);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayText = did.length > 24 
    ? `${did.slice(0, 16)}...${did.slice(-4)}`
    : did;

  return (
    <div className={`inline-flex items-center gap-1.5 font-mono text-xs bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 transition-colors ${className}`}>
      <span title={did} className="select-all">{displayText}</span>
      <button
        onClick={handleCopy}
        className="text-slate-400 hover:text-indigo-500 transition-colors ml-1 p-0.5"
        title="Copy to clipboard"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};
