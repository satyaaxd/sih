import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Shield,
  LayoutDashboard,
  Users,
  KeyRound,
  FileCheck,
  Cpu,
  History,
  FileText,
  Settings,
  UserCheck,
  FolderLock,
  GitPullRequest,
  SearchCheck,
  Layers,
  Fingerprint,
  HardDrive,
  Activity,
  AlertTriangle,
  LogOut,
  ChevronRight,
  RefreshCw
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useBlockchain } from "../../context/BlockchainContext";

export const Sidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedRole, currentUser, logout, switchRole } = useAuth();
  const { resetAllDemoData } = useBlockchain();

  const role = selectedRole.toUpperCase();

  // Role nav configurations matching exact specifications
  const navConfigs = {
    ADMIN: [
      { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
      { label: "Users", path: "/admin/users", icon: Users },
      { label: "Roles & Permissions", path: "/admin/roles", icon: KeyRound },
      { label: "Assets / NFTs", path: "/admin/assets", icon: Cpu },
      { label: "DID Management", path: "/admin/dids", icon: Fingerprint },
      { label: "Audit Logs", path: "/admin/audit", icon: History },
      { label: "Reports", path: "/admin/reports", icon: FileText },
      { label: "Settings", path: "/admin/settings", icon: Settings }
    ],
    MANAGER: [
      { label: "Dashboard", path: "/manager/dashboard", icon: LayoutDashboard },
      { label: "My Team", path: "/manager/employees", icon: Users },
      { label: "Assets", path: "/manager/assets", icon: HardDrive },
      { label: "Access Requests", path: "/manager/access-requests", icon: GitPullRequest },
      { label: "Verify Identity", path: "/manager/verify", icon: UserCheck },
      { label: "Activity", path: "/manager/activity", icon: Activity },
      { label: "Settings", path: "/manager/settings", icon: Settings }
    ],
    EMPLOYEE: [
      { label: "Dashboard", path: "/employee/dashboard", icon: LayoutDashboard },
      { label: "My Identity", path: "/employee/identity", icon: Fingerprint },
      { label: "My Assets", path: "/employee/assets", icon: HardDrive },
      { label: "My Access", path: "/employee/access", icon: FolderLock },
      { label: "My Activity", path: "/employee/activity", icon: Activity },
      { label: "Settings", path: "/employee/settings", icon: Settings }
    ],
    AUDITOR: [
      { label: "Dashboard", path: "/auditor/dashboard", icon: LayoutDashboard },
      { label: "Verify DID", path: "/auditor/verify", icon: SearchCheck },
      { label: "Employee Records", path: "/auditor/employees", icon: Users },
      { label: "Asset History", path: "/auditor/assets", icon: HardDrive },
      { label: "Blockchain Explorer", path: "/auditor/blockchain", icon: Layers },
      { label: "Audit Reports", path: "/auditor/reports", icon: FileText },
      { label: "Alerts", path: "/auditor/alerts", icon: AlertTriangle },
      { label: "Settings", path: "/auditor/settings", icon: Settings }
    ]
  };

  const navItems = navConfigs[role] || navConfigs.ADMIN;

  const getRoleBadge = () => {
    switch (role) {
      case "ADMIN":
        return { text: "Admin", subtitle: "System Administrator", color: "bg-purple-500/20 text-purple-400 border-purple-500/30" };
      case "MANAGER":
        return { text: "Manager", subtitle: "Engineering Dept.", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" };
      case "EMPLOYEE":
        return { text: currentUser?.name || "Satyaa Prakash", subtitle: "Software Engineer • BEL0123", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" };
      case "AUDITOR":
        return { text: "Auditor", subtitle: "Audit Department", color: "bg-orange-500/20 text-orange-400 border-orange-500/30" };
      default:
        return { text: role, subtitle: "SecureChain Node", color: "bg-slate-700 text-slate-300" };
    }
  };

  const badgeInfo = getRoleBadge();

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-xs lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-[#0F172A] border-r border-slate-800 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Logo */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-slate-800/80">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600/30 transition-all shadow-xs">
              <Shield className="w-4 h-4 fill-indigo-500/30 text-indigo-400" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-white">SecureChain</span>
              <span className="block text-[10px] uppercase font-mono tracking-widest text-indigo-400/80 -mt-1">
                BEL Enterprise
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {role} Navigation
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path !== `/${role.toLowerCase()}/dashboard` && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileOpen && setIsMobileOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-sm font-semibold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Quick Demo Role Switcher */}
        <div className="p-3 mx-3 mb-2 rounded-lg bg-slate-900/90 border border-slate-800 text-xs">
          <div className="flex items-center justify-between text-slate-400 font-semibold mb-2">
            <span>Demo Switcher</span>
            <button
              onClick={resetAllDemoData}
              title="Reset Demo Data"
              className="text-slate-500 hover:text-indigo-400 transition-colors p-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {["ADMIN", "MANAGER", "EMPLOYEE", "AUDITOR"].map((r) => (
              <button
                key={r}
                onClick={() => {
                  switchRole(r);
                  navigate(`/${r.toLowerCase()}/dashboard`);
                }}
                className={`px-2 py-1 rounded text-[11px] font-semibold transition-all text-center ${
                  role === r
                    ? "bg-indigo-600 text-white font-bold"
                    : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom User Profile */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950/40">
          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="relative shrink-0">
                <img
                  src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
                  alt={badgeInfo.text}
                  className="w-9 h-9 rounded-full object-cover border border-slate-700"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-900" />
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-semibold text-white truncate">{badgeInfo.text}</div>
                <div className="text-[11px] text-slate-400 truncate">{badgeInfo.subtitle}</div>
              </div>
            </div>

            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              title="Disconnect Wallet & Log Out"
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-md transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
