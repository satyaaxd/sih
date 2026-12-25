import React, { useState } from "react";
import { FileText, Download, ShieldCheck, Calendar, Filter, CheckCircle2 } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";

export const ReportsPage = () => {
  const { employees, assets, transactions } = useBlockchain();
  const [downloading, setDownloading] = useState(false);
  const [reportType, setReportType] = useState("IDENTITY_COMPLIANCE");

  const handleDownload = (format = "PDF") => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert(`SecureChain_${reportType}_Report.${format.toLowerCase()} generated and downloaded.`);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Compliance & Governance Reports</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Export cryptographic audit reports for Bharat Electronics Limited (BEL) regulatory compliance.
        </p>
      </div>

      {/* Available Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div
          onClick={() => setReportType("IDENTITY_COMPLIANCE")}
          className={`p-5 rounded-xl border cursor-pointer transition-all ${
            reportType === "IDENTITY_COMPLIANCE"
              ? "bg-indigo-50/50 border-indigo-600 ring-2 ring-indigo-600/20"
              : "bg-white border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="p-2.5 rounded-lg bg-indigo-100 text-indigo-700 w-fit mb-3">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Decentralized Identity Compliance</h3>
          <p className="text-xs text-slate-500 mt-1">
            Summary of all {employees.length} on-chain registered DIDs, revocation status, and verification validity.
          </p>
        </div>

        <div
          onClick={() => setReportType("ASSET_PROVENANCE")}
          className={`p-5 rounded-xl border cursor-pointer transition-all ${
            reportType === "ASSET_PROVENANCE"
              ? "bg-purple-50/50 border-purple-600 ring-2 ring-purple-600/20"
              : "bg-white border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="p-2.5 rounded-lg bg-purple-100 text-purple-700 w-fit mb-3">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Asset NFT Ownership & Provenance</h3>
          <p className="text-xs text-slate-500 mt-1">
            Full ledger trail of {assets.length} hardware and digital tokens minted across BEL departments.
          </p>
        </div>

        <div
          onClick={() => setReportType("AUDIT_TRANSACTIONS")}
          className={`p-5 rounded-xl border cursor-pointer transition-all ${
            reportType === "AUDIT_TRANSACTIONS"
              ? "bg-orange-50/50 border-orange-600 ring-2 ring-orange-600/20"
              : "bg-white border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="p-2.5 rounded-lg bg-orange-100 text-orange-700 w-fit mb-3">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Full Transaction Merkle Trail</h3>
          <p className="text-xs text-slate-500 mt-1">
            Raw cryptographic block logs ({transactions.length} events) with gas metrics and signatures.
          </p>
        </div>
      </div>

      {/* Report Generation Box */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Generate Report: {reportType}</h3>
        <p className="text-xs text-slate-500">
          This report will be cryptographically signed by the SecureChain BEL Validator Node #01.
        </p>

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => handleDownload("PDF")}
            disabled={downloading}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloading ? "Compiling PDF..." : "Export Signed PDF"}</span>
          </button>
          <button
            onClick={() => handleDownload("CSV")}
            disabled={downloading}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-2 border border-slate-200 transition-colors disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV Dataset</span>
          </button>
        </div>
      </div>
    </div>
  );
};
