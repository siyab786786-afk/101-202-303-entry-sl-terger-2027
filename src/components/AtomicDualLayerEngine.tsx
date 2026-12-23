import React, { useState, useEffect } from "react";
import { 
  Layers, 
  GitCommit, 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  Database, 
  Clock, 
  ShieldCheck, 
  Hash, 
  TrendingUp, 
  FileSpreadsheet, 
  Download, 
  Play, 
  Pause, 
  RotateCcw,
  Sparkles
} from "lucide-react";

export interface AtomicUnitRecord {
  atomicId: string;
  cycleId: string;
  sequenceNumber: number;
  unitInUpperStage: number; // 1 of 1, 1 of 2, 2 of 2, etc.
  upperLayerStage: "1:1" | "1:2" | "1:3";
  upperLayerFormula: "1×1:1" | "1:1 + 1:1" | "1:1 + 1:1 + 1:1";
  timestampUtc: string;
  rawCandleRef: {
    index: number;
    open: number;
    high: number;
    low: number;
    close: number;
    time: string;
  };
  entryPrice: number;
  stopLossPrice: number;
  targetPrice: number;
  riskDistance: number;
  plannedRR: "1.000 (1:1 Price Parity)";
  status: "CONFIRMED" | "LOCKED_INTO_UPPER_LAYER" | "CYCLE_COMPLETED";
}

export const INITIAL_ATOMIC_UNITS: AtomicUnitRecord[] = [
  // Cycle 1: Visible 1:1 (Contains 1 atomic unit)
  {
    atomicId: "ATM_001_U1",
    cycleId: "CYCLE_104",
    sequenceNumber: 1,
    unitInUpperStage: 1,
    upperLayerStage: "1:1",
    upperLayerFormula: "1×1:1",
    timestampUtc: "2026-10-07T08:00:26.000Z",
    rawCandleRef: { index: 48401, open: 62450.0, high: 62465.0, low: 62448.0, close: 62460.0, time: "08:00:26Z" },
    entryPrice: 62460.0,
    stopLossPrice: 62448.0,
    targetPrice: 62472.0,
    riskDistance: 12.0,
    plannedRR: "1.000 (1:1 Price Parity)",
    status: "LOCKED_INTO_UPPER_LAYER"
  },
  // Cycle 1: Visible 1:2 (Contains 2 atomic units: unit 1 + unit 2)
  {
    atomicId: "ATM_001_U2",
    cycleId: "CYCLE_104",
    sequenceNumber: 2,
    unitInUpperStage: 1,
    upperLayerStage: "1:2",
    upperLayerFormula: "1:1 + 1:1",
    timestampUtc: "2026-10-07T08:01:14.000Z",
    rawCandleRef: { index: 48449, open: 62472.0, high: 62485.0, low: 62468.0, close: 62480.0, time: "08:01:14Z" },
    entryPrice: 62480.0,
    stopLossPrice: 62468.0,
    targetPrice: 62492.0,
    riskDistance: 12.0,
    plannedRR: "1.000 (1:1 Price Parity)",
    status: "LOCKED_INTO_UPPER_LAYER"
  },
  {
    atomicId: "ATM_001_U3",
    cycleId: "CYCLE_104",
    sequenceNumber: 3,
    unitInUpperStage: 2,
    upperLayerStage: "1:2",
    upperLayerFormula: "1:1 + 1:1",
    timestampUtc: "2026-10-07T08:01:48.000Z",
    rawCandleRef: { index: 48483, open: 62492.0, high: 62510.0, low: 62490.0, close: 62505.0, time: "08:01:48Z" },
    entryPrice: 62505.0,
    stopLossPrice: 62490.0,
    targetPrice: 62520.0,
    riskDistance: 15.0,
    plannedRR: "1.000 (1:1 Price Parity)",
    status: "LOCKED_INTO_UPPER_LAYER"
  },
  // Cycle 1: Visible 1:3 (Contains 3 atomic units: unit 1 + unit 2 + unit 3)
  {
    atomicId: "ATM_001_U4",
    cycleId: "CYCLE_104",
    sequenceNumber: 4,
    unitInUpperStage: 1,
    upperLayerStage: "1:3",
    upperLayerFormula: "1:1 + 1:1 + 1:1",
    timestampUtc: "2026-10-07T08:02:22.000Z",
    rawCandleRef: { index: 48517, open: 62520.0, high: 62535.0, low: 62515.0, close: 62530.0, time: "08:02:22Z" },
    entryPrice: 62530.0,
    stopLossPrice: 62515.0,
    targetPrice: 62545.0,
    riskDistance: 15.0,
    plannedRR: "1.000 (1:1 Price Parity)",
    status: "LOCKED_INTO_UPPER_LAYER"
  },
  {
    atomicId: "ATM_001_U5",
    cycleId: "CYCLE_104",
    sequenceNumber: 5,
    unitInUpperStage: 2,
    upperLayerStage: "1:3",
    upperLayerFormula: "1:1 + 1:1 + 1:1",
    timestampUtc: "2026-10-07T08:03:05.000Z",
    rawCandleRef: { index: 48560, open: 62545.0, high: 62560.0, low: 62540.0, close: 62555.0, time: "08:03:05Z" },
    entryPrice: 62555.0,
    stopLossPrice: 62540.0,
    targetPrice: 62570.0,
    riskDistance: 15.0,
    plannedRR: "1.000 (1:1 Price Parity)",
    status: "LOCKED_INTO_UPPER_LAYER"
  },
  {
    atomicId: "ATM_001_U6",
    cycleId: "CYCLE_104",
    sequenceNumber: 6,
    unitInUpperStage: 3,
    upperLayerStage: "1:3",
    upperLayerFormula: "1:1 + 1:1 + 1:1",
    timestampUtc: "2026-10-07T08:03:42.000Z",
    rawCandleRef: { index: 48597, open: 62570.0, high: 62590.0, low: 62568.0, close: 62584.0, time: "08:03:42Z" },
    entryPrice: 62584.0,
    stopLossPrice: 62568.0,
    targetPrice: 62600.0,
    riskDistance: 16.0,
    plannedRR: "1.000 (1:1 Price Parity)",
    status: "CYCLE_COMPLETED"
  }
];

