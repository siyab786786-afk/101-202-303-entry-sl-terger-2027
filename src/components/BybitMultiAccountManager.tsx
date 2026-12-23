import React, { useState, useEffect, useCallback } from "react";
import {
  KeyRound,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Unlock,
  RefreshCw,
  Plus,
  Trash2,
  Copy,
  Check,
  Server,
  AlertTriangle,
  Wifi,
  WifiOff,
  CheckCircle2,
  Globe,
} from "lucide-react";

type BybitEnvironment = "uae" | "global" | "testnet" | "demo";

const ENV_META: Record<BybitEnvironment, { label: string; url: string }> = {
  uae: { label: "Bybit UAE Mainnet", url: "https://api.bybit.ae" },
  global: { label: "Bybit Global Mainnet", url: "https://api.bybit.com" },
  testnet: { label: "Bybit Testnet", url: "https://api-testnet.bybit.com" },
  demo: { label: "Bybit Demo Trading", url: "https://api-demo.bybit.com" },
};

interface CoinBalance {
  coin: string;
  walletBalance: number;
  equity: number;
  usdValue: number;
}

interface AccountStatus {
  id: string;
  label: string;
  role: "MAIN" | "SUB";
  environment?: BybitEnvironment;
  environmentLabel?: string;
  baseUrl?: string;
  isTestnet: boolean;
  readOnly: boolean;
  maskedKey: string;
  isActive: boolean;
  createdAt: string;
  connected?: boolean;
  latencyMs?: number;
  error?: string | null;
  equity?: number | null;
  walletBalance?: number | null;
  availableBalance?: number | null;
  readOnlyBybit?: boolean | null;
  ipRestricted?: boolean | null;
  ipsCount?: number;
  expiredAt?: string | null;
  withdrawAllowed?: boolean;
  coins?: CoinBalance[];
}

interface PublicCheckResult {
  success: boolean;
  environment: BybitEnvironment;
  environmentLabel: string;
  baseUrl: string;
  endpoint: string;
  httpStatus: number;
  retCode: number;
  retMsg: string;
  timeSecond: string | null;
  latencyMs: number;
  checkedAt: string;
}

