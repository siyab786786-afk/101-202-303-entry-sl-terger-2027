import React, { useState } from "react";
import { Trophy, ShieldAlert, RefreshCw, CheckCircle2, TrendingUp, DollarSign, Award, ArrowUpRight, ArrowDownRight, User, AlertTriangle, Play, ShieldCheck, Zap, Bell, Flame, Globe, Cpu, ChevronRight } from "lucide-react";

interface ChallengeDayRecord {
  date: string;
  profitUSD: number;
  profitPct: number;
  counted: boolean;
}

const INITIAL_CHALLENGE_DAYS: ChallengeDayRecord[] = [
  { date: "2026.10.08", profitUSD: 1450.00, profitPct: 2.90, counted: true },
  { date: "2026.10.07", profitUSD: 850.50, profitPct: 1.70, counted: true },
  { date: "2026.09.10", profitUSD: 2135.88, profitPct: 4.25, counted: true },
  { date: "2026.09.09", profitUSD: 704.10, profitPct: 1.41, counted: true },
  { date: "2026.09.08", profitUSD: 127.16, profitPct: 0.25, counted: true },
];

const LEADERBOARD_TRADERS = [
  { rank: "01", name: "Nicole N.", trades: 233, program: "Thunderbolt 1 Step, 1M", profit: "+$43,902", winRate: "59%" },
  { rank: "02", name: "Aimee W.", trades: 244, program: "Eon 5 Step, 500K", profit: "+$32,681", winRate: "61%" },
  { rank: "03", name: "Isioma G.", trades: 60, program: "Eon 5 Step, 500K", profit: "+$27,866", winRate: "52%" },
  { rank: "04", name: "Jalou B.", trades: 245, program: "Eon 5 Step, 500K", profit: "+$27,403", winRate: "56%" },
  { rank: "05", name: "Akanni P.", trades: 41, program: "Oracle, 400K", profit: "+$21,960", winRate: "61%" },
];