export const AtomicDualLayerEngine: React.FC = () => {
  const [atomicUnits, setAtomicUnits] = useState<AtomicUnitRecord[]>(INITIAL_ATOMIC_UNITS);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [currentStep, setCurrentStep] = useState<number>(5); // Index of currently forming unit

  // Active unit
  const activeUnit = atomicUnits[currentStep % atomicUnits.length];

  // Dynamic simulation ticker advancing atomic 1:1 units
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % atomicUnits.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [isRunning, atomicUnits.length]);

  // Export Atomic Ledger
  const handleExportAtomicCsv = () => {
    const headers = [
      "Atomic Unit ID",
      "Cycle ID",
      "Sequence #",
      "Upper Layer Stage",
      "Upper Layer Formula",
      "Unit # In Stage",
      "Timestamp UTC",
      "Candle Index",
      "Candle Open",
      "Candle High",
      "Candle Low",
      "Candle Close",
      "Entry Price",
      "Stop Loss Price",
      "Target Price",
      "Risk Distance",
      "Price RR",
      "Status"
    ];

    const rows = atomicUnits.map((u) => [
      u.atomicId,
      u.cycleId,
      u.sequenceNumber,
      u.upperLayerStage,
      `"${u.upperLayerFormula}"`,
      u.unitInUpperStage,
      u.timestampUtc,
      u.rawCandleRef.index,
      u.rawCandleRef.open,
      u.rawCandleRef.high,
      u.rawCandleRef.low,
      u.rawCandleRef.close,
      u.entryPrice,
      u.stopLossPrice,
      u.targetPrice,
      u.riskDistance,
      u.plannedRR,
      u.status
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `SRBMPR_ATOMIC_1TO1_EXECUTION_LEDGER_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 font-mono text-xs">
      
      {/* Top Banner: The Universal Law of Atomic 1:1 */}
      <div className="bg-slate-900 border-2 border-emerald-500/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] border border-emerald-500/30">
                SRBMPR ARCHITECTURAL CONSTITUTION
              </span>
              <span className="text-slate-400 text-[11px]">1:1 Is The Atomic Engine • 1:2 & 1:3 Are Upper-Layer Counts</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-100 mt-1">
              Dual-Layer Architecture: Atomic 1:1 Engine & Visible Stages
            </h2>
            <p className="text-slate-300 text-xs mt-1.5 max-w-3xl leading-relaxed">
              <strong className="text-amber-300">CORE ARCHITECTURAL LAW: </strong>
              The execution engine NEVER runs a separate "1:2 mechanism" or "1:3 mechanism." The engine always executes the identical atomic <code className="text-emerald-400 font-bold">1:1 → 1:1 → 1:1</code>. The visible upper layer purely tracks how many internal 1:1 units have completed:
              <span className="text-emerald-300 block font-bold pt-1">
                Visible 1:1 = 1 internal 1:1 &nbsp;|&nbsp; Visible 1:2 = 2 internal 1:1 (1:1 + 1:1) &nbsp;|&nbsp; Visible 1:3 = 3 internal 1:1 (1:1 + 1:1 + 1:1)
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`px-3.5 py-2 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer text-xs ${
                isRunning ? "bg-amber-500 hover:bg-amber-400 text-slate-950" : "bg-emerald-600 hover:bg-emerald-500 text-white"
              }`}
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isRunning ? "Pause Engine Ticker" : "Resume Ticker"}</span>
            </button>

            <button
              onClick={handleExportAtomicCsv}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold rounded-xl transition border border-slate-700 flex items-center gap-1.5 cursor-pointer text-xs"
              title="Export all atomic 1:1 units to CSV with exact upper layer reconstruction formulas"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Atomic 1:1 CSV</span>
            </button>
          </div>
        </div>

        {/* DUAL LAYER ARCHITECTURAL MATRIX (BOTH LAYERS ON SCREEN) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
          
          {/* LAYER 1: UPPER / VISIBLE OBSERVATION LAYER */}
          <div className="bg-slate-950 rounded-2xl border-2 border-cyan-500/50 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-bold text-slate-100 uppercase">
                  1. UPPER / VISIBLE OBSERVATION LAYER
                </h3>
              </div>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/30">
                SEQUENCE TRACKING ONLY
              </span>
            </div>

            <div className="space-y-3">
              {/* Visible Stage 1: 1:1 */}
              <div className={`p-4 rounded-xl border transition ${
                activeUnit?.upperLayerStage === "1:1"
                  ? "bg-cyan-500/10 border-cyan-400 shadow-md ring-1 ring-cyan-500/50"
                  : "bg-slate-900 border-slate-800 opacity-70"
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-base font-black text-cyan-300 font-mono">VISIBLE "1:1"</span>
                  <span className="text-[10px] text-slate-400 font-mono">Stage 1 / 3</span>
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Contains: <strong className="text-emerald-400 font-mono">1 × internal 1:1 unit</strong>
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  The initial parity reference container.
                </div>
              </div>

              {/* Visible Stage 2: 1:2 */}
              <div className={`p-4 rounded-xl border transition ${
                activeUnit?.upperLayerStage === "1:2"
                  ? "bg-cyan-500/10 border-cyan-400 shadow-md ring-1 ring-cyan-500/50"
                  : "bg-slate-900 border-slate-800 opacity-70"
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-base font-black text-cyan-300 font-mono">VISIBLE "1:2"</span>
                  <span className="text-[10px] text-slate-400 font-mono">Stage 2 / 3</span>
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Contains: <strong className="text-emerald-400 font-mono">2 × internal 1:1 units (1:1 + 1:1)</strong>
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  Formed when two successive valid atomic 1:1 units are verified.
                </div>
              </div>

              {/* Visible Stage 3: 1:3 */}
              <div className={`p-4 rounded-xl border transition ${
                activeUnit?.upperLayerStage === "1:3"
                  ? "bg-cyan-500/10 border-cyan-400 shadow-md ring-1 ring-cyan-500/50"
                  : "bg-slate-900 border-slate-800 opacity-70"
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-base font-black text-cyan-300 font-mono">VISIBLE "1:3"</span>
                  <span className="text-[10px] text-slate-400 font-mono">Stage 3 / 3</span>
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Contains: <strong className="text-emerald-400 font-mono">3 × internal 1:1 units (1:1 + 1:1 + 1:1)</strong>
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  Full behavioral expansion reached. Triggers cycle reset to ZERO for the next sequence.
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-[10px] text-slate-400">
              Observation Law: The upper layer NEVER changes the trading math or risks. It only organizes and displays the tally of valid completed atomic units.
            </div>
          </div>

          {/* LAYER 2: INTERNAL / ATOMIC MECHANISM LAYER */}
          <div className="bg-slate-950 rounded-2xl border-2 border-emerald-500/50 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-bold text-slate-100 uppercase">
                  2. INTERNAL / ATOMIC MECHANISM LAYER
                </h3>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
                1:1 IS THE ENGINE
              </span>
            </div>

            <div className="space-y-3">
              {/* Formula Anatomy Card */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-[10px] text-slate-400 font-bold uppercase">
                  EXACT MATHEMATICAL ENGINE RECONSTRUCTION:
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">VISIBLE 1:1</span>
                    <span className="text-xs font-bold text-emerald-300">[1:1]</span>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">VISIBLE 1:2</span>
                    <span className="text-xs font-bold text-emerald-300">[1:1] + [1:1]</span>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">VISIBLE 1:3</span>
                    <span className="text-xs font-bold text-emerald-300">[1:1]+[1:1]+[1:1]</span>
                  </div>
                </div>
              </div>

              {/* Active Unit Live Inspection */}
              <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-emerald-400 font-bold uppercase flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    ACTIVELY FORMING ATOMIC UNIT:
                  </span>
                  <span className="font-mono text-xs font-black text-amber-300">{activeUnit?.atomicId}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px]">
                  <div className="bg-slate-950/80 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block">CYCLE ID</span>
                    <span className="text-slate-200 font-bold">{activeUnit?.cycleId}</span>
                  </div>
                  <div className="bg-slate-950/80 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block">SEQUENCE #</span>
                    <span className="text-amber-400 font-bold">{activeUnit?.sequenceNumber}</span>
                  </div>
                  <div className="bg-slate-950/80 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block">MAPPING</span>
                    <span className="text-cyan-300 font-bold">{activeUnit?.upperLayerStage} (Unit {activeUnit?.unitInUpperStage})</span>
                  </div>
                  <div className="bg-slate-950/80 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block">ATOMIC RR</span>
                    <span className="text-emerald-400 font-bold">1:1 PARITY</span>
                  </div>
                </div>

                <div className="text-[10px] text-slate-300 pt-1 flex items-center justify-between border-t border-emerald-500/20">
                  <span>Entry: <code className="text-amber-300">{activeUnit?.entryPrice}</code></span>
                  <span>Stop: <code className="text-rose-300">{activeUnit?.stopLossPrice}</code></span>
                  <span>Target: <code className="text-emerald-300">{activeUnit?.targetPrice}</code></span>
                  <span>Risk: <code className="text-slate-300">{activeUnit?.riskDistance} pts</code></span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-[10px] text-slate-400">
              Execution Law: Every internal 1:1 retains its own timestamp, sequence number, Cycle ID, execution state, and raw-data reference. The upper layers are mathematically reconstructed from these atomic records.
            </div>
          </div>

        </div>

      </div>

      {/* ATOMIC 1:1 LEDGER TABLE: THE IMMUTABLE SUBSTRATE */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold text-slate-100 uppercase">
              Atomic 1:1 Units Execution Ledger ({atomicUnits.length} Units)
            </h3>
          </div>
          <span className="text-[10px] text-slate-400">
            Reconstructs Upper 1:1, 1:2, and 1:3 Layers with 100% Deterministic Parity
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-[10px]">
              <tr>
                <th className="p-3">ATOMIC UNIT ID</th>
                <th className="p-3">TIMESTAMP (UTC)</th>
                <th className="p-3">RAW CANDLE REF</th>
                <th className="p-3">UPPER STAGE</th>
                <th className="p-3">UPPER FORMULA</th>
                <th className="p-3">UNIT #</th>
                <th className="p-3">ENTRY / SL / TARGET</th>
                <th className="p-3">PRICE RR</th>
                <th className="p-3">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200 text-[11px]">
              {atomicUnits.map((u, idx) => {
                const isActive = idx === (currentStep % atomicUnits.length);
                return (
                  <tr 
                    key={u.atomicId} 
                    className={`transition ${isActive ? "bg-emerald-500/10 font-bold" : "hover:bg-slate-800/30"}`}
                  >
                    <td className="p-3 text-amber-400 flex items-center gap-1.5">
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
                      <span>{u.atomicId}</span>
                    </td>
                    <td className="p-3 text-slate-400">{u.timestampUtc}</td>
                    <td className="p-3 text-slate-300">
                      #{u.rawCandleRef.index} ({u.rawCandleRef.close})
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold text-[10px]">
                        {u.upperLayerStage}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-emerald-400 text-[10px]">
                      {u.upperLayerFormula}
                    </td>
                    <td className="p-3 text-slate-300">
                      Unit {u.unitInUpperStage}
                    </td>
                    <td className="p-3 text-[10px]">
                      <span className="text-amber-300">{u.entryPrice}</span> /{" "}
                      <span className="text-rose-400">{u.stopLossPrice}</span> /{" "}
                      <span className="text-emerald-400">{u.targetPrice}</span>
                    </td>
                    <td className="p-3 text-emerald-300 text-[10px]">
                      1:1 Parity
                    </td>
                    <td className="p-3">
                      <span className="text-[9px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {u.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
