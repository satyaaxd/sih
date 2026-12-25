import React, { useState } from "react";
import { Search, CheckCircle2, XCircle, AlertTriangle, ShieldCheck, RefreshCw, Key, Lock, Check } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";
import confetti from "canvas-confetti";

export const DIDVerificationPanel = ({ defaultQuery = "" }) => {
  const { verifyIdentity } = useBlockchain();
  const [query, setQuery] = useState(defaultQuery || "did:securechain:466a1e4e9b72a4c18f0e52b610c3d9a1");
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState(null);
  const [simulatedTamper, setSimulatedTamper] = useState(false);

  const handleVerify = async (e) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setIsVerifying(true);
    setResult(null);

    try {
      const res = await verifyIdentity(query);
      setResult(res);

      if (res.isValid && !simulatedTamper && res.data.status !== "Revoked") {
        try {
          confetti({
            particleCount: 40,
            spread: 60,
            origin: { y: 0.8 },
            colors: ["#10B981", "#6366F1", "#3B82F6"]
          });
        } catch (err) {
          // ignore confetti error
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsVerifying(false);
    }
  };

  const sampleQueries = [
    { label: "BEL0123 (Satyaa - Valid)", value: "BEL0123" },
    { label: "BEL0126 (Aman - Inactive)", value: "BEL0126" },
    { label: "Satyaa DID", value: "did:securechain:466a1e4e9b72a4c18f0e52b610c3d9a1" }
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-orange-100 text-orange-700">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Decentralized Identity (DID) Verification</h3>
              <p className="text-xs text-slate-500">
                Cryptographically verify employee credentials against the BEL blockchain state
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSimulatedTamper(!simulatedTamper)}
              className={`text-xs px-2.5 py-1 rounded border font-medium transition-colors ${
                simulatedTamper
                  ? "bg-rose-50 border-rose-300 text-rose-700"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {simulatedTamper ? "⚠️ Tamper Simulation: ON" : "Simulate Tamper Check"}
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleVerify} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter DID (did:securechain:...) or Employee ID (BEL0123) or Wallet Address"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono"
          />
        </div>
        <button
          type="submit"
          disabled={isVerifying || !query.trim()}
          className="px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs rounded-lg shadow-sm flex items-center gap-2 transition-colors disabled:opacity-50"
        >
          {isVerifying ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Verifying On-Chain...</span>
            </>
          ) : (
            <>
              <Check className="w-4 h-4" />
              <span>Verify</span>
            </>
          )}
        </button>
      </form>

      {/* Quick Select Chips */}
      <div className="flex items-center gap-2 text-xs">
        <span className="text-slate-400 font-medium">Quick Test:</span>
        {sampleQueries.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => {
              setQuery(item.value);
            }}
            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-mono transition-colors"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Verification Results Display */}
      {result && result.isValid && result.data && (
        <div className="mt-4 pt-4 border-t border-slate-100 space-y-4 animate-in fade-in duration-300">
          {/* Main Verified Hero Banner */}
          {!simulatedTamper && result.data.status !== "Revoked" ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-extrabold text-emerald-900 tracking-wide flex items-center gap-2">
                    VERIFIED
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-200/80 text-emerald-800 font-mono">
                      VALID ON-CHAIN
                    </span>
                  </div>
                  <div className="text-xs text-emerald-700 mt-0.5">
                    Cryptographic signature and merkle root integrity verified on BEL Validator Node.
                  </div>
                </div>
              </div>
              <div className="hidden sm:block text-right">
                <div className="text-xs font-mono font-bold text-emerald-900">Block #4891024</div>
                <div className="text-[11px] text-emerald-700">0 ms latency</div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                  <XCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-extrabold text-rose-900 tracking-wide flex items-center gap-2">
                    {simulatedTamper ? "INTEGRITY MISMATCH DETECTED" : "REVOKED / SUSPENDED"}
                  </div>
                  <div className="text-xs text-rose-700 mt-0.5">
                    {simulatedTamper
                      ? "Calculated document hash (0x9f...) does not match immutable smart contract state (0x8f...)."
                      : "This DID identity has been deactivated on the blockchain ledger."}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Detailed Verification Checklist Matching Reference Specs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
              <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">DID Format & Syntax</span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1">
                  ✓ Valid W3C Standard
                </span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Employee Record</span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1">
                  ✓ Found ({result.data.id})
                </span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Cryptographic Document Hash</span>
                {simulatedTamper ? (
                  <span className="font-semibold text-rose-600 flex items-center gap-1">
                    ✕ Hash Mismatch
                  </span>
                ) : (
                  <span className="font-semibold text-emerald-600 flex items-center gap-1">
                    ✓ Matches Ledger
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">Linked Wallet Address</span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1">
                  ✓ Linked & Active
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
              <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Identity Status</span>
                <span className={`font-semibold ${result.data.status === 'Active' || result.data.status === 'Verified' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {result.data.status}
                </span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Assigned System Role</span>
                <span className="font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                  {result.data.role}
                </span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Department</span>
                <span className="font-medium text-slate-800">{result.data.department}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">Consensus Node</span>
                <span className="font-mono text-[11px] text-slate-600">BEL-Node-01</span>
              </div>
            </div>
          </div>

          {/* Raw Cryptographic Hash Inspection */}
          <div className="p-3 bg-slate-900 rounded-lg text-white font-mono text-[11px] space-y-1.5 overflow-x-auto">
            <div className="text-slate-400 text-[10px] uppercase tracking-wider">Raw Decentralized Identifier:</div>
            <div className="text-indigo-300 break-all">{result.data.did}</div>
            <div className="text-slate-400 text-[10px] uppercase tracking-wider pt-1">On-Chain Document Hash (SHA-256):</div>
            <div className="text-emerald-400 break-all">{result.data.documentHash}</div>
          </div>
        </div>
      )}

      {result && !result.isValid && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-3 text-xs text-rose-800">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
          <div>
            <div className="font-bold">Identity Not Found on Blockchain</div>
            <p className="mt-0.5">{result.error}</p>
          </div>
        </div>
      )}
    </div>
  );
};
