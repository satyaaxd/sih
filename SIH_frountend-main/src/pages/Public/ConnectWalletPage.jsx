import React, { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Shield, ArrowLeft, Lock, CheckCircle2, AlertCircle, RefreshCw, Sparkles, Key } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { hasMetaMask, shortenAddress, DEMO_WALLETS } from "../../services/wallet";

export const ConnectWalletPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { selectedRole, selectRole, loginWithWallet } = useAuth();

  const roleParam = searchParams.get("role") || selectedRole || "EMPLOYEE";

  useEffect(() => {
    if (roleParam) {
      selectRole(roleParam.toUpperCase());
    }
  }, [roleParam]);

  const [isConnecting, setIsConnecting] = useState(false);
  const [signingStep, setSigningStep] = useState(false); // true when signing challenge
  const [connectedAddress, setConnectedAddress] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isMetaMaskAvailable, setIsMetaMaskAvailable] = useState(false);

  useEffect(() => {
    setIsMetaMaskAvailable(hasMetaMask());
  }, []);

  const handleConnect = async (useDemo = false) => {
    setErrorMsg("");
    setIsConnecting(true);

    try {
      if (!useDemo && !isMetaMaskAvailable) {
        // Fallback to demo mode if MetaMask is not installed
        useDemo = true;
      }

      setSigningStep(true);
      const res = await loginWithWallet(useDemo);
      setConnectedAddress(res.address);

      // Short delay for user to see verified checkmark
      await new Promise((r) => setTimeout(r, 900));

      // Redirect to respective dashboard
      const targetRole = roleParam.toLowerCase();
      navigate(`/${targetRole}/dashboard`);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "Wallet connection was rejected.");
      setSigningStep(false);
    } finally {
      setIsConnecting(false);
    }
  };

  const roleDisplay = roleParam.toUpperCase();

  const getRoleTheme = () => {
    switch (roleDisplay) {
      case "ADMIN":
        return { badge: "bg-purple-100 text-purple-800 border-purple-200", button: "bg-purple-600 hover:bg-purple-700" };
      case "MANAGER":
        return { badge: "bg-blue-100 text-blue-800 border-blue-200", button: "bg-blue-600 hover:bg-blue-700" };
      case "EMPLOYEE":
        return { badge: "bg-emerald-100 text-emerald-800 border-emerald-200", button: "bg-emerald-600 hover:bg-emerald-700" };
      case "AUDITOR":
        return { badge: "bg-orange-100 text-orange-800 border-orange-200", button: "bg-orange-600 hover:bg-orange-700" };
      default:
        return { badge: "bg-indigo-100 text-indigo-800 border-indigo-200", button: "bg-indigo-600 hover:bg-indigo-700" };
    }
  };

  const theme = getRoleTheme();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col justify-between">
      {/* Top Header */}
      <header className="max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600">
            <Shield className="w-5 h-5 fill-indigo-600/10 text-indigo-600" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">SecureChain</span>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </header>

      {/* Main Connect Content */}
      <main className="max-w-md w-full mx-auto px-6 py-8 flex flex-col items-center text-center">
        {/* Title */}
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
          Connect Your Wallet
        </h1>
        <p className="text-xs text-slate-500 max-w-sm mb-6">
          Connect your MetaMask wallet to continue to SecureChain and access your dashboard.
        </p>

        {/* Selected Role Pill */}
        <div className="mb-6 flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Authenticating as:</span>
          <span className={`text-xs font-bold px-3 py-0.5 rounded-full border uppercase tracking-wider ${theme.badge}`}>
            {roleDisplay}
          </span>
        </div>

        {errorMsg && (
          <div className="w-full mb-6 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2 text-left">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Connection Notice:</span> {errorMsg}
            </div>
          </div>
        )}

        {/* Main Card */}
        <div className="w-full bg-white rounded-2xl border border-slate-200/90 p-8 shadow-sm flex flex-col items-center">
          {/* MetaMask Fox SVG */}
          <div className="w-20 h-20 mb-6 flex items-center justify-center">
            <svg viewBox="0 0 318.6 318.6" className="w-full h-full drop-shadow-md">
              <polygon fill="#E2761B" stroke="#E2761B" strokeWidth="2" points="274.1,35.5 174.6,109.4 193,65.8" />
              <polygon fill="#E4761B" stroke="#E4761B" strokeWidth="2" points="44.4,35.5 143.1,110.1 125.6,65.8" />
              <polygon fill="#D7C1B3" stroke="#D7C1B3" strokeWidth="2" points="238.3,206.8 211.8,247.4 268.5,263 284.8,207.7" />
              <polygon fill="#233447" stroke="#233447" strokeWidth="2" points="33.9,207.7 50.1,263 106.8,247.4 80.3,206.8" />
              <polygon fill="#CD6116" stroke="#CD6116" strokeWidth="2" points="106.8,247.4 140.6,230.9 111.4,208.1" />
              <polygon fill="#E4751F" stroke="#E4751F" strokeWidth="2" points="178,230.9 211.8,247.4 207.2,208.1" />
              <polygon fill="#E4761B" stroke="#E4761B" strokeWidth="2" points="44.4,35.5 50.1,263 80.3,206.8 125.6,65.8" />
              <polygon fill="#E4761B" stroke="#E4761B" strokeWidth="2" points="274.1,35.5 193,65.8 238.3,206.8 268.5,263" />
              <polygon fill="#F6851B" stroke="#F6851B" strokeWidth="2" points="174.6,109.4 274.1,35.5 238.3,206.8 207.2,208.1 180.8,173.3" />
              <polygon fill="#F6851B" stroke="#F6851B" strokeWidth="2" points="44.4,35.5 143.1,110.1 137.8,173.3 111.4,208.1 80.3,206.8" />
              <polygon fill="#C0AD9E" stroke="#C0AD9E" strokeWidth="2" points="106.8,247.4 143.7,282.8 141.2,251.2" />
              <polygon fill="#161616" stroke="#161616" strokeWidth="2" points="177.4,251.2 174.9,282.8 211.8,247.4" />
              <polygon fill="#763D16" stroke="#763D16" strokeWidth="2" points="111.4,208.1 140.6,230.9 144.1,192.1" />
              <polygon fill="#763D16" stroke="#763D16" strokeWidth="2" points="178,230.9 207.2,208.1 174.5,192.1" />
              <polygon fill="#F6851B" stroke="#F6851B" strokeWidth="2" points="144.1,192.1 140.6,230.9 178,230.9 174.5,192.1" />
            </svg>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-1.5">
            Connect MetaMask
          </h3>
          <p className="text-xs text-slate-500 max-w-xs mb-6">
            SecureChain uses MetaMask to verify your identity and role on the blockchain.
          </p>

          {/* Primary Action Button */}
          {!signingStep ? (
            <div className="w-full space-y-2.5">
              <button
                onClick={() => handleConnect(false)}
                disabled={isConnecting}
                className="w-full py-3 px-4 rounded-xl text-xs font-semibold text-white bg-[#6366F1] hover:bg-[#4F46E5] transition-all shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2"
              >
                {isConnecting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Connecting Wallet...</span>
                  </>
                ) : (
                  <>
                    <span>Connect MetaMask</span>
                  </>
                )}
              </button>

              {/* Seamless SIH Demo Mode Option */}
              <button
                onClick={() => handleConnect(true)}
                disabled={isConnecting}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>1-Click Demo Connect ({shortenAddress(DEMO_WALLETS[roleDisplay])})</span>
              </button>
            </div>
          ) : (
            <div className="w-full py-3 px-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-800">
                <RefreshCw className="w-4 h-4 text-indigo-600 animate-spin" />
                <span>Sign message to verify your wallet...</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Challenge Nonce generated. Verifying role cryptographic binding.
              </p>
              {connectedAddress && (
                <div className="text-[11px] font-mono text-emerald-600 bg-emerald-50 py-1 px-2 rounded border border-emerald-200 flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Wallet Verified: {shortenAddress(connectedAddress)}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Security Info Pill Below Card */}
        <div className="w-full mt-6 p-4 rounded-xl bg-slate-100/80 border border-slate-200 flex items-center gap-3 text-left">
          <div className="p-2 rounded-lg bg-slate-200/80 text-slate-700 shrink-0">
            <Lock className="w-4 h-4" />
          </div>
          <div className="text-[11px] text-slate-600 leading-snug">
            <span className="font-semibold text-slate-800 block">Your connection is secure and encrypted.</span>
            We never store your private key or access your funds.
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-slate-400">
        SecureChain Enterprise Identity Protocol • BEL Private Validator
      </footer>
    </div>
  );
};
