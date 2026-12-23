import React, { useState } from "react";
import { Hash, Layers, ArrowRight, CheckCircle2, RefreshCcw, ShieldCheck, Zap, TrendingUp, DollarSign } from "lucide-react";

interface SequenceStep {
  stepIndex: number;
  inputNumber: number;
  allocated: number;
  executed: number;
  reserve: number;
  targetCompletion: number;
  nextNumber: number;
  status: "COMPLETED" | "ACTIVE" | "PENDING";
}

export const NumericalMechanismEngine: React.FC = () => {
  const [startingNumber, setStartingNumber] = useState<number>(1);
  const [selectedAssetMedium, setSelectedAssetMedium] = useState<string>("BTC (Bitcoin)");
  const [multiplier, setMultiplier] = useState<number>(2); // 1 -> 2 -> 4 -> 8 -> 16...
  const [maxSteps, setMaxSteps] = useState<number>(10);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(3);

  // Generate sequence steps
  const steps: SequenceStep[] = [];
  let curr = startingNumber;
  for (let i = 1; i <= maxSteps; i++) {
    const allocated = curr * 0.5;
    const executed = curr * 0.4;
    const reserve = curr * 0.1;
    const targetCompletion = curr * multiplier;
    const nextNumber = targetCompletion;

    steps.push({
      stepIndex: i,
      inputNumber: curr,
      allocated: Number(allocated.toFixed(2)),
      executed: Number(executed.toFixed(2)),
      reserve: Number(reserve.toFixed(2)),
      targetCompletion: Number(targetCompletion.toFixed(2)),
      nextNumber: Number(nextNumber.toFixed(2)),
      status: i < activeStepIndex ? "COMPLETED" : i === activeStepIndex ? "ACTIVE" : "PENDING"
    });
    curr = nextNumber;
  }

  const currentActiveStep = steps[activeStepIndex - 1] || steps[0];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 font-mono text-xs">
      
      {/* Top Philosophical & Architectural Banner */}
      <div className="bg-slate-900 border-2 border-amber-500/60 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-4">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 text-[10px]">
                CORE ABSTRACTION PRINCIPLE
              </span>
              <span className="text-slate-400">Asset as Medium // Number as Object</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">
              Numerical Mechanism & Sequence Engine
            </h1>
            <p className="text-slate-300 text-xs max-w-2xl font-sans">
              "Asset is the execution medium; number is the object being processed by the mechanism." Whether using BTC, Gold, ZEC, or any other instrument, the numerical sequence logic remains identical and pure.
            </p>
          </div>

          <div className="bg-slate-950 px-5 py-3.5 rounded-2xl border border-slate-800 shrink-0 space-y-1">
            <span className="text-[10px] text-slate-500 block uppercase">CURRENT EXECUTION MEDIUM</span>
            <select
              value={selectedAssetMedium}
              onChange={(e) => setSelectedAssetMedium(e.target.value)}
              className="bg-slate-900 text-amber-400 font-bold px-3 py-1.5 rounded-xl border border-slate-700 focus:outline-none focus:border-amber-500 text-xs cursor-pointer"
            >
              <option value="BTC (Bitcoin)">BTC (Bitcoin)</option>
              <option value="ZEC (Zcash)">ZEC (Zcash)</option>
              <option value="GOLD (XAUUSD)">GOLD (XAUUSD)</option>
              <option value="ETH (Ethereum)">ETH (Ethereum)</option>
              <option value="SOL (Solana)">SOL (Solana)</option>
              <option value="AAPL (Apple Inc)">AAPL (Apple Inc)</option>
              <option value="NIFTY (Nifty 50)">NIFTY (Nifty 50)</option>
            </select>
          </div>
        </div>

        {/* Input Flow Pipeline Display */}
        <div className="grid grid-cols-1 sm:grid-cols-7 gap-2 pt-2 text-center">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 text-[9px] block">1. INPUT NUMBER</span>
            <span className="text-amber-400 font-black text-sm">${currentActiveStep.inputNumber.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-center text-slate-600 font-bold">➔</div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 text-[9px] block">2. ALLOCATE</span>
            <span className="text-cyan-400 font-bold text-sm">${currentActiveStep.allocated.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-center text-slate-600 font-bold">➔</div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 text-[9px] block">3. EXECUTE</span>
            <span className="text-emerald-400 font-bold text-sm">${currentActiveStep.executed.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-center text-slate-600 font-bold">➔</div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 text-[9px] block">4. NEXT NUMBER</span>
            <span className="text-amber-300 font-black text-sm">${currentActiveStep.nextNumber.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Control Panel: Starting Number & Multiplier Config */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-slate-100 font-bold">
            <Hash className="w-4 h-4 text-amber-400" />
            <span>Numerical Sequence Configuration Parameters</span>
          </div>
          <div className="text-[11px] text-slate-400">
            Medium: <span className="text-emerald-400 font-bold">{selectedAssetMedium}</span> (Purely serving as transport/execution medium)
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-slate-400 block mb-1 text-[11px]">Starting Number (Principal USD):</label>
            <div className="flex items-center gap-2">
              {[1, 10, 100, 1000].map((val) => (
                <button
                  key={val}
                  onClick={() => setStartingNumber(val)}
                  className={`flex-1 py-2 rounded-xl border font-bold transition cursor-pointer ${
                    startingNumber === val
                      ? "bg-amber-500 text-slate-950 border-amber-400 shadow"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  ${val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-slate-400 block mb-1 text-[11px]">Sequence Multiplier (1:1 / 1:2 / 1:N):</label>
            <div className="flex items-center gap-2">
              {[1.5, 2, 3, 5].map((m) => (
                <button
                  key={m}
                  onClick={() => setMultiplier(m)}
                  className={`flex-1 py-2 rounded-xl border font-bold transition cursor-pointer ${
                    multiplier === m
                      ? "bg-amber-500 text-slate-950 border-amber-400 shadow"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  {m}x
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-slate-400 block mb-1 text-[11px]">Active Step Controller:</label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveStepIndex((prev) => Math.max(1, prev - 1))}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-bold cursor-pointer"
              >
                Prev Step
              </button>
              <div className="flex-1 bg-slate-950 py-2 text-center rounded-xl border border-slate-800 text-amber-400 font-bold">
                Step {activeStepIndex} / {maxSteps}
              </div>
              <button
                onClick={() => setActiveStepIndex((prev) => Math.min(maxSteps, prev + 1))}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-bold cursor-pointer"
              >
                Next Step
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* The Complete Numerical Sequence Ledger Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-slate-100 font-bold">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Complete Numerical Progression Ledger (Input → Execution → Completion → New Number)</span>
          </div>
          <div className="text-[10px] text-slate-400">
            Total Steps: {maxSteps} | Active Medium: {selectedAssetMedium}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase">
                <th className="py-3 px-3">Step</th>
                <th className="py-3 px-3">Input Number</th>
                <th className="py-3 px-3">Allocate (50%)</th>
                <th className="py-3 px-3">Execute (40%)</th>
                <th className="py-3 px-3">Reserve (10%)</th>
                <th className="py-3 px-3">Completion Target</th>
                <th className="py-3 px-3">Next Number</th>
                <th className="py-3 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {steps.map((st) => (
                <tr 
                  key={st.stepIndex}
                  className={`transition hover:bg-slate-800/40 ${
                    st.stepIndex === activeStepIndex ? "bg-amber-500/10 border-l-4 border-l-amber-500" : ""
                  }`}
                >
                  <td className="py-3 px-3 font-bold text-amber-400">#{st.stepIndex}</td>
                  <td className="py-3 px-3 font-bold text-slate-100">${st.inputNumber.toLocaleString()}</td>
                  <td className="py-3 px-3 text-cyan-300">${st.allocated.toLocaleString()}</td>
                  <td className="py-3 px-3 text-emerald-300">${st.executed.toLocaleString()}</td>
                  <td className="py-3 px-3 text-slate-400">${st.reserve.toLocaleString()}</td>
                  <td className="py-3 px-3 text-amber-300 font-bold">${st.targetCompletion.toLocaleString()}</td>
                  <td className="py-3 px-3 text-emerald-400 font-black">${st.nextNumber.toLocaleString()}</td>
                  <td className="py-3 px-3 text-right">
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                      st.status === "COMPLETED"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : st.status === "ACTIVE"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse"
                        : "bg-slate-800 text-slate-400"
                    }`}>
                      {st.status}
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
