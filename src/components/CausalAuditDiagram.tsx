import React, { useState } from "react";
import { Clock, ShieldAlert, ArrowRight, CheckCircle2, TrendingDown, Target, AlertTriangle } from "lucide-react";

export const CausalAuditDiagram: React.FC = () => {
  const [simulationState, setSimulationState] = useState<"formation" | "confirmation" | "entry" | "target">("confirmation");

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Causal Principle Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
            SECTION 7 & SECTION 13 AUDIT
          </span>
          <span className="text-xs font-mono text-slate-400">Strict Physical Causality</span>
        </div>
        <h2 className="text-xl font-bold font-mono text-slate-100">
          Causal Timestamp Verification & Micro 1:1 Geometry
        </h2>
        <p className="text-xs text-slate-400 max-w-2xl">
          A pivot formed at t=20s cannot be known at t=20s. It only becomes actionable at t=23s (confirmation), and executed at t=26s. Backdating or using future bars is an algorithmic crime.
        </p>
      </div>

      {/* Interactive Timeline Stepper */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="text-xs font-mono text-slate-300 font-bold uppercase">
            Causal Timeline Progression:
          </div>
          <div className="flex items-center gap-2">
            {(["formation", "confirmation", "entry", "target"] as const).map((step) => (
              <button
                key={step}
                onClick={() => setSimulationState(step)}
                className={`px-3 py-1 rounded text-xs font-mono font-bold transition cursor-pointer capitalize ${
                  simulationState === step
                    ? "bg-amber-500 text-slate-950 shadow"
                    : "bg-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                {step}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Causal Timeline Bar */}
        <div className="relative pt-6 pb-4">
          <div className="h-1 bg-slate-800 rounded-full w-full absolute top-10 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-4 gap-2 relative z-10 text-center">
            {/* Step 1: Formation */}
            <div className="space-y-2">
              <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all ${
                simulationState === "formation"
                  ? "bg-amber-500 text-slate-950 ring-4 ring-amber-500/20 scale-110"
                  : "bg-slate-800 text-slate-400"
              }`}>
                t₁
              </div>
              <div className="text-xs font-mono font-bold text-slate-200">FORMATION</div>
              <div className="text-[11px] font-mono text-slate-400">08:00:20 UTC</div>
              <div className="text-[10px] text-slate-500 px-1">
                Candle reaches structural high ($64,285.50). Pivot exists physically, but engine cannot know it's the apex yet.
              </div>
            </div>

            {/* Step 2: Confirmation */}
            <div className="space-y-2">
              <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all ${
                simulationState === "confirmation"
                  ? "bg-amber-500 text-slate-950 ring-4 ring-amber-500/20 scale-110"
                  : "bg-slate-800 text-slate-400"
              }`}>
                t₂
              </div>
              <div className="text-xs font-mono font-bold text-slate-200">CONFIRMATION</div>
              <div className="text-[11px] font-mono text-slate-400">08:00:23 UTC</div>
              <div className="text-[10px] text-slate-500 px-1">
                Subsequent candles confirm HIGH COMPLETE. State machine switches to SHORT package generation.
              </div>
            </div>

            {/* Step 3: Entry */}
            <div className="space-y-2">
              <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all ${
                simulationState === "entry"
                  ? "bg-amber-500 text-slate-950 ring-4 ring-amber-500/20 scale-110"
                  : "bg-slate-800 text-slate-400"
              }`}>
                t₃
              </div>
              <div className="text-xs font-mono font-bold text-slate-200">ENTRY TRIGGER</div>
              <div className="text-[11px] font-mono text-slate-400">08:00:26 UTC</div>
              <div className="text-[10px] text-slate-500 px-1">
                Limit order placed at $64,281.00. Stop-loss fixed at $64,287.00 (+6 ticks). Target fixed at $64,275.00 (-6 ticks).
              </div>
            </div>

            {/* Step 4: Target */}
            <div className="space-y-2">
              <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all ${
                simulationState === "target"
                  ? "bg-emerald-500 text-slate-950 ring-4 ring-emerald-500/20 scale-110"
                  : "bg-slate-800 text-slate-400"
              }`}>
                t₄
              </div>
              <div className="text-xs font-mono font-bold text-slate-200">1:1 PARITY EXIT</div>
              <div className="text-[11px] font-mono text-slate-400">08:01:04 UTC</div>
              <div className="text-[10px] text-slate-500 px-1">
                Target hit before stop. Disposition: WIN. Cycle exits; ZERO resets cleanly.
              </div>
            </div>
          </div>
        </div>

        {/* Causal Inequality Banner */}
        <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg text-center font-mono text-xs">
          <span className="text-slate-400">INVARIANT CAUSAL FORMULA: </span>
          <span className="text-amber-400 font-bold ml-2">
            FORMATION_TIME (08:00:20) ≤ CONFIRMATION_TIME (08:00:23) ≤ ENTRY_TIME (08:00:26)
          </span>
        </div>
      </div>

      {/* Micro 1:1 Anatomy Diagram (A -> B -> C -> D) */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold font-mono text-slate-100 uppercase">
              Section 6: Micro 1:1 Structural Block Anatomy (A → B → C → D)
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">Nested Behavioral Container</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-1">
            <div className="text-amber-400 font-bold text-base">Point A</div>
            <div className="text-slate-300 font-semibold">Origin Pivot</div>
            <p className="text-slate-500 text-[11px] pt-1">
              Structural inception point demarcating the start of the micro sequence inside parent cycle.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-1">
            <div className="text-cyan-400 font-bold text-base">Point B</div>
            <div className="text-slate-300 font-semibold">First Impulse</div>
            <p className="text-slate-500 text-[11px] pt-1">
              Initial structural wave impulse confirming directional intentionality.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-1">
            <div className="text-purple-400 font-bold text-base">Point C</div>
            <div className="text-slate-300 font-semibold">Counter Movement</div>
            <p className="text-slate-500 text-[11px] pt-1">
              Controlled retracement pullback (governed by micro 1-, 2-, 3- minus thresholds).
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-1">
            <div className="text-emerald-400 font-bold text-base">Point D</div>
            <div className="text-slate-300 font-semibold">Completion Parity</div>
            <p className="text-slate-500 text-[11px] pt-1">
              Completion of micro 1:1 extension matching structural parity. Trigger for ZERO reset.
            </p>
          </div>
        </div>

        {/* Risk & Target Geometry Summary */}
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row items-center justify-around gap-4 text-xs font-mono text-center">
          <div>
            <div className="text-slate-500 text-[10px]">STOP-LOSS (ANCHOR)</div>
            <div className="text-rose-400 font-bold text-sm">$64,287.00</div>
            <div className="text-[10px] text-slate-500">Above Completed High</div>
          </div>
          <div className="text-slate-600 font-bold text-lg">↑ +6.00 Risk (1.00R)</div>
          <div>
            <div className="text-slate-500 text-[10px]">ENTRY PRICE (LIMIT)</div>
            <div className="text-amber-400 font-bold text-sm">$64,281.00</div>
            <div className="text-[10px] text-slate-500">Atomic Package Fill</div>
          </div>
          <div className="text-slate-600 font-bold text-lg">↓ -6.00 Parity (1.00R)</div>
          <div>
            <div className="text-slate-500 text-[10px]">TARGET PRICE (PARITY)</div>
            <div className="text-emerald-400 font-bold text-sm">$64,275.00</div>
            <div className="text-[10px] text-slate-500">Pre-defined Forward Set</div>
          </div>
        </div>
      </div>
    </div>
  );
};
