import React, { useState } from "react";
import { Menu, Bell, Shield, Wallet, Check, Copy, ExternalLink, ChevronDown } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useBlockchain } from "../../context/BlockchainContext";
import { shortenAddress } from "../../services/wallet";

export const Header = ({ onMenuClick, title }) => {
  const { selectedRole, currentUser, walletAddress, isDemo } = useAuth();
  const { auditLogs } = useBlockchain();
  const [showNotifications, setShowNotifications] = useState(false);
  const [copied, setCopied] = useState(false);

  const role = selectedRole.toUpperCase();

  const getGreeting = () => {
    if (title) return title;
    switch (role) {
      case "ADMIN":
        return "Welcome back, Admin 👋";
      case "MANAGER":
        return "Welcome back, Manager 👋";
      case "EMPLOYEE":
        return `Welcome back, ${currentUser?.name?.split(" ")[0] || "Satyaa"} 👋`;
      case "AUDITOR":
        return "Welcome back, Auditor 👋";
      default:
        return `Welcome back, ${role} 👋`;
    }
  };

  const getRoleBadgeStyle = () => {
    switch (role) {
      case "ADMIN":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "MANAGER":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "EMPLOYEE":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "AUDITOR":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  const handleCopyWallet = () => {
    if (!walletAddress) return;
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
      {/* Left: Mobile Toggle & Page Greeting */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg lg:text-xl font-bold text-slate-900 tracking-tight">
          {getGreeting()}
        </h1>
      </div>

      {/* Right: Network status, Role badge, Wallet, Notifications */}
      <div className="flex items-center gap-3">
        {/* Network Status Pill */}
        <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>BEL Private Node</span>
          <span className="text-[10px] bg-slate-200 px-1.5 py-0.2 rounded font-mono text-slate-600">
            #4891024
          </span>
        </div>

        {/* Role Badge */}
        <div className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getRoleBadgeStyle()}`}>
          {role}
        </div>

        {/* Wallet Address Pill */}
        <button
          onClick={handleCopyWallet}
          title={walletAddress}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-mono text-slate-700 border border-slate-300 transition-colors"
        >
          <Wallet className="w-3.5 h-3.5 text-slate-500" />
          <span>{shortenAddress(walletAddress) || "0xF39F...2266"}</span>
          {copied ? <Check className="w-3 h-3 text-emerald-600 ml-0.5" /> : <Copy className="w-3 h-3 text-slate-400 ml-0.5" />}
        </button>

        {/* Notification Bell Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-600 ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Recent Blockchain Alerts</span>
                <span className="text-[11px] text-indigo-600 font-semibold">{auditLogs.length} Events</span>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {auditLogs.slice(0, 4).map((log) => (
                  <div key={log.id} className="p-2 rounded-lg bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors text-xs">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-800">
                      <span>{log.title}</span>
                      <span className="text-[10px] text-slate-400">{log.severity}</span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-0.5 line-clamp-1">{log.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
