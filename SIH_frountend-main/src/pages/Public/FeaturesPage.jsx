import React from "react";
import { Link } from "react-router-dom";
import { Shield, ArrowLeft, KeyRound, Cpu, Layers, Fingerprint, SearchCheck, Check } from "lucide-react";

export const FeaturesPage = () => {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col">
      <nav className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
            <Shield className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-white">SecureChain</span>
        </Link>
        <Link to="/" className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12 flex-1 space-y-8 text-left">
        <div>
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">Capabilities</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Platform Features</h1>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            Engineered for high-security enterprise environments, combining W3C Verifiable Credentials with Ethereum smart contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <Fingerprint className="w-6 h-6 text-indigo-400" />
            <h3 className="font-bold text-white text-base">W3C Decentralized Identifiers (DIDs)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Cryptographically binding employee profiles with asymmetric key pairs and on-chain Merkle root validation.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <Cpu className="w-6 h-6 text-purple-400" />
            <h3 className="font-bold text-white text-base">Tokenized Asset Lifecycle (NFTs)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Hardware test rigs, cryptographic HSMs, and corporate devices tracked with immutable chain of custody.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <KeyRound className="w-6 h-6 text-blue-400" />
            <h3 className="font-bold text-white text-base">Smart Contract RBAC</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Granular role-based access control policies enforced directly by decentralized EVM bytecode.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <SearchCheck className="w-6 h-6 text-orange-400" />
            <h3 className="font-bold text-white text-base">Cryptographic Audit Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Automated hash mismatch detection and instant verification of employee credentials across all nodes.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
