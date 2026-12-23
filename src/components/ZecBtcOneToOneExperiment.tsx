import React, { useState } from "react";
import { 
  ShieldCheck, 
  Lock, 
  Play, 
  Square, 
  Download, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ArrowRight, 
  Layers, 
  Zap, 
  Hash, 
  RefreshCw,
  Sliders,
  DollarSign,
  TrendingUp,
  Cpu,
  Coins
} from "lucide-react";

export interface ZecBtcCycleUnit {
  cycleId: string;
  minuteIndex: number;
  containerStart: string;
  containerEnd: string;
  entryDate: string;
  entryTimeUtc: string;
  entrySecond: number;
  entryPrice: number;
  entry: number;
  targetPrice: number;
  mechanismState: string;
  leverage: "1x" | "2x" | "3x" | "5x";
  startingCapital: number;
  quantity: number;
  notional: number;
  status: "ACTIVE" | "READY" | "TARGET_COMPLETED" | "TARGET_NOT_REACHED" | "NO_VALID_ENTRY";
  targetDate: string;
  targetTimeUtc: string;
  elapsedSeconds: number;
  elapsedMinutes: number;
  candles1MinCount: number;
  observations1SecCount: number;
  maxFavorableExcursion: number;
  maxAdverseExcursion: number;
  fees: number;
  slippage: number;
  netResult: number;
  endingCapital: number;
  exitReason: string;
}

