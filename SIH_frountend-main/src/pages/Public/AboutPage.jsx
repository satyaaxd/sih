import React from "react";
import { Link } from "react-router-dom";
import { Shield, ArrowLeft, Lock, Award, Server } from "lucide-react";

export const AboutPage = () => {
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
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">Smart India Hackathon</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">About SecureChain</h1>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            SecureChain is an enterprise blockchain platform designed for Bharat Electronics Limited (BEL). It delivers decentralized employee identity (W3C DID), role-based smart contract access controls, cryptographic hardware tokenization (NFTs), and real-time verifiable audit trails.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <Lock className="w-6 h-6 text-indigo-400 mb-3" />
            <h3 className="font-bold text-white text-sm mb-1">Decentralized Security</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Eliminates single points of failure in defense enterprise identity infrastructure.</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <Award className="w-6 h-6 text-purple-400 mb-3" />
            <h3 className="font-bold text-white text-sm mb-1">Verifiable Assets</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Every sensitive radar, laptop, and security token is an immutable on-chain NFT.</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <Server className="w-6 h-6 text-orange-400 mb-3" />
            <h3 className="font-bold text-white text-sm mb-1">Defense-Grade Auditing</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Tamper-proof compliance records for internal intelligence and governance audits.</p>
          </div>
        </div>
      </main>
    </div>
  );
};