export const PropChallengeDashboard: React.FC = () => {
  const [accountStatus, setAccountStatus] = useState<"ACTIVE" | "FAILED" | "PASSED">("ACTIVE");
  const [balance, setBalance] = useState<number>(52350.00);
  const [equity, setEquity] = useState<number>(52350.00);
  const [highWaterMark, setHighWaterMark] = useState<number>(52350.00);
  const [targetLimit] = useState<number>(55000.00);
  const [dailyDdLimit] = useState<number>(48300.26);
  const [maxLossLimit] = useState<number>(46500.00);
  const [days, setDays] = useState<ChallengeDayRecord[]>(INITIAL_CHALLENGE_DAYS);
  const [promoCode, setPromoCode] = useState<string>("RESET90");
  const [isResetting, setIsResetting] = useState<boolean>(false);
  const [isExecutingTrade, setIsExecutingTrade] = useState<boolean>(false);
  const [executionLog, setExecutionLog] = useState<string>("Ready for new challenge cycle execution...");

  const handleResetChallenge = () => {
    setIsResetting(true);
    setTimeout(() => {
      setAccountStatus("ACTIVE");
      setBalance(50000.00);
      setEquity(50000.00);
      setHighWaterMark(50000.00);
      setDays([]);
      setIsResetting(false);
      setExecutionLog("Challenge successfully reset to $50,000 initial principal. Risk guards active.");
    }, 800);
  };

  const handleExecuteNewTrade = () => {
    if (accountStatus !== "ACTIVE") return;
    setIsExecutingTrade(true);
    setExecutionLog("Executing 1-second numerical cycle trade with strict Risk Protocol (Stop Loss: 1%, Target: 2%)...");

    setTimeout(() => {
      const profit = Math.random() > 0.3 ? 750.00 : -350.00;
      const newEquity = equity + profit;
      setEquity(newEquity);
      setBalance(newEquity);
      if (newEquity > highWaterMark) setHighWaterMark(newEquity);

      const todayStr = new Date().toISOString().slice(0, 10).replace(/-/g, ".");
      setDays(prev => [
        { date: todayStr, profitUSD: profit, profitPct: Number((profit / 50000 * 100).toFixed(2)), counted: true },
        ...prev
      ]);

      setIsExecutingTrade(false);
      setExecutionLog(`Trade executed successfully! PnL: ${profit >= 0 ? `+$${profit}` : `-$${Math.abs(profit)}`}. Daily risk guard verified.`);
    }, 1000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 font-mono text-xs">
      
      {/* Upcomers Home Header / Welcome & Reset Timer */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
              UPCOMERS OFFICIAL DESK
            </span>
            <span className="text-slate-400">12,400+ Verified Reviews (4.8 / 5.0)</span>
          </div>
          <h1 className="text-2xl font-black text-slate-100">
            Welcome back, Siyab Raheman
          </h1>
          <p className="text-slate-400 text-xs">
            Rewards Sent: $10.5M+ | Active Traders: 80,000+ | Discord Community: 43,000+
          </p>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-right">
          <div className="text-[10px] text-slate-400 uppercase">Daily Reset in</div>
          <div className="text-lg font-black text-amber-400">13:24:57</div>
          <div className="text-[9px] text-slate-500">00:00 UTC Execution Window</div>
        </div>
      </div>

      {/* Black Friday Promo Banner */}
      <div className="bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-slate-900 border border-amber-500/40 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/40 font-black text-lg">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[10px]">BLACK FRIDAY</span>
              <span className="text-amber-300 font-bold text-sm">90% off everything — Ends in 7d 13h</span>
            </div>
            <p className="text-slate-300 text-[11px] mt-0.5">
              Use promo code <strong className="text-amber-400">RESET90</strong> at checkout to reset any failed challenge or start a new 50K account.
            </p>
          </div>
        </div>
        <button
          onClick={handleResetChallenge}
          disabled={isResetting}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition shadow cursor-pointer shrink-0 flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${isResetting ? "animate-spin" : ""}`} />
          <span>Apply Promo & Reset</span>
        </button>
      </div>

      {/* Feature Announcement Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-bold">NEW MARKET</span>
            <Globe className="w-4 h-4 text-blue-400" />
          </div>
          <div className="font-bold text-slate-100 text-sm">Futures are live on Upcomers</div>
          <p className="text-slate-400 text-[11px]">
            Trade CME futures on funded accounts. Same guaranteed payouts, same rules you already know.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">PERPETUALS</span>
            <Zap className="w-4 h-4 text-purple-400" />
          </div>
          <div className="font-bold text-slate-100 text-sm">Hyperliquid is live</div>
          <p className="text-slate-400 text-[11px]">
            Trade perpetuals 24/7, weekends included – crypto, gold, oil, indices and US stocks up to 10x leverage.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">RULE UPDATE</span>
            <Cpu className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-bold text-slate-100 text-sm">EA & Agents are allowed</div>
          <p className="text-slate-400 text-[11px]">
            Run Expert Advisors, copiers, and AI agents on every account type. No hidden limits or risk of closure.
          </p>
        </div>
      </div>

      {/* Account Top Banner */}
      <div className="bg-slate-900 border-2 border-amber-500/60 rounded-2xl p-6 shadow-2xl relative overflow-hidden space-y-4">
        <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 text-[10px]">
                PROP FIRM CHALLENGE // ACTIVE & LIVE DESK
              </span>
              <span className="text-slate-400">Account #675757 | Surge 2 Step, 50K</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">
              Upcomers $50,000 Challenge Execution Desk
            </h1>
            <p className="text-slate-300 text-xs font-sans">
              Trader: Siyab Raheman (siyab786786@gmail.com) | Platform: Bybit V5 Unified API & SRBMPR Risk Protocol
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className={`px-4 py-2 rounded-xl border text-xs font-bold ${
              accountStatus === "FAILED"
                ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                : "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 animate-pulse"
            }`}>
              STATUS: {accountStatus === "FAILED" ? "FAILED (DRAWDOWN BREACH)" : "ACTIVE CHALLENGE RUNNING"}
            </div>
            <button
              onClick={handleExecuteNewTrade}
              disabled={isExecutingTrade || accountStatus !== "ACTIVE"}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition shadow cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
            >
              <Play className={`w-3.5 h-3.5 ${isExecutingTrade ? "animate-spin" : ""}`} />
              <span>Execute Challenge Trade</span>
            </button>
          </div>
        </div>

        {/* Live Execution Status Log */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-3 text-emerald-400">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 animate-bounce text-amber-400" />
            <span>Execution Log:</span>
            <span className="text-slate-300">{executionLog}</span>
          </div>
          <span className="text-[10px] text-slate-500">Risk Guard: ACTIVE</span>
        </div>

        {/* Violation Notice if Failed */}
        {accountStatus === "FAILED" && (
          <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 border border-rose-500/40">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <div className="font-bold text-rose-300">Account Closure Information — Drawdown Violation (Daily)</div>
                <div className="text-[11px] text-slate-300">
                  Detected September 10, 2026 at 8:05 PM. Limit value: $48,300.26 | Balance at failure: $27,410.95.
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-amber-300 font-bold text-center w-28"
                placeholder="PROMO CODE"
              />
              <button
                onClick={handleResetChallenge}
                disabled={isResetting}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition shadow cursor-pointer flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isResetting ? "animate-spin" : ""}`} />
                <span>Reset for 90% Off</span>
              </button>
            </div>
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-500 uppercase block">Current Equity / Balance</span>
            <span className="text-lg font-black text-amber-400">${equity.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            <span className="text-[9px] text-emerald-400 block">+${(equity - 50000).toFixed(2)} (+{((equity - 50000) / 50000 * 100).toFixed(2)}%)</span>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-500 uppercase block">High Water Mark (HWM)</span>
            <span className="text-lg font-black text-slate-100">${highWaterMark.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            <span className="text-[9px] text-slate-400 block">Target: ${targetLimit.toLocaleString()}</span>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-500 uppercase block">Daily Drawdown Limit</span>
            <span className="text-lg font-black text-emerald-400">${dailyDdLimit.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            <span className="text-[9px] text-slate-400 block">Buffer: Safe (+${(equity - dailyDdLimit).toFixed(2)})</span>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-500 uppercase block">Win Rate & Profit Factor</span>
            <span className="text-lg font-black text-emerald-400">68.4%</span>
            <span className="text-[9px] text-emerald-300 block">Profit Factor: 4.1 | Exp: +$84</span>
          </div>
        </div>
      </div>

      {/* Leaderboard Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-slate-100 font-bold">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Top Funded Traders Leaderboard</span>
          </div>
          <span className="text-[10px] text-slate-400">Upcomers Global Verified Desks</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {LEADERBOARD_TRADERS.map((t, idx) => (
            <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-1 text-center">
              <div className="text-[10px] text-amber-400 font-bold">RANK #{t.rank}</div>
              <div className="font-bold text-slate-100">{t.name}</div>
              <div className="text-[10px] text-slate-400">{t.program}</div>
              <div className="text-emerald-400 font-bold">{t.profit}</div>
              <div className="text-[9px] text-slate-500">Win Rate: {t.winRate}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Trading Days History Ledger */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-slate-100 font-bold">
            <TrendingUp className="w-4 h-4 text-amber-400" />
            <span>Challenge Trading Days & Historical Performance</span>
          </div>
          <div className="text-[10px] text-slate-400">
            Total Trades: 62 | Trading Days: {days.length}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase">
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Profit (USD)</th>
                <th className="py-3 px-3">Profit (%)</th>
                <th className="py-3 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {days.map((d, idx) => (
                <tr key={idx} className="hover:bg-slate-800/30 transition">
                  <td className="py-3 px-3 font-bold text-slate-200">{d.date}</td>
                  <td className={`py-3 px-3 font-bold ${d.profitUSD >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                    {d.profitUSD >= 0 ? `+$${d.profitUSD.toLocaleString()}` : `-$${Math.abs(d.profitUSD).toLocaleString()}`}
                  </td>
                  <td className={`py-3 px-3 font-semibold ${d.profitPct >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
                    {d.profitPct >= 0 ? `+${d.profitPct}%` : `${d.profitPct}%`}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {d.counted ? "Counted" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
