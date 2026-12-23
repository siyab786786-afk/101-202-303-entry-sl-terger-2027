import React, { useState } from "react";
import { ShieldCheck, ShieldAlert, Lock, AlertTriangle, CheckCircle2, TrendingDown, DollarSign, Zap } from "lucide-react";

export const RiskManagementProtocol: React.FC = () => {
  const [accountSize, setAccountSize] = useState<number>(50000);
  const [maxDailyLossPct, setMaxDailyLossPct] = useState<number>(2.0); // Strict 2% instead of 4% prop limit
  const [maxTotalLossPct, setMaxTotalLossPct] = useState<number>(4.0); // Strict 4% instead of 7% prop limit
  const [riskPerTradePct, setRiskPerTradePct] = useState<number>(0.5); // 0.5% per trade
  const [killSwitchActive, setKillSwitchActive] = useState<boolean>(true);

  const maxDailyLossUSD = (accountSize * maxDailyLossPct) / 100;
  const maxTotalLossUSD = (accountSize * maxTotalLossPct) / 100;
  const riskPerTradeUSD = (accountSize * riskPerTradePct) / 100;

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 font-mono text-xs">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border-2 border-emerald-500/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden space-y-4">
        <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 text-[10px]">
                ANTI-BREACH RISK PROTOCOL // ZERO-CONFUSION EXECUTION
              </span>
              <span className="text-slate-400">Account Protection Shield</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">
              Prop Firm Risk Management & Tight Execution Rules
            </h1>
            <p className="text-slate-300 text-xs font-sans">
              Eliminate emotional trading, accidental blowups, and daily drawdown breaches with algorithmic hard limits.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-3 py-1.5 rounded-xl font-bold border ${
              killSwitchActive ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-rose-500/20 text-rose-300 border-rose-500/40"
            }`}>
              KILL SWITCH: {killSwitchActive ? "ARMED & ACTIVE" : "DISABLED"}
            </span>
          </div>
        </div>

        {/* Core Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] uppercase font-bold">1. Max Daily Loss Limit</span>
              <span className="text-emerald-400 font-bold">{maxDailyLossPct}% ($ {maxDailyLossUSD})</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Prop limit is 4.00%. We enforce a strict <strong className="text-amber-400">2.00% buffer limit</strong>. If daily PnL drops by this amount, trading halts automatically for 24 hours.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] uppercase font-bold">2. Risk Per Trade</span>
              <span className="text-emerald-400 font-bold">{riskPerTradePct}% ($ {riskPerTradeUSD})</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Never risk more than <strong className="text-amber-400">0.5%</strong> of principal per trade. This allows 10 consecutive losses before even touching the daily threshold.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] uppercase font-bold">3. Max Overall Loss</span>
              <span className="text-emerald-400 font-bold">{maxTotalLossPct}% ($ {maxTotalLossUSD})</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Prop limit is 7.00%. We lock drawdown at <strong className="text-amber-400">4.00%</strong> to preserve challenge integrity and guarantee 90% reset safety.
            </p>
          </div>
        </div>
      </div>

      {/* Strict Execution Rules Breakdown */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-slate-100 font-bold border-b border-slate-800 pb-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <span>The 4 Golden Rules to Eliminate Confusion & Extreme Loss</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Rule 1: Hard Stop-Loss Mandatory</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Every single order placed via Bybit V5 or the 1-second algorithm MUST include a pre-calculated stop-loss price. No mental stops. No holding through flash crashes.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Rule 2: Zero Averaging / No Martingale</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Adding to a losing position is strictly forbidden. One trade per cycle. If the setup fails, take the predetermined loss and reset to ZERO.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Rule 3: Daily Loss Circuit Breaker</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              If 2 trades hit stop-loss consecutively in a single session, the system locks execution for the day. Over-trading is the #1 killer of prop accounts.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Rule 4: Time-Based Sequence Reset</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              When a cycle completes or hits target/stop, the algorithm resets to ZERO. Time determines the next sequence start—never emotions or revenge trading.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