export const BybitMultiAccountManager: React.FC = () => {
  const [accounts, setAccounts] = useState<AccountStatus[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);

  // Live unauthenticated public time check (defaults to Bybit UAE Mainnet)
  const [publicCheck, setPublicCheck] = useState<PublicCheckResult | null>(null);
  const [checkingPublic, setCheckingPublic] = useState<boolean>(false);

  // Add account form — defaulted for Bybit UAE Main Account Read-Only
  const [label, setLabel] = useState("SRBMPR-App01-ReadOnly");
  const [role, setRole] = useState<"MAIN" | "SUB">("MAIN");
  const [environment, setEnvironment] = useState<BybitEnvironment>("uae");
  const [apiKey, setApiKey] = useState("");
  const [apiSecret, setApiSecret] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const apiBaseUrl = origin ? `${origin}/api/bybit` : "/api/bybit";
  const selectedMeta = ENV_META[environment];

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      setErrorMsg("Clipboard permission denied. Copy the URL manually.");
    }
  };

  const runPublicCheck = useCallback(async (env: BybitEnvironment) => {
    setCheckingPublic(true);
    try {
      const res = await fetch(`/api/bybit/public-check?environment=${encodeURIComponent(env)}`);
      const data = await res.json();
      setPublicCheck(data);
    } catch (err: any) {
      setPublicCheck({
        success: false,
        environment: env,
        environmentLabel: ENV_META[env].label,
        baseUrl: ENV_META[env].url,
        endpoint: "/v5/market/time",
        httpStatus: 0,
        retCode: -1,
        retMsg: err?.message || "Network error contacting server",
        timeSecond: null,
        latencyMs: 0,
        checkedAt: new Date().toISOString(),
      });
    } finally {
      setCheckingPublic(false);
    }
  }, []);

  const fetchStatuses = useCallback(async (isManual = false) => {
    if (isManual) setRefreshing(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/bybit/accounts/statuses");
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Failed to load Bybit account statuses.");
      } else {
        setAccounts(Array.isArray(data.accounts) ? data.accounts : []);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Network error loading account statuses.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchStatuses(false);
    runPublicCheck("uae");
  }, [fetchStatuses, runPublicCheck]);

  const handleAddAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!apiKey.trim() || !apiSecret.trim()) {
      setErrorMsg("Both API Key and API Secret are required.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bybit/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          label: label.trim() || (role === "MAIN" ? "SRBMPR-App01-ReadOnly" : "SUB Account"),
          role,
          environment,
          apiKey: apiKey.trim(),
          apiSecret: apiSecret.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Bybit rejected this API key.");
      } else {
        setSuccessMsg(data.message || "Account verified and added in Read-Only lock mode.");
        setApiKey("");
        setApiSecret("");
        await fetchStatuses(false);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Network error verifying credentials.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleActivate = async (id: string) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const res = await fetch(`/api/bybit/accounts/${encodeURIComponent(id)}/activate`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Failed to switch active account.");
      } else {
        setSuccessMsg(`Active account switched to ${data.account?.label || id}.`);
        setAccounts((prev) => prev.map((a) => ({ ...a, isActive: a.id === id })));
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Network error switching active account.");
    }
  };

  const handleToggleMode = async (account: AccountStatus) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    const nextReadOnly = !account.readOnly;
    try {
      const res = await fetch(`/api/bybit/accounts/${encodeURIComponent(account.id)}/mode`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ readOnly: nextReadOnly }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Failed to update account lock mode.");
      } else {
        setAccounts((prev) =>
          prev.map((a) => (a.id === account.id ? { ...a, readOnly: nextReadOnly } : a))
        );
        setSuccessMsg(
          nextReadOnly
            ? `${account.label} locked to Read-Only mode. No orders can be placed.`
            : `${account.label} unlocked for live order dispatch.`
        );
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Network error updating lock mode.");
    }
  };

  const handleRemove = async (id: string) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const res = await fetch(`/api/bybit/accounts/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Failed to remove account.");
      } else {
        setConfirmRemoveId(null);
        setSuccessMsg("Account removed from server memory.");
        await fetchStatuses(false);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Network error removing account.");
    }
  };

  const activeAccount = accounts.find((a) => a.isActive) || accounts[0] || null;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">
              Bybit UAE Main Account — Read-Only Connection
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Connect your Bybit UAE Main Account (<code className="text-emerald-300">https://api.bybit.ae</code>) in Read-Only mode to verify your real wallet balance. No orders are placed and the original SRBMPR One-Second Algorithm is unchanged.
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            fetchStatuses(true);
            runPublicCheck(environment);
          }}
          disabled={refreshing || checkingPublic}
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-50 self-start md:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing || checkingPublic ? "animate-spin" : ""}`} />
          <span>{refreshing ? "Refreshing..." : "Refresh All Statuses"}</span>
        </button>
      </div>

      {/* Real Connection Status Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>Public Time API ({publicCheck?.baseUrl || selectedMeta.url})</span>
            </div>
            {checkingPublic && !publicCheck ? (
              <div className="text-xs text-slate-400">Checking live endpoint...</div>
            ) : publicCheck?.success ? (
              <div className="text-xs text-emerald-400 font-semibold">
                HTTP {publicCheck.httpStatus} · retCode {publicCheck.retCode} · {publicCheck.latencyMs}ms
              </div>
            ) : (
              <div className="text-xs text-rose-400 font-semibold">
                {publicCheck ? `HTTP ${publicCheck.httpStatus} · ${publicCheck.retMsg}` : "Not checked yet"}
              </div>
            )}
          </div>
          <button
            onClick={() => runPublicCheck(environment)}
            disabled={checkingPublic}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-semibold text-slate-200 cursor-pointer disabled:opacity-50 shrink-0"
          >
            {checkingPublic ? "Testing..." : "Test Time API"}
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Private Account Status</span>
            </div>
            {activeAccount?.connected ? (
              <div className="text-xs text-emerald-400 font-semibold">
                Connected ({activeAccount.label}) ·{" "}
                {activeAccount.readOnly ? "Read-Only Lock Active (Orders Off)" : "Orders Unlocked"}
              </div>
            ) : (
              <div className="text-xs text-amber-300 font-semibold">
                Not Connected — Waiting for Read-Only API Credentials
              </div>
            )}
          </div>
          <div className="text-right font-mono text-xs text-slate-200 shrink-0">
            {activeAccount?.connected && typeof activeAccount.equity === "number"
              ? `$${activeAccount.equity.toFixed(4)}`
              : "—"}
            <div className="text-[10px] text-slate-500 font-sans">Unified Equity</div>
          </div>
        </div>
      </div>

      {/* Honest IP & Security Notice */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-100/90 space-y-1.5 leading-relaxed">
          <p className="font-semibold text-amber-300">
            No Fixed Static IP on Cloud Run — Read-Only Testing Notice
          </p>
          <p>
            This hosted app uses dynamic outbound IPs. If Bybit UAE requires an IP whitelist, run <code className="px-1 py-0.5 rounded bg-slate-950/70 text-amber-200">server.ts</code> on your local PC or a fixed-IP VPS and whitelist that IP.
          </p>
          <p className="text-amber-200/80">
            Keep <strong>Read-Only</strong> enabled, <strong>Read-Write OFF</strong>, and <strong>Withdrawal OFF</strong>. Never paste your API Secret in chat — enter it only in the secure password field below or in server environment variables (<code className="px-1 py-0.5 rounded bg-slate-950/70 text-amber-200">BYBIT_ENV=uae</code>, <code className="px-1 py-0.5 rounded bg-slate-950/70 text-amber-200">BYBIT_API_KEY</code>, <code className="px-1 py-0.5 rounded bg-slate-950/70 text-amber-200">BYBIT_SECRET_KEY</code>).
          </p>
        </div>
      </div>

      {/* Copy-Ready URLs */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          <Server className="w-3.5 h-3.5 text-emerald-400" />
          <span>Endpoints &amp; URLs (Copy Ready)</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { id: "uae", label: "Bybit UAE Mainnet URL", value: ENV_META.uae.url },
            { id: "proxy", label: "Backend API Base", value: apiBaseUrl },
            { id: "app", label: "App URL", value: origin || "Current browser origin" },
          ].map((item) => (
            <div
              key={item.id}
              className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-400">
                  {item.label}
                </span>
                <button
                  onClick={() => copyValue(item.id, item.value)}
                  className="text-[11px] px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === item.id ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <code className="text-[11px] text-emerald-300 break-all font-mono">
                {item.value}
              </code>
            </div>
          ))}
        </div>
      </div>

      {/* Feedback Messages */}
      {errorMsg && (
        <div className="bg-rose-500/10 border border-rose-500/40 rounded-lg p-3 flex items-center gap-2 text-xs text-rose-200">
          <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
      {successMsg && (
        <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-lg p-3 flex items-center gap-2 text-xs text-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Add Main / Sub-Account Form */}
      <form
        onSubmit={handleAddAccount}
        className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
      >
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-slate-100">
              Connect Bybit Account (Verified Read-Only Balance Check)
            </h3>
          </div>
          <span className="text-[11px] text-emerald-300 flex items-center gap-1">
            <Lock className="w-3 h-3" />
            Orders Locked (Read-Only Default)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div className="md:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              API Key Label
            </label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="SRBMPR-App01-ReadOnly"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as "MAIN" | "SUB")}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
            >
              <option value="MAIN">MAIN Account</option>
              <option value="SUB">SUB Account</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              Bybit Endpoint
            </label>
            <select
              value={environment}
              onChange={(e) => {
                const next = e.target.value as BybitEnvironment;
                setEnvironment(next);
                runPublicCheck(next);
              }}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
            >
              <option value="uae">Bybit UAE Mainnet (api.bybit.ae)</option>
              <option value="global">Bybit Global Mainnet (api.bybit.com)</option>
              <option value="testnet">Bybit Testnet (api-testnet.bybit.com)</option>
              <option value="demo">Bybit Demo Trading (api-demo.bybit.com)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              API Key
            </label>
            <input
              type="password"
              autoComplete="off"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter Bybit Read-Only API Key (server memory only)"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 text-xs font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              API Secret
            </label>
            <input
              type="password"
              autoComplete="off"
              value={apiSecret}
              onChange={(e) => setApiSecret(e.target.value)}
              placeholder="Enter Bybit API Secret (never returned to browser)"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 text-xs font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{submitting ? "Verifying Wallet Balance..." : "Verify Balance & Connect (Read-Only)"}</span>
          </button>
        </div>
      </form>

      {/* Connected Accounts Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-sm font-bold text-slate-100">
            Connected Accounts ({accounts.length})
          </h3>
          <span className="text-[11px] text-slate-400">
            Live read-only checks: GET /v5/account/wallet-balance &amp; GET /v5/user/query-api
          </span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-xs text-slate-400">
            Loading account statuses from server...
          </div>
        ) : accounts.length === 0 ? (
          <div className="p-8 text-center space-y-2">
            <WifiOff className="w-6 h-6 text-slate-500 mx-auto" />
            <p className="text-sm font-semibold text-slate-300">
              No Bybit UAE account connected yet
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Enter your <strong className="text-slate-300">SRBMPR-App01-ReadOnly</strong> API Key &amp; Secret above (or configure <code className="text-slate-300">BYBIT_ENV=uae</code>, <code className="text-slate-300">BYBIT_API_KEY</code>, and <code className="text-slate-300">BYBIT_SECRET_KEY</code> in your server environment) to display your real wallet balance.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950/70 text-slate-400 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="px-4 py-3">Account</th>
                  <th className="px-4 py-3">Role / Endpoint</th>
                  <th className="px-4 py-3">Key</th>
                  <th className="px-4 py-3">Status / Latency</th>
                  <th className="px-4 py-3">Equity / Wallet</th>
                  <th className="px-4 py-3">Available &amp; Coins</th>
                  <th className="px-4 py-3">Security Checks</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {accounts.map((acc) => (
                  <tr
                    key={acc.id}
                    className={acc.isActive ? "bg-emerald-500/5" : "hover:bg-slate-800/40"}
                  >
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-100 flex items-center gap-2">
                        <span>{acc.label}</span>
                        {acc.isActive && (
                          <span className="text-[10px] font-bold text-emerald-400">
                            ACTIVE
                          </span>
                        )}
                      </div>
                      {acc.error && (
                        <div className="text-[10px] text-rose-400 mt-0.5 max-w-[220px] truncate" title={acc.error}>
                          {acc.error}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      <div>{acc.role}</div>
                      <div className="text-[10px] text-emerald-400">
                        {acc.environmentLabel || (acc.isTestnet ? "Testnet" : "Mainnet")}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        {acc.baseUrl || ""}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-400">
                      {acc.maskedKey}
                    </td>
                    <td className="px-4 py-3">
                      {acc.connected ? (
                        <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                          <Wifi className="w-3.5 h-3.5" />
                          <span>Online</span>
                          {typeof acc.latencyMs === "number" && (
                            <span className="text-[10px] text-slate-400 font-normal">
                              ({acc.latencyMs}ms)
                            </span>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-rose-400 font-semibold">
                          <WifiOff className="w-3.5 h-3.5" />
                          <span>Offline</span>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-100 space-y-0.5">
                      <div>
                        {typeof acc.equity === "number" ? `$${acc.equity.toFixed(4)}` : "—"}
                        <span className="text-[10px] text-slate-500 font-sans ml-1">eq</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {typeof acc.walletBalance === "number" ? `$${acc.walletBalance.toFixed(4)}` : "—"}
                        <span className="text-[10px] text-slate-500 font-sans ml-1">wal</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-300 space-y-1">
                      <div>
                        {typeof acc.availableBalance === "number"
                          ? `$${acc.availableBalance.toFixed(4)}`
                          : "—"}
                      </div>
                      {Array.isArray(acc.coins) && acc.coins.length > 0 && (
                        <div className="text-[10px] text-slate-400 space-y-0.5">
                          {acc.coins.slice(0, 4).map((c) => (
                            <div key={c.coin}>
                              {c.coin}: {c.walletBalance.toFixed(4)}
                            </div>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 space-y-1 text-[10px]">
                      <div className={acc.withdrawAllowed ? "text-rose-400 font-bold" : "text-emerald-400"}>
                        Withdrawal: {acc.withdrawAllowed ? "ON (TURN OFF!)" : "OFF"}
                      </div>
                      <div className={acc.ipRestricted ? "text-emerald-400" : "text-amber-400"}>
                        IP Whitelist:{" "}
                        {acc.ipRestricted === null
                          ? "Unknown"
                          : acc.ipRestricted
                          ? `Yes (${acc.ipsCount || 0})`
                          : "Unrestricted"}
                      </div>
                      <div className="text-slate-400">
                        Bybit Key:{" "}
                        {acc.readOnlyBybit === null
                          ? "Unknown"
                          : acc.readOnlyBybit
                          ? "Read-Only"
                          : "Read-Write"}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5 flex-wrap">
                        {!acc.isActive && (
                          <button
                            onClick={() => handleActivate(acc.id)}
                            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-100 text-[11px] font-semibold cursor-pointer"
                          >
                            Use
                          </button>
                        )}
                        <button
                          onClick={() => handleToggleMode(acc)}
                          className={`px-2.5 py-1 rounded text-[11px] font-semibold flex items-center gap-1 cursor-pointer ${
                            acc.readOnly
                              ? "bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500/25"
                              : "bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25"
                          }`}
                          title={
                            acc.readOnly
                              ? "Order execution locked. Click to allow trading."
                              : "Order execution enabled. Click to lock Read-Only."
                          }
                        >
                          {acc.readOnly ? (
                            <>
                              <Lock className="w-3 h-3" />
                              <span>Read-Only</span>
                            </>
                          ) : (
                            <>
                              <Unlock className="w-3 h-3" />
                              <span>Live</span>
                            </>
                          )}
                        </button>
                        {confirmRemoveId === acc.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleRemove(acc.id)}
                              className="px-2 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setConfirmRemoveId(null)}
                              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmRemoveId(acc.id)}
                            className="p-1.5 rounded bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 cursor-pointer"
                            title="Remove account from server memory"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