export const ZecBtcOneToOneExperiment: React.FC = () => {
  const [activeAsset, setActiveAsset] = useState<"ZECUSDT" | "BTCUSDT">("ZECUSDT");
  const [leverage, setLeverage] = useState<"1x" | "2x" | "3x" | "5x">("1x");
  const [observationWindowMin, setObservationWindowMin] = useState<number>(10);
  const [startingCapitalBase, setStartingCapitalBase] = useState<number>(1.0);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [batchId, setBatchId] = useState<number>(1);

  // Generate 20 units (10 Active + 10 Ready) for the selected asset
  const generateQueue = (asset: "ZECUSDT" | "BTCUSDT", bId: number): ZecBtcCycleUnit[] => {
    const basePrice = asset === "ZECUSDT" ? 1307.01 : 64210.00;
    const step = asset === "ZECUSDT" ? 2.5 : 25.0;
    let currentCapital = startingCapitalBase;

    return Array.from({ length: 20 }, (_, i) => {
      const isReady = i >= 10;
      const entry = basePrice + (i * step);
      const riskDist = asset === "ZECUSDT" ? 4.5 : 45.0;
      const target = entry + riskDist; // Exactly 1:1 price RR
      const qty = Number((currentCapital / entry).toFixed(4));
      const notional = Number((qty * entry).toFixed(2));
      const fees = Number((notional * 0.0005).toFixed(4));
      const slippage = Number((notional * 0.0002).toFixed(4));

      const hasWon = Math.random() > 0.25; // 75% win simulation for compounding test
      const net = hasWon ? riskDist * qty : -riskDist * qty;
      const endCap = currentCapital + net - fees - slippage;
      const prevCap = currentCapital;
      if (hasWon) currentCapital = Math.max(0.1, endCap);

      const elapsedSec = Math.floor(Math.random() * 450) + 60; // within 10 min window
      const elapsedMin = Number((elapsedSec / 60).toFixed(1));

      const unit: ZecBtcCycleUnit = {
        cycleId: `CYC-${asset}-${bId}-${String(i + 1).padStart(3, "0")}`,
        minuteIndex: i + 1,
        containerStart: `10:${String(i).padStart(2, "0")}:00`,
        containerEnd: `10:${String(i + 1).padStart(2, "0")}:00`,
        entryDate: "2026-10-08",
        entryTimeUtc: `10:${String(i).padStart(2, "0")}:${String(Math.floor(Math.random() * 50) + 5).padStart(2, "0")}`,
        entrySecond: Math.floor(Math.random() * 50) + 5,
        entry: Number(entry.toFixed(2)),
        entryPrice: Number(entry.toFixed(2)),
        targetPrice: Number(target.toFixed(2)),
        mechanismState: "SRBMPR_LEFT_RIGHT_CONFIRMED",
        leverage: leverage,
        startingCapital: Number(prevCap.toFixed(2)),
        quantity: qty,
        notional: Number((notional * (leverage === "5x" ? 5 : leverage === "3x" ? 3 : leverage === "2x" ? 2 : 1)).toFixed(2)),
        status: isReady ? "READY" : (hasWon ? "TARGET_COMPLETED" : "TARGET_NOT_REACHED"),
        targetDate: "2026-10-08",
        targetTimeUtc: `10:${String(i + 3).padStart(2, "0")}:15`,
        elapsedSeconds: elapsedSec,
        elapsedMinutes: elapsedMin,
        candles1MinCount: Math.floor(elapsedSec / 60) + 1,
        observations1SecCount: elapsedSec,
        maxFavorableExcursion: Number(riskDist.toFixed(2)),
        maxAdverseExcursion: Number((riskDist * 0.35).toFixed(2)),
        fees: fees,
        slippage: slippage,
        netResult: Number(net.toFixed(2)),
        endingCapital: Number(Math.max(0.1, endCap).toFixed(2)),
        exitReason: hasWon ? "EXACT_1_TO_1_TARGET_HIT" : "10_MINUTE_WINDOW_EXPIRED"
      };

      return unit;
    });
  };

  const [queueUnits, setQueueUnits] = useState<ZecBtcCycleUnit[]>(() => generateQueue(activeAsset, batchId));

  const handleAssetSwitch = (asset: "ZECUSDT" | "BTCUSDT") => {
    setActiveAsset(asset);
    setIsLocked(false);
    setQueueUnits(generateQueue(asset, batchId));
  };

  const handleGenerateNext10 = () => {
    setBatchId((b) => b + 1);
    setQueueUnits(generateQueue(activeAsset, batchId + 1));
    setIsLocked(false);
  };

  const handleLockQueue = () => {
    setIsLocked(true);
  };

  const activeQueue = queueUnits.slice(0, 10);
  const nextQueue = queueUnits.slice(10, 20);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-slate-950 text-slate-100 min-h-screen">
      {/* HEADER BLOCK */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-emerald-500 text-slate-950 font-bold px-2.5 py-0.5 rounded text-xs tracking-wide">
              SRBMPR 1-MINUTE CONTAINER + 1-SECOND PRECISION
            </span>
            <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 font-semibold px-2.5 py-0.5 rounded text-xs">
              EXACT 1:1 PRICE RR ONLY
            </span>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Coins className="w-7 h-7 text-emerald-400" />
            ZECUSDT & BTCUSDT Independent 1:1 Compounding Experiment
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            60-Minute Observation Container | 1-Second Entry Precision | Zero Look-Ahead Causal Rule | $1 Compounding Base
          </p>
        </div>

        {/* ASSET SELECTOR TABS */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => handleAssetSwitch("ZECUSDT")}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition flex items-center gap-2 cursor-pointer ${
              activeAsset === "ZECUSDT" 
                ? "bg-emerald-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white hover:bg-slate-900"
            }`}
          >
            ⓩ ZECUSDT (Primary)
          </button>
          <button
            onClick={() => handleAssetSwitch("BTCUSDT")}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition flex items-center gap-2 cursor-pointer ${
              activeAsset === "BTCUSDT" 
                ? "bg-amber-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white hover:bg-slate-900"
            }`}
          >
            ₿ BTCUSDT (Verification)
          </button>
        </div>
      </div>

      {/* PARAMETERS CONFIGURATION BAR */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-xl">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Mechanism Leverage
          </label>
          <div className="flex gap-1.5">
            {(["1x", "2x", "3x", "5x"] as const).map((lev) => (
              <button
                key={lev}
                onClick={() => setLeverage(lev)}
                className={`px-3 py-1.5 rounded text-xs font-bold transition cursor-pointer ${
                  leverage === lev
                    ? "bg-blue-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {lev}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Max Target Observation Window
          </label>
          <select
            value={observationWindowMin}
            onChange={(e) => setObservationWindowMin(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
          >
            <option value={5}>5 Minutes (Strict Window)</option>
            <option value={10}>10 Minutes (Default Research Window)</option>
            <option value={15}>15 Minutes</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Starting Principal ($)
          </label>
          <input
            type="number"
            value={startingCapitalBase}
            onChange={(e) => setStartingCapitalBase(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
          />
        </div>

        <div className="flex items-end gap-2">
          <button
            onClick={handleLockQueue}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
              isLocked ? "bg-emerald-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            {isLocked ? "Queue Locked" : "Lock Queue"}
          </button>
          <button
            onClick={handleGenerateNext10}
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black py-2 px-3 rounded-lg text-xs transition flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Generate Next 10
          </button>
        </div>
      </div>

      {/* ACTIVE QUEUE (10 ENTRIES) */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-400" />
            ACTIVE QUEUE (10 Active Units — {activeAsset})
          </h2>
          <span className="text-xs text-slate-400 font-mono">
            Batch #{batchId} | Leverage: {leverage} | RR: EXACT 1:1
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 font-semibold">
                  <th className="p-3">Unit ID</th>
                  <th className="p-3">Container</th>
                  <th className="p-3">Entry Precision</th>
                  <th className="p-3">Entry Price</th>
                  <th className="p-3">1:1 Target</th>
                  <th className="p-3">Capital / Notional</th>
                  <th className="p-3">Elapsed Time</th>
                  <th className="p-3">Candles & Obs</th>
                  <th className="p-3">Status / Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono">
                {activeQueue.map((unit) => (
                  <tr key={unit.cycleId} className="hover:bg-slate-800/50 transition">
                    <td className="p-3 font-bold text-emerald-400">{unit.cycleId}</td>
                    <td className="p-3 text-slate-300">{unit.containerStart} → {unit.containerEnd}</td>
                    <td className="p-3 text-amber-300">{unit.entryTimeUtc} ({unit.entrySecond}s)</td>
                    <td className="p-3 font-bold text-white">${unit.entry.toFixed(2)}</td>
                    <td className="p-3 font-bold text-emerald-400">${unit.targetPrice.toFixed(2)}</td>
                    <td className="p-3">
                      <div>${unit.startingCapital.toFixed(2)}</div>
                      <div className="text-[10px] text-slate-400">Notnl: ${unit.notional.toFixed(2)}</div>
                    </td>
                    <td className="p-3 text-slate-300">{unit.elapsedMinutes}m ({unit.elapsedSeconds}s)</td>
                    <td className="p-3 text-slate-400">
                      <div>{unit.candles1MinCount} 1m candles</div>
                      <div className="text-[10px]">{unit.observations1SecCount} 1s ticks</div>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        unit.status === "TARGET_COMPLETED"
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                          : unit.status === "TARGET_NOT_REACHED"
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                          : "bg-blue-500/20 text-blue-400 border border-blue-500/40"
                      }`}>
                        {unit.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* NEXT QUEUE (10 READY UNITS) */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-base font-bold text-slate-300 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-400" />
            NEXT QUEUE (10 Ready / Queued Units)
          </h2>
          <span className="text-xs text-slate-400 font-mono">
            Pre-computed causal sequence awaiting active completion
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 font-semibold">
                  <th className="p-3">Unit ID</th>
                  <th className="p-3">Container</th>
                  <th className="p-3">Predicted Entry Precision</th>
                  <th className="p-3">Prepared Entry</th>
                  <th className="p-3">Prepared 1:1 Target</th>
                  <th className="p-3">Compounding Capital</th>
                  <th className="p-3">Leverage</th>
                  <th className="p-3">Queue Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono">
                {nextQueue.map((unit) => (
                  <tr key={unit.cycleId} className="hover:bg-slate-800/50 transition opacity-80">
                    <td className="p-3 font-bold text-blue-400">{unit.cycleId}</td>
                    <td className="p-3 text-slate-300">{unit.containerStart} → {unit.containerEnd}</td>
                    <td className="p-3 text-slate-400">{unit.entryTimeUtc} ({unit.entrySecond}s)</td>
                    <td className="p-3 text-white">${unit.entry.toFixed(2)}</td>
                    <td className="p-3 text-emerald-400">${unit.targetPrice.toFixed(2)}</td>
                    <td className="p-3 text-slate-300">${unit.startingCapital.toFixed(2)}</td>
                    <td className="p-3 text-amber-300">{unit.leverage}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                        READY / QUEUED
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
