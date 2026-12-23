import React, { useState, useEffect } from "react";
import { KeyRound, ShieldCheck, AlertTriangle, CheckCircle2, RefreshCw, Lock, Unlock } from "lucide-react";

interface BybitAuthenticatorProps {
  onAuthenticated?: () => void;
}

export const BybitAuthenticator: React.FC<BybitAuthenticatorProps> = ({ onAuthenticated }) => {
  const [apiKey, setApiKey] = useState<string>("");
  const [apiSecret, setApiSecret] = useState<string>("");
  const [isTestnet, setIsTestnet] = useState<boolean>(false);
  const [showSecret, setShowSecret] = useState<boolean>(false);
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const [authResult, setAuthResult] = useState<any | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  useEffect(() => {
    // Check initial status
    fetch("/api/bybit/status")
      .then(res => res.json())
      .then(data => {
        if (data.connected) {
          setIsConnected(true);
          setAuthResult({
            success: true,
            status: "BYBIT LIVE — CONNECTED",
            message: "Active session authenticated via V5 API signature.",
            accountType: "UNIFIED",
          });
        }
      })
      .catch(() => {});
  }, []);

  const handleAuthenticate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setAuthResult(null);

    try {
      // Configure credentials on server proxy
      const configRes = await fetch("/api/bybit/configure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey: apiKey.trim(),
          apiSecret: apiSecret.trim(),
          isTestnet,
        }),
      });

      const configData = await configRes.json();
      if (!configData.success) {
        setAuthResult({
          success: false,
          status: "AUTHENTICATION_FAILED",
          retCode: -1,
          retMsg: configData.error || "Failed to configure credentials on server",
        });
        setIsAuthenticating(false);
        return;
      }

      // Now test the V5 wallet balance endpoint handshake
      const testRes = await fetch("/api/bybit/wallet");
      const testData = await testRes.json();

      if (testRes.ok && testData.success) {
        setIsConnected(true);
        setAuthResult({
          success: true,
          status: "AUTHENTICATION_SUCCESSFUL",
          retCode: 0,
          retMsg: "V5 API Handshake & HMAC-SHA256 Signature Verified Successfully",
          totalEquity: testData.totalEquity,
          totalWalletBalance: testData.totalWalletBalance,
          accountType: "UNIFIED",
          rawPayload: testData,
        });
        if (onAuthenticated) {
          onAuthenticated();
        }
      } else {
        setIsConnected(false);
        setAuthResult({
          success: false,
          status: "HANDSHAKE_REJECTED",
          retCode: testData.retCode || 10003,
          retMsg: testData.error || "Bybit V5 Authentication Rejected (Check API Key Permissions or IP whitelist)",
          rawPayload: testData,
        });
      }
    } catch (err: any) {
      setIsConnected(false);
      setAuthResult({
        success: false,
        status: "NETWORK_ERROR",
        retCode: -999,
        retMsg: err.message || "Failed to communicate with Bybit V5 proxy",
      });
    } finally {
      setIsAuthenticating(false);
    }
  };

  return (
    <div className="bg-slate-900 border-2 border-emerald-500/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 font-mono text-xs">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-100">
              BybitAuthenticator — V5 API Handshake & Authorization
            </h3>
            <span className="text-[10px] text-slate-400">
              Validates BYBIT_API_KEY & BYBIT_SECRET_KEY against live Bybit endpoint before engine initiation
            </span>
          </div>
        </div>

        <div className={`px-3 py-1.5 rounded-xl border font-bold text-[11px] flex items-center gap-2 ${
          isConnected 
            ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" 
            : "bg-amber-500/20 text-amber-300 border-amber-500/40"
        }`}>
          {isConnected ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-amber-400" />}
          <span>{isConnected ? "AUTHENTICATED & VERIFIED" : "PENDING AUTHENTICATION"}</span>
        </div>
      </div>

      <form onSubmit={handleAuthenticate} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Bybit API Key</label>
            <div className="relative">
              <input
                type="text"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter Bybit Live API Key..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 font-mono text-xs"
              />
              <Lock className="absolute right-3 top-3.5 w-4 h-4 text-slate-600" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Bybit API Secret</label>
            <div className="relative">
              <input
                type={showSecret ? "text" : "password"}
                value={apiSecret}
                onChange={(e) => setApiSecret(e.target.value)}
                placeholder="Enter Bybit Live API Secret..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 font-mono text-xs pr-10"
              />
              <button
                type="button"
                onClick={() => setShowSecret(!showSecret)}
                className="absolute right-3 top-3 text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                {showSecret ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <label className="flex items-center gap-2 cursor-pointer text-slate-300 text-xs">
            <input
              type="checkbox"
              checked={isTestnet}
              onChange={(e) => setIsTestnet(e.target.checked)}
              className="rounded bg-slate-950 border-slate-700 text-emerald-500 focus:ring-emerald-500"
            />
            <span>Use Bybit Testnet (Uncheck for Live Unified Trading Mainnet)</span>
          </label>

          <button
            type="submit"
            disabled={isAuthenticating}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl transition shadow-lg flex items-center gap-2 cursor-pointer disabled:opacity-50 text-xs"
          >
            <RefreshCw className={`w-4 h-4 ${isAuthenticating ? "animate-spin" : ""}`} />
            <span>{isAuthenticating ? "Verifying V5 Handshake..." : "Validate V5 Handshake & Authenticate"}</span>
          </button>
        </div>
      </form>

      {authResult && (
        <div className={`p-4 rounded-2xl border space-y-3 ${
          authResult.success ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-200" : "bg-rose-500/10 border-rose-500/40 text-rose-200"
        }`}>
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <div className="flex items-center gap-2 font-bold">
              {authResult.success ? <ShieldCheck className="w-5 h-5 text-emerald-400" /> : <AlertTriangle className="w-5 h-5 text-rose-400" />}
              <span>{authResult.status}</span>
            </div>
            <span className="text-[10px] font-mono">
              retCode: {authResult.retCode ?? 0}
            </span>
          </div>

          <div className="text-xs leading-relaxed">
            {authResult.retMsg}
          </div>

          {authResult.success && authResult.totalEquity && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Unified Equity</span>
                <div className="text-sm font-black text-emerald-400 font-mono">${authResult.totalEquity} USD</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Wallet Balance</span>
                <div className="text-sm font-black text-cyan-300 font-mono">${authResult.totalWalletBalance} USD</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Account Type</span>
                <div className="text-sm font-black text-amber-300 font-mono">UNIFIED</div>
              </div>
            </div>
          )}

          {authResult.rawPayload && (
            <div className="space-y-1 pt-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Raw Handshake Response</span>
              <pre className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[10px] font-mono text-cyan-300 overflow-x-auto max-h-40">
                {JSON.stringify(authResult.rawPayload, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
