import React, { useState } from "react";
import { Fingerprint, CheckCircle2, Copy, Check, QrCode, Download, ShieldCheck } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { StatusBadge } from "../../components/UI/StatusBadge";

export const MyIdentityPage = () => {
  const { currentUser, walletAddress } = useAuth();
  const [copied, setCopied] = useState(false);

  const did = currentUser?.did || "did:securechain:466a1e4e9b72a4c18f0e52b610c3d9a1";

  const handleCopy = () => {
    navigator.clipboard.writeText(did);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">My Decentralized Identity (W3C DID)</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Your self-sovereign cryptographic credential issued and anchored to the BEL Enterprise blockchain.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Main Identity Document Card (8 Cols) */}
        <div className="md:col-span-8 bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">{currentUser?.name || "Satyaa Prakash"}</h3>
              <p className="text-xs text-slate-500">{currentUser?.designation} • {currentUser?.department}</p>
            </div>
            <StatusBadge status="Verified" />
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px] block mb-1">
                Decentralized Identifier (DID)
              </span>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-xs text-emerald-700 font-bold break-all select-all flex items-center justify-between">
                <span>{did}</span>
                <button
                  onClick={handleCopy}
                  className="p-1 text-slate-400 hover:text-emerald-600 ml-2"
                  title="Copy DID"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px] block mb-1">
                Linked Wallet Address
              </span>
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 font-mono text-xs text-slate-700 break-all">
                {walletAddress || currentUser?.walletAddress || "0xF39Fd6e51aad88F6F4ce6aB8827279cffFb92266"}
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px] block mb-1">
                Cryptographic Document Hash (SHA-256)
              </span>
              <div className="p-2.5 bg-slate-900 text-emerald-400 rounded-lg font-mono text-[11px] break-all">
                {currentUser?.documentHash || "0x8fa9102c4b5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f"}
              </div>
            </div>
          </div>
        </div>

        {/* QR Code & Credential Badge (4 Cols) */}
        <div className="md:col-span-4 bg-white rounded-xl border border-slate-200 p-6 shadow-2xs flex flex-col items-center justify-between text-center">
          <div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <QrCode className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Verifiable Credential</h4>
            <p className="text-[11px] text-slate-500 mt-1 mb-4">
              Scan with BEL Security Terminal to verify identity
            </p>

            {/* Generated QR visual mock */}
            <div className="w-36 h-36 mx-auto bg-slate-900 rounded-xl p-2.5 flex items-center justify-center shadow-xs">
              <div className="w-full h-full bg-white rounded-lg p-2 grid grid-cols-4 gap-1">
                <div className="bg-slate-900 rounded-xs"></div>
                <div className="bg-slate-900 rounded-xs"></div>
                <div className="bg-white rounded-xs"></div>
                <div className="bg-slate-900 rounded-xs"></div>
                <div className="bg-slate-900 rounded-xs"></div>
                <div className="bg-white rounded-xs"></div>
                <div className="bg-slate-900 rounded-xs"></div>
                <div className="bg-slate-900 rounded-xs"></div>
                <div className="bg-white rounded-xs"></div>
                <div className="bg-slate-900 rounded-xs"></div>
                <div className="bg-slate-900 rounded-xs"></div>
                <div className="bg-white rounded-xs"></div>
                <div className="bg-slate-900 rounded-xs"></div>
                <div className="bg-white rounded-xs"></div>
                <div className="bg-slate-900 rounded-xs"></div>
                <div className="bg-slate-900 rounded-xs"></div>
              </div>
            </div>
          </div>

          <div className="w-full mt-4 pt-4 border-t border-slate-100">
            <span className="text-[11px] font-mono font-semibold text-emerald-600 block">
              STATUS: CONFIRMED ON-CHAIN
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
