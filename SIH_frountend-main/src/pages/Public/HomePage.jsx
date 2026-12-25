import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Shield,
  Crown,
  Briefcase,
  User,
  CheckCircle,
  ArrowRight,
  Lock,
  Layers,
  Cpu,
  FileCheck,
  Check
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export const HomePage = () => {
  const navigate = useNavigate();
  const { selectRole } = useAuth();
  const rolesRef = useRef(null);

  const handleSelectRole = (roleKey) => {
    selectRole(roleKey);
    navigate(`/connect?role=${roleKey.toLowerCase()}`);
  };

  const scrollToRoles = () => {
    rolesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const roleCards = [
    {
      key: "ADMIN",
      title: "Admin",
      description: "Manage system, users, roles and assets",
      icon: Crown,
      iconBg: "bg-purple-600/20 text-purple-400 border border-purple-500/30",
      buttonBg: "bg-purple-600 hover:bg-purple-700 text-white",
      cardBorder: "hover:border-purple-500/50"
    },
    {
      key: "MANAGER",
      title: "Manager",
      description: "Manage team, assets and access requests",
      icon: Briefcase,
      iconBg: "bg-blue-600/20 text-blue-400 border border-blue-500/30",
      buttonBg: "bg-blue-600 hover:bg-blue-700 text-white",
      cardBorder: "hover:border-blue-500/50"
    },
    {
      key: "EMPLOYEE",
      title: "Employee",
      description: "View your identity, assets and access",
      icon: User,
      iconBg: "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30",
      buttonBg: "bg-emerald-600 hover:bg-emerald-700 text-white",
      cardBorder: "hover:border-emerald-500/50"
    },
    {
      key: "AUDITOR",
      title: "Auditor",
      description: "Audit records, verify identities and assets",
      icon: CheckCircle,
      iconBg: "bg-orange-600/20 text-orange-400 border border-orange-500/30",
      buttonBg: "bg-orange-600 hover:bg-orange-700 text-white",
      cardBorder: "hover:border-orange-500/50"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between z-20">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shadow-sm">
            <Shield className="w-5 h-5 fill-indigo-500/20 text-indigo-400" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">SecureChain</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link to="/" className="text-white font-semibold">Home</Link>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        <button
          onClick={scrollToRoles}
          className="px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600/90 hover:bg-indigo-600 text-white transition-all shadow-sm"
        >
          Launch Portal
        </button>
      </nav>

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-6 pt-12 pb-16 lg:pt-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-1">
        {/* Left Column: Headline & Messaging */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-mono text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
            <span>Decentralized. Secure. Verified.</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
            One <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">Identity.</span>
            <br />
            Infinite <span className="text-slate-100">Trust.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed">
            SecureChain is a blockchain-based platform for managing identities, roles, assets, and audit trails with complete transparency and security.
          </p>

          {/* Primary CTA */}
          <div className="pt-2 flex items-center gap-4">
            <button
              onClick={scrollToRoles}
              className="px-6 py-3 bg-[#6366F1] hover:bg-[#4F46E5] text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2 group"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Column: Hero 3D Shield Isometric Illustration */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-indigo-600/15 rounded-full filter blur-3xl" />

            {/* Isometric Platform SVG Graphic */}
            <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
              <defs>
                <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#818CF8" />
                  <stop offset="50%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#4338CA" />
                </linearGradient>
                <linearGradient id="glowPlate" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#312E81" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Lower isometric base */}
              <polygon points="200,320 340,240 200,160 60,240" fill="url(#glowPlate)" stroke="#4F46E5" strokeWidth="2" />
              <polygon points="60,240 200,320 200,340 60,260" fill="#1E1B4B" />
              <polygon points="200,320 340,240 340,260 200,340" fill="#0F172A" />

              {/* Glowing connecting nodes */}
              <circle cx="200" cy="240" r="4" fill="#A5B4FC" />
              <circle cx="100" cy="220" r="3" fill="#6366F1" />
              <circle cx="300" cy="220" r="3" fill="#6366F1" />
              <line x1="100" y1="220" x2="200" y2="240" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="300" y1="220" x2="200" y2="240" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Floating Shield */}
              <g transform="translate(140, 90)">
                <path
                  d="M60 0 C95 0 120 15 120 50 C120 95 60 140 60 140 C60 140 0 95 0 50 C0 15 25 0 60 0 Z"
                  fill="url(#shieldGrad)"
                  stroke="#C7D2FE"
                  strokeWidth="3"
                />
                {/* Silhouette inside shield */}
                <circle cx="60" cy="45" r="18" fill="#FFFFFF" opacity="0.9" />
                <path d="M36 85 C36 68 84 68 84 85 Z" fill="#FFFFFF" opacity="0.9" />
              </g>

              {/* Floating small blockchain cubes */}
              <g transform="translate(45, 140) scale(0.6)">
                <polygon points="50,10 90,30 50,50 10,30" fill="#4338CA" stroke="#818CF8" />
                <polygon points="10,30 50,50 50,90 10,70" fill="#312E81" />
                <polygon points="50,50 90,30 90,70 50,90" fill="#1E1B4B" />
              </g>

              <g transform="translate(310, 180) scale(0.6)">
                <polygon points="50,10 90,30 50,50 10,30" fill="#6366F1" stroke="#A5B4FC" />
                <polygon points="10,30 50,50 50,90 10,70" fill="#3730A3" />
                <polygon points="50,50 90,30 90,70 50,90" fill="#1E1B4B" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Role Selection Section Matching Reference Exactly */}
      <div ref={rolesRef} className="max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="text-center mb-8">
          <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
            Choose your role to continue
          </span>
        </div>

        {/* 4 Role Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roleCards.map((rc) => {
            const Icon = rc.icon;
            return (
              <div
                key={rc.key}
                className={`bg-[#111827]/90 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${rc.cardBorder}`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${rc.iconBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{rc.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    {rc.description}
                  </p>
                </div>

                <button
                  onClick={() => handleSelectRole(rc.key)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${rc.buttonBg}`}
                >
                  <span>Select Role</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Features & Architecture Sections */}
      <div id="features" className="max-w-7xl mx-auto px-6 py-16 border-t border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">BEL Architecture</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">Enterprise Blockchain Pillars</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400 w-fit mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white mb-1.5">W3C Decentralized Identity</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Cryptographically signed DIDs bind employee metadata to immutable on-chain state, eliminating central single points of failure.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400 w-fit mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white mb-1.5">Tokenized Digital Assets (NFTs)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Hardware units, test benches, and digital keys are minted as ERC-721/1155 tokens with verifiable ownership provenance.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="p-3 rounded-lg bg-orange-500/10 text-orange-400 w-fit mb-4">
              <FileCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white mb-1.5">Cryptographic Auditability</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every identity issuance, role modification, and asset transfer produces immutable merkle logs accessible to compliance auditors.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 py-8 px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-indigo-400" />
            <span className="font-semibold text-slate-300">SecureChain Enterprise</span>
            <span>— SIH Final Round Prototype (BEL Domain)</span>
          </div>
          <div>© {new Date().getFullYear()} SecureChain. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
};
