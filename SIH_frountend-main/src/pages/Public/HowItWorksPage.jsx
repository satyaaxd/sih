import React from "react";
import { Link } from "react-router-dom";
import { Shield, ArrowLeft, ArrowRight, Check } from "lucide-react";

export const HowItWorksPage = () => {
  const steps = [
    {
      num: "01",
      title: "Role Selection & Wallet Connection",
      desc: "Employee or administrator selects their role and connects their MetaMask wallet or secure hardware key."
    },
    {
      num: "02",
      title: "Cryptographic Authentication Challenge",
      desc: "The node issues a unique nonce signed by the user's private key to authenticate decentralized access."
    },
    {
      num: "03",
      title: "W3C DID Issuance & Verification",
      desc: "Admin generates a W3C DID and calculates a SHA-256 document hash registered on the BEL private ledger."
    },
    {
      num: "04",
      title: "Tokenized Asset Minting & Assignment",
      desc: "Hardware equipment and security tokens are minted as ERC-721 NFTs and assigned to employee DIDs."
    },
    {
      num: "05",
      title: "Continuous Auditing & Merkle Verification",
      desc: "Auditors perform real-time verification to detect data tampering, revoked keys, or unauthorized transfers."
    }
  ];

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
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">Architecture Flow</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">How SecureChain Works</h1>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            From decentralized identity onboarding to hardware tokenization and audit verification.
          </p>
        </div>

        <div className="space-y-4 pt-2">
          {steps.map((s) => (
            <div key={s.num} className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-4">
              <div className="text-xl font-extrabold text-indigo-400 font-mono">{s.num}</div>
              <div>
                <h3 className="font-bold text-white text-sm mb-1">{s.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
