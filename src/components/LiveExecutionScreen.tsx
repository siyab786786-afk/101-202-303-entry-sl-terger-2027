import React, { useState, useEffect } from "react";
import { 
  MicroTradeSetup, 
  Cycle24hStats 
} from "../data/tradeExecutionData";
import { 
  Play, 
  FastForward, 
  Square, 
  XCircle, 
  Clock, 
  Globe2, 
  Target, 
  ShieldAlert, 
  TrendingUp, 
  TrendingDown, 
  Layers, 
  ArrowRight,
  Flame,
  CheckCircle2,
  AlertTriangle,
  RefreshCw
} from "lucide-react";

interface LiveExecutionScreenProps {
  activeSetup: MicroTradeSetup;
  allSetups: MicroTradeSetup[];
  onSelectSetup: (setup: MicroTradeSetup) => void;
  cycleStats: Cycle24hStats;
  onCycleUpdate: (action: "START" | "CONTINUE" | "STOP" | "CLOSE") => void;
  engineState: "IDLE" | "RUNNING" | "STOPPED" | "CLOSED";
}

export const LiveExecutionScreen: React.FC<LiveExecutionScreenProps> = ({
  activeSetup,
  allSetups,
  onSelectSetup,
  cycleStats,
  onCycleUpdate,
  engineState
}) => {
  // Live seconds countdown for 3-Hour Maximum Trade Window
  const [remainingSec, setRemainingSec] = useState<number>(activeSetup.remainingSeconds);
  const [livePrice, setLivePrice] = useState<number>(activeSetup.currentPrice);

  useEffect(() => {
    setRemainingSec(activeSetup.remainingSeconds);
    setLivePrice(activeSetup.currentPrice);
  }, [activeSetup]);

  // Simulated live tick updates for micro-price momentum calculation
  useEffect(() => {
    if (engineState !== "RUNNING") return;

    const interval = setInterval(() => {
      // 1-second raw tick jitter
      setLivePrice((prev) => {
        const jitter = (Math.random() - 0.49) * (activeSetup.microPrice > 100 ? 0.35 : 0.004);
        const newP = Number((prev + jitter).toFixed(activeSetup.microPrice > 100 ? 2 : 4));
        return newP;
      });

      setRemainingSec((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [engineState, activeSetup]);

  // Exact Formula required: CURRENT PRICE MOVEMENT = ((CURRENT PRICE - MICRO ENTRY) / MICRO ENTRY) * 100
  const liveMovementPct = Number(
    (((livePrice - activeSetup.limitEntry) / activeSetup.limitEntry) * 100).toFixed(2)
  );

  const formatCountdown = (seconds: number) => {
    if (seconds <= 0) return "WINDOW EXPIRED (00:00:00)";
    const h = Math.floor(seconds / 3600).toString().padStart(2, "0");
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
    const s = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const formatCycleCountdown = (seconds: number) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, "0");
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
    const s = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${h}h ${m}m ${s}s`;
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      
      {/* 24-Hour Cycle Top Status Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                24-HOUR CYCLE ACTIVE
              </span>
              <span className="text-xs font-mono text-slate-400">{cycleStats.cycleId}</span>
            </div>
            <h2 className="text-sm sm:text-base font-bold font-mono text-slate-100 mt-0.5">
              Cycle Window Countdown: <span className="text-amber-400">{formatCycleCountdown(cycleStats.cycleRemainingSeconds)}</span>
            </h2>
          </div>
        </div>

        {/* 24h Cycle Key Metrics */}
        <div className="flex items-center gap-4 text-xs font-mono bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
          <div>
            <span className="text-slate-500 text-[10px] block">TOTAL SETUPS</span>
            <span className="font-bold text-slate-200">{cycleStats.totalSetups} COINS</span>
          </div>
          <div className="w-px h-6 bg-slate-800" />
          <div>
            <span className="text-slate-500 text-[10px] block">WIN RATE</span>
            <span className="font-bold text-emerald-400">{cycleStats.winRatePct}%</span>
          </div>
          <div className="w-px h-6 bg-slate-800" />
          <div>
            <span className="text-slate-500 text-[10px] block">NET REALIZED RR</span>
            <span className="font-bold text-amber-400">+{cycleStats.realizedRRUnits}R</span>
          </div>
        </div>
      </div>

      {/* Primary Execution Chain Visual Ribbon */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 px-4 shadow-inner">
        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">
          MANDATORY EXECUTION CHAIN
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded border border-amber-500/30 font-bold">
            MICRO PRICE {activeSetup.microPriceOrigin}
          </span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded font-semibold">
            {activeSetup.calculationNumber}
          </span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded">
            SEQ #{activeSetup.sequenceNumber}
          </span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded border border-blue-500/30 font-bold">
            LIMIT ENTRY: ${activeSetup.limitEntry.toLocaleString()}
          </span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-rose-500/20 text-rose-300 rounded font-bold">
            SL: ${activeSetup.sl.toLocaleString()}
          </span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded font-bold">
            TARGET: ${activeSetup.target.toLocaleString()} ({activeSetup.rr})
          </span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded font-bold">
            TIME: {activeSetup.selectedTime} {activeSetup.timeZone}
          </span>
        </div>
      </div>

      {/* Main 2-Column Execution Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 8-cols: Live Order Presentation Card */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          
          {/* Active Coin Header & Direction */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-bold font-mono text-slate-100">
                  {activeSetup.symbol}
                </span>
                <span className="text-xs font-mono text-slate-400">({activeSetup.coin})</span>
                <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
                  activeSetup.direction === "SHORT" 
                    ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" 
                    : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                }`}>
                  {activeSetup.direction}
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Calculation Number: <strong className="text-amber-300">{activeSetup.calculationNumber}</strong> | Micro Level: <strong className="text-amber-300">{activeSetup.microPriceOrigin}</strong>
              </p>
            </div>

            {/* Status Pill */}
            <div className="flex items-center gap-2 bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-800 font-mono text-xs">
              <span className="text-slate-500">STATUS:</span>
              <span className={`font-bold ${
                activeSetup.status === "ACTIVE" ? "text-emerald-400" :
                activeSetup.status === "WAITING" ? "text-amber-400" :
                activeSetup.status === "COMPLETED" ? "text-blue-400" : "text-rose-400"
              }`}>
                {activeSetup.status}
              </span>
            </div>
          </div>

          {/* Section 11 Primary Live Screen: The Essential Execution Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* MICRO ENTRY (EXACT LIMIT ORDER PRICE) */}
            <div className="bg-slate-950 p-4 rounded-xl border-2 border-amber-500/40 space-y-1 relative overflow-hidden shadow-lg">
              <div className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider flex items-center justify-between">
                <span>LIMIT ENTRY</span>
                <span className="text-[9px] px-1.5 py-0.2 bg-amber-500/20 rounded">MANUAL ORDER</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-amber-300 tracking-tight">
                ${activeSetup.limitEntry.toLocaleString()}
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                Micro Origin: <strong className="text-slate-200">{activeSetup.microPriceOrigin}</strong>
              </div>
            </div>

            {/* STOP LOSS (SL) */}
            <div className="bg-slate-950 p-4 rounded-xl border border-rose-500/40 space-y-1 relative overflow-hidden">
              <div className="text-[10px] font-mono text-rose-400 font-bold uppercase tracking-wider">
                STOP LOSS (SL)
              </div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-rose-300 tracking-tight">
                ${activeSetup.sl.toLocaleString()}
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                Structural Anchor: Above completed pivot
              </div>
            </div>

            {/* TARGET & RR */}
            <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/40 space-y-1 relative overflow-hidden">
              <div className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider flex items-center justify-between">
                <span>TARGET</span>
                <span className="px-1.5 py-0.2 bg-emerald-500/20 text-emerald-300 rounded font-bold">{activeSetup.rr} RR</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-300 tracking-tight">
                ${activeSetup.target.toLocaleString()}
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                1:1 / 1:2 / 1:3 Parity Rule
              </div>
            </div>

          </div>

          {/* Section 6 & 7: Micro-Price Momentum & Primary Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Live Micro-Price Momentum */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 uppercase tracking-wider font-bold">
                  MICRO-PRICE MOMENTUM (LIVE)
                </span>
                <span className="text-[10px] text-slate-500">Live Tick Formula</span>
              </div>
              <div className="flex items-baseline gap-3">
                <div className={`text-2xl font-black font-mono ${
                  liveMovementPct > 0 ? "text-emerald-400" : liveMovementPct < 0 ? "text-rose-400" : "text-slate-300"
                }`}>
                  {liveMovementPct > 0 ? `+${liveMovementPct}%` : `${liveMovementPct}%`}
                </div>
                <div className="text-xs font-mono text-slate-400">
                  Current: <strong className="text-slate-200">${livePrice.toLocaleString()}</strong>
                </div>
              </div>
              <div className="text-[10px] font-mono text-slate-500 border-t border-slate-900 pt-1.5">
                ((CURRENT ${livePrice} - ENTRY ${activeSetup.limitEntry}) / ${activeSetup.limitEntry}) × 100
              </div>
            </div>

            {/* Time is a Primary Output */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 uppercase tracking-wider font-bold">
                  SELECTED TIME & TIME ZONE
                </span>
                <span className="text-[10px] text-purple-400 font-bold">{activeSetup.timeZoneOffset}</span>
              </div>
              <div className="flex items-baseline gap-3">
                <div className="text-2xl font-black font-mono text-purple-300">
                  {activeSetup.selectedTime}
                </div>
                <div className="text-xs font-mono text-purple-400 font-bold px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30">
                  {activeSetup.timeZone}
                </div>
              </div>
              <div className="text-[10px] font-mono text-slate-500 border-t border-slate-900 pt-1.5">
                Selected Date: {activeSetup.selectedDate} | Start Time: {activeSetup.startTime}
              </div>
            </div>

          </div>

          {/* Section 13: 3-Hour Maximum Trade Window */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="text-slate-200 font-bold uppercase">
                  3-HOUR MAXIMUM TRADE WINDOW (NO EXTENSION)
                </span>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                remainingSec > 0 ? "bg-amber-500/20 text-amber-300" : "bg-rose-500/20 text-rose-300"
              }`}>
                {remainingSec > 0 ? "WINDOW RUNNING" : "EXPIRED"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-500 text-[10px] block">START TIME (T)</span>
                <span className="font-bold text-slate-200">{activeSetup.startTime}</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-500 text-[10px] block">MAX WINDOW (T+3H)</span>
                <span className="font-bold text-slate-200">{activeSetup.maxWindowEndTime}</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-500 text-[10px] block">REMAINING TIME</span>
                <span className={`font-bold ${remainingSec > 1800 ? "text-amber-400" : "text-rose-400"}`}>
                  {formatCountdown(remainingSec)}
                </span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-500 text-[10px] block">COMPLETION STATUS</span>
                <span className="font-bold text-slate-200">
                  {activeSetup.completionTime ? `${activeSetup.completionTime} (${activeSetup.result})` : "IN PROGRESS"}
                </span>
              </div>
            </div>

            {/* Visual Progress Bar for 3 Hours */}
            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
              <div
                className="bg-amber-500 h-full transition-all duration-1000"
                style={{ width: `${Math.min(100, Math.max(0, (remainingSec / 10800) * 100))}%` }}
              />
            </div>
          </div>

          {/* ============================================================== */}
          {/* THE FOUR CORE EXECUTION BUTTONS: START, CONTINUE, STOP, CLOSE */}
          {/* ============================================================== */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
              Execution Controls (Start, Continue, Stop, Close):
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                onClick={() => onCycleUpdate("START")}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs shadow-lg transition active:scale-95 cursor-pointer border border-emerald-500/40"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start</span>
              </button>

              <button
                onClick={() => onCycleUpdate("CONTINUE")}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-mono font-bold text-xs shadow-lg transition active:scale-95 cursor-pointer border border-amber-500/40"
              >
                <FastForward className="w-4 h-4 fill-current" />
                <span>Continue</span>
              </button>

              <button
                onClick={() => onCycleUpdate("STOP")}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-rose-700 hover:bg-rose-600 text-white font-mono font-bold text-xs shadow-lg transition active:scale-95 cursor-pointer border border-rose-600/40"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>Stop</span>
              </button>

              <button
                onClick={() => onCycleUpdate("CLOSE")}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 font-mono font-bold text-xs shadow-lg transition active:scale-95 cursor-pointer border border-slate-700"
              >
                <XCircle className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
          </div>

        </div>

        {/* Right 4-cols: Active Qualifying Coin Selector */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold font-mono text-slate-100 uppercase">
                Active Setups ({allSetups.length} Coins)
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500">Click to Inspect</span>
          </div>

          <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1 scrollbar-thin">
            {allSetups.map((s) => {
              const isSelected = s.id === activeSetup.id;
              return (
                <button
                  key={s.id}
                  onClick={() => onSelectSetup(s)}
                  className={`w-full text-left p-3 rounded-xl font-mono text-xs transition border cursor-pointer ${
                    isSelected
                      ? "bg-amber-500/20 border-amber-500/50 text-amber-200 shadow-md"
                      : "bg-slate-950/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-100">{s.symbol}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                      s.direction === "SHORT" ? "text-rose-400 bg-rose-500/10" : "text-emerald-400 bg-emerald-500/10"
                    }`}>
                      {s.direction} {s.rr}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Entry: <strong className="text-slate-200">${s.limitEntry.toLocaleString()}</strong></span>
                    <span>Micro: <strong className="text-amber-400">{s.microPriceOrigin}</strong></span>
                  </div>

                  <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-900 pt-1">
                    <span>{s.selectedTime} {s.timeZone}</span>
                    <span className={`font-semibold ${
                      s.status === "ACTIVE" ? "text-emerald-400" :
                      s.status === "WAITING" ? "text-amber-400" : "text-slate-400"
                    }`}>
                      {s.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
