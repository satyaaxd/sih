import React, { useState } from "react";
import { FileText, Download, ShieldCheck, Check } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";

export const AuditReportsPage = () => {
  const { employees, assets, transactions, auditLogs } = useBlockchain();
  const [downloading, setDownloading] = useState(false);

  const handleExport = (name) => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert(`Exported ${name} with BEL Cryptographic Signature.`);
    }, 900);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Compliance Audit Reports & Evidence</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Generate formal audit packs and cryptographic evidence bundles for external compliance review.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-3 flex flex-col justify-between">
          <div>
            <div className="p-2.5 rounded-lg bg-orange-100 text-orange-700 w-fit mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Comprehensive Identity & Asset Audit Pack</h3>
            <p className="text-xs text-slate-500 mt-1">
              Includes complete ledger snapshot: {employees.length} employee DIDs, {assets.length} tokenized assets, and merkle integrity hashes.
            </p>
          </div>
          <button
            onClick={() => handleExport("BEL_SecureChain_Full_Audit_Pack.pdf")}
            disabled={downloading}
            className="w-full py-2 px-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloading ? "Compiling..." : "Export Signed Audit Pack (PDF)"}</span>
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-3 flex flex-col justify-between">
          <div>
            <div className="p-2.5 rounded-lg bg-slate-100 text-slate-700 w-fit mb-3">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Security Incidents & Alerts Log</h3>
            <p className="text-xs text-slate-500 mt-1">
              Historical ledger records of all {auditLogs.length} security alerts, integrity checks, and investigation outcomes.
            </p>
          </div>
          <button
            onClick={() => handleExport("BEL_Security_Alerts_Log.csv")}
            disabled={downloading}
            className="w-full py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Incidents CSV</span>
          </button>
        </div>
      </div>
    </div>
  );
};
