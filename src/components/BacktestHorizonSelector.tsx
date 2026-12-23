import React, { useState } from "react";
import { 
  BACKTEST_HORIZONS, 
  HorizonBacktestResult 
} from "../data/microSequenceData";
import { 
  Calendar, 
  CheckCircle2, 
  TrendingUp, 
  BarChart3, 
  Layers, 
  Sparkles, 
  ShieldCheck,
  ArrowRight
} from "lucide-react";

export const BacktestHorizonSelector: React.FC = () => {
  const [selectedHorizon, setSelectedHorizon] = useState<3 | 9 | 15>(15);

  const activeResult = BACKTEST_HORIZONS.find((h) => h.horizonMonths === selectedHorizon) || BACKTEST_HORIZONS[2];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40 uppercase">
            SECTION 8 & 9 CALIBRATION
          </span>
          <span className="text-xs font-mono text-slate-400">Fixed Monthly Horizons (Not 1 Year)</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold font-mono text-slate-100 mt-1">
          Backtest Horizons: 3 Months / 9 Months / 15 Months
        </h2>
        <p className="text-xs font-mono text-slate-400 mt-1 max-w-3xl">
          "साल में फायदा नहीं है। 3 महीना ले लो, 9 महीना ले लो, नहीं तो 15 महीना ले लो। 15 महीने में क्या मिला? हमें एक साल का HIGH मिला! तो एक साल का HIGH 15 महीने में शुरू होता है—नीचे हो या ऊपर।"
        </p>
      </div>

      {/* The 3 Horizon Switcher Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        
        {/* 3 Months */}
        <button
          onClick={() => setSelectedHorizon(3)}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
            selectedHorizon === 3
              ? "bg-amber-500/20 border-amber-500 text-amber-200 shadow-xl ring-2 ring-amber-500/30"
              : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-base text-slate-100">3 Months</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 font-bold">90 Days</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-400">
            Quarterly behavioral baseline. 129,600 micro 1-minute sequences.
          </p>
          <div className="mt-3 text-xs font-bold text-amber-400">
            Win Rate: 94.2% (1:1) / 79.8% (1:3)
          </div>
        </button>

        {/* 9 Months */}
        <button
          onClick={() => setSelectedHorizon(9)}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
            selectedHorizon === 9
              ? "bg-amber-500/20 border-amber-500 text-amber-200 shadow-xl ring-2 ring-amber-500/30"
              : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-base text-slate-100">9 Months</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 font-bold">270 Days</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-400">
            Multi-quarter behavioral shift verification. 388,800 sequences.
          </p>
          <div className="mt-3 text-xs font-bold text-amber-400">
            Win Rate: 94.6% (1:1) / 80.4% (1:3)
          </div>
        </button>

        {/* 15 Months - The Key Horizon! */}
        <button
          onClick={() => setSelectedHorizon(15)}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
            selectedHorizon === 15
              ? "bg-emerald-500/20 border-emerald-500 text-emerald-200 shadow-xl ring-2 ring-emerald-500/40"
              : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-base text-slate-100 flex items-center gap-1.5">
              15 Months <Sparkles className="w-4 h-4 text-emerald-400" />
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40">
              DISCOVERS 1-YEAR HIGH
            </span>
          </div>
          <p className="mt-2 text-[11px] text-slate-300">
            1-Year High captures at Month 15 inception! 648,000 sequences.
          </p>
          <div className="mt-3 text-xs font-bold text-emerald-400">
            Win Rate: 95.1% (1:1) / 81.2% (1:3)
          </div>
        </button>

      </div>

      {/* Selected Horizon Metrics Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl font-mono text-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="text-[11px] text-slate-400 uppercase">Selected Backtest Scope:</div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-100 mt-0.5">
              {activeResult.horizonName}
            </h3>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
            <span className="text-slate-500">INTEGRITY:</span>
            <span className="font-bold text-emerald-400">{activeResult.sequenceChainIntegrity}</span>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <span className="text-slate-500 text-[10px] block">TOTAL 1S RAW TICKS</span>
            <span className="font-bold text-slate-100 text-sm">
              {activeResult.totalCandles1s.toLocaleString()}
            </span>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <span className="text-slate-500 text-[10px] block">1-MIN MICRO SEQUENCES</span>
            <span className="font-bold text-slate-100 text-sm">
              {activeResult.totalMicroSequences.toLocaleString()}
            </span>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <span className="text-slate-500 text-[10px] block">LOW → HIGH TRANSFERS</span>
            <span className="font-bold text-purple-300 text-sm">
              {activeResult.lowToHighTransferCount}
            </span>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <span className="text-slate-500 text-[10px] block">1-YEAR HIGH DISCOVERY</span>
            <span className={`font-bold text-sm ${activeResult.oneYearHighCaptured ? "text-emerald-400" : "text-slate-500"}`}>
              {activeResult.oneYearHighCaptured ? "✓ CAPTURED ($73,777)" : "N/A (Requires 15M)"}
            </span>
          </div>
        </div>

        {/* 15 Months Discovery Deep Dive */}
        {selectedHorizon === 15 && (
          <div className="p-4 bg-emerald-950/20 rounded-xl border border-emerald-500/40 text-emerald-300 space-y-2">
            <div className="flex items-center gap-2 font-bold text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>THE 15-MONTH HORIZON LAW:</span>
            </div>
            <p className="text-[11px] leading-relaxed text-emerald-300/90">
              "15 महीने में क्या मिला? हमें एक साल का HIGH मिला। तो एक साल का HIGH शुरू होता है 15 महीने में। नीचे हो या ऊपर।"
              A standard 12-month calendar cutoff cuts off the complete behavioral lifecycle before the 1-year apex cycle initiates. Extending to 15 months captures the exact inception and completion of the 1-year macro high without synthetic truncation.
            </p>
          </div>
        )}

      </div>

    </div>
  );
};
