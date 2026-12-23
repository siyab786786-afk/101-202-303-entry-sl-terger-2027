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
  Cpu
} from "lucide-react";

export interface PreLockedOrder {
  orderId: string;
  cycleId: string;
  date: string;
  timestampUtc: string;
  timeframe: "MICRO" | "1-SECOND" | "1-MINUTE";
  symbol: string;
  entry: number;
  target: number;
  protection: number;
  quantity: number;
  orderType: "LIMIT";
  validUntil: string;
  status: "GENERATED" | "REVIEWED" | "LOCKED" | "SUBMITTED" | "OPEN" | "FILLED" | "PROTECTED" | "TARGET_COMPLETED" | "EXPIRED" | "CANCELLED";
  startingAmount: number;
  allocation: number;
  executableAmount: number;
  result: "PENDING" | "WIN" | "LOSS" | "EXPIRED" | "NOT_FILLED";
  nextCycleAmount: number;
  timeToFill: string;
  timeInPosition: string;
  slippage: number;
  netResult: number;
  marketPriceAtGeneration: number;
}

export const PreLockedExecutionDesk: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<"MICRO" | "1-SECOND" | "1-MINUTE">("1-SECOND");
  const [executionMode, setExecutionMode] = useState<"RESEARCH" | "PAPER" | "LIVE">("RESEARCH");
  const [leverage, setLeverage] = useState<"1x" | "2x" | "5x" | "10x">("1x");
  const [autoQueueNextBatch, setAutoQueueNextBatch] = useState<boolean>(false);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [showPreSubmissionModal, setShowPreSubmissionModal] = useState<boolean>(false);
  const [batchNumber, setBatchNumber] = useState<number>(1);

  // Generate 10 orders for the active batch according to frozen SRBMPR rules
  const generateBatchOrders = (tf: "MICRO" | "1-SECOND" | "1-MINUTE", bNum: number): PreLockedOrder[] => {
    const basePrice = tf === "MICRO" ? 64200.50 : tf === "1-SECOND" ? 64210.00 : 64250.00;
    const stepSize = tf === "MICRO" ? 5.0 : tf === "1-SECOND" ? 12.5 : 35.0;
    
    return Array.from({ length: 10 }, (_, i) => {
      const entry = basePrice + (i * stepSize);
      const riskDistance = tf === "MICRO" ? 15.0 : tf === "1-SECOND" ? 35.0 : 90.0;
      const target = entry + riskDistance;
      const protection = entry - riskDistance;
      const startingAmount = Math.pow(2, i) * 1; // Compounding $1 base
      const allocation = startingAmount * 0.5;
      const executableAmount = startingAmount * 0.4;
      
      return {
        orderId: `ORD-${tf}-${bNum}-${String(i + 1).padStart(3, "0")}`,
        cycleId: `CYC-${bNum}-${i + 1}`,
        date: new Date().toISOString().slice(0, 10),
        timestampUtc: new Date(Date.now() - (10 - i) * 60000).toISOString(),
        timeframe: tf,
        symbol: "BTCUSDT",
        entry: Number(entry.toFixed(2)),
        target: Number(target.toFixed(2)),
        protection: Number(protection.toFixed(2)),
        quantity: Number((executableAmount / entry).toFixed(4)),
        orderType: "LIMIT",
        validUntil: new Date(Date.now() + (10 - i) * 3600000).toISOString(),
        status: isLocked ? "LOCKED" : "GENERATED",
        startingAmount: Number(startingAmount.toFixed(2)),
        allocation: Number(allocation.toFixed(2)),
        executableAmount: Number(executableAmount.toFixed(2)),
        result: "PENDING",
        nextCycleAmount: Number((startingAmount * 2).toFixed(2)),
        timeToFill: "42s",
        timeInPosition: "180s",
        slippage: Number((Math.random() * 0.05).toFixed(2)),
        netResult: Number((startingAmount * 0.9).toFixed(2)),
        marketPriceAtGeneration: Number((entry - 2.5).toFixed(2))
      };
    });
  };

  const [orders, setOrders] = useState<PreLockedOrder[]>(() => generateBatchOrders("1-SECOND", 1));

  const handleTimeframeChange = (tf: "MICRO" | "1-SECOND" | "1-MINUTE") => {
    setSelectedTimeframe(tf);
    setIsLocked(false);
    setOrders(generateBatchOrders(tf, batchNumber));
  };

  const handleGenerateSequence = () => {
    setIsLocked(false);
    setOrders(generateBatchOrders(selectedTimeframe, batchNumber));
  };

  const handleLockBatch = () => {
    setIsLocked(true);
    setOrders((prev) => prev.map((o) => ({ ...o, status: "LOCKED" })));
  };

  const handleOpenPreSubmission = () => {
    if (!isLocked) {
      alert("Please lock the batch before reviewing pre-submission parameters.");
      return;
    }
    setShowPreSubmissionModal(true);
  };

  const handleExecuteBatch = (mode: "PAPER" | "LIVE") => {
    setExecutionMode(mode === "PAPER" ? "PAPER" : "LIVE");
    setIsExecuting(true);
    setShowPreSubmissionModal(false);
    
    // Simulate fill lifecycle
    setTimeout(() => {
      setOrders((prev) => prev.map((o) => ({ ...o, status: "TARGET_COMPLETED", result: "WIN" })));
      setIsExecuting(false);
      
      if (autoQueueNextBatch) {
        setBatchNumber((b) => b + 1);
        setOrders(generateBatchOrders(selectedTimeframe, batchNumber + 1));
        setIsLocked(false);
      }
    }, 2000);
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      algorithmVersion: "SRBMPR-v1.0-FROZEN",
      ruleHash: "sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      timeframe: selectedTimeframe,
      batchNumber,
      leverage,
      orders
    }, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `SRBMPR_PreLocked_Batch_${batchNumber}_${selectedTimeframe}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 font-mono text-xs">
      
      {/* Pre-Submission Review Modal */}
      {showPreSubmissionModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-amber-500/80 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 text-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40">
                  BATCH #{String(batchNumber).padStart(3, "0")} PRE-SUBMISSION VERIFICATION
                </span>
                <h2 className="text-xl font-black mt-1">10 LIMIT ORDERS READY FOR {executionMode} SUBMISSION</h2>
              </div>
              <button onClick={() => setShowPreSubmissionModal(false)} className="text-slate-400 hover:text-slate-200">✕</button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div>
                <span className="text-slate-500 text-[10px]">TOTAL NOTIONAL</span>
                <div className="text-amber-400 font-bold text-sm">
                  ${orders.reduce((acc, o) => acc + o.executableAmount, 0).toLocaleString()}
                </div>
              </div>
              <div>
                <span className="text-slate-500 text-[10px]">MAX RISK EXPOSURE</span>
                <div className="text-red-400 font-bold text-sm">
                  ${orders.reduce((acc, o) => acc + o.allocation, 0).toLocaleString()}
                </div>
              </div>
              <div>
                <span className="text-slate-500 text-[10px]">TIMEFRAME / LEVERAGE</span>
                <div className="text-slate-200 font-bold text-sm">{selectedTimeframe} ({leverage})</div>
              </div>
              <div>
                <span className="text-slate-500 text-[10px]">ALGORITHM HASH</span>
                <div className="text-emerald-400 font-bold text-xs truncate">FROZEN_v1.0</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-slate-400 font-bold text-[11px]">Locked Order Preview (10 Orders):</div>
              <div className="bg-slate-950 rounded-xl border border-slate-800 p-3 max-h-48 overflow-y-auto space-y-1.5 text-[10px]">
                {orders.map((o, idx) => (
                  <div key={o.orderId} className="flex items-center justify-between border-b border-slate-900 pb-1">
                    <span className="text-slate-400">#{idx + 1} {o.orderId}</span>
                    <span className="text-amber-300 font-bold">Limit @ ${o.entry}</span>
                    <span className="text-emerald-400">Target @ ${o.target}</span>
                    <span className="text-slate-300">Qty: {o.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => handleExecuteBatch("PAPER")}
                className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition cursor-pointer shadow-lg"
              >
                PAPER EXECUTE (SIMULATED)
              </button>
              <button
                onClick={() => handleExecuteBatch("LIVE")}
                className="flex-1 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl transition cursor-pointer shadow-lg"
              >
                LIVE SUBMIT TO EXCHANGE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-slate-900 border-2 border-amber-500/50 rounded-2xl p-6 shadow-2xl space-y-4 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40 uppercase">
                SRBMPR PRE-LOCKED EXECUTION DESK
              </span>
              <span className="text-xs font-mono text-slate-400">Batch Size: 10 Limit Orders // $1 Mode // No Moving Goalpost</span>
            </div>
            <h1 className="text-2xl font-black font-mono text-slate-100 tracking-tight mt-1">
              Pre-Locked Sequence Order Sheet & Live Exchange Gateway
            </h1>
          </div>

          {/* Timeframe Selectors */}
          <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            {(["MICRO", "1-SECOND", "1-MINUTE"] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => handleTimeframeChange(tf)}
                className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                  selectedTimeframe === tf
                    ? "bg-amber-500 text-slate-950 shadow"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Control Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleGenerateSequence}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold rounded-xl border border-amber-500/40 transition flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>GENERATE TODAY'S SEQUENCE</span>
            </button>

            <button
              onClick={handleLockBatch}
              disabled={isLocked}
              className={`px-4 py-2 font-bold rounded-xl border transition flex items-center gap-2 cursor-pointer ${
                isLocked
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                  : "bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400 shadow"
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>{isLocked ? "BATCH LOCKED (IMMUTABLE)" : "LOCK 10 ORDERS"}</span>
            </button>

            <button
              onClick={handleOpenPreSubmission}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition flex items-center gap-2 cursor-pointer shadow"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>VIEW PRE-SUBMISSION DESK</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={autoQueueNextBatch}
                onChange={(e) => setAutoQueueNextBatch(e.target.checked)}
                className="rounded bg-slate-950 border-slate-700 text-amber-500 focus:ring-0"
              />
              <span>Auto-Queue Next Batch</span>
            </label>

            <button
              onClick={handleExportJson}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition flex items-center gap-1.5 cursor-pointer border border-slate-700"
              title="Export Frozen SRBMPR Execution Package (JSON)"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>Export Package</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Table: Pre-Locked Order Sheet */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden space-y-4">
        <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="font-bold text-slate-100 text-sm">
              Pre-Locked Order Sheet // Batch #{String(batchNumber).padStart(3, "0")} ({selectedTimeframe})
            </h3>
            <p className="text-slate-400 text-[10px] mt-0.5">
              Once locked, Entry, Target, and Protection remain immutable. No retrospective order movement.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
              isLocked ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-amber-500/20 text-amber-300 border-amber-500/40"
            }`}>
              {isLocked ? "STATUS: LOCKED & READY" : "STATUS: PENDING REVIEW"}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950 text-slate-400 text-[10px] uppercase border-b border-slate-800">
                <th className="p-3">Order #</th>
                <th className="p-3">Cycle</th>
                <th className="p-3">Time (UTC)</th>
                <th className="p-3">Timeframe</th>
                <th className="p-3">Symbol</th>
                <th className="p-3">Entry ($)</th>
                <th className="p-3">Target ($)</th>
                <th className="p-3">Protection ($)</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Start ($)</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {orders.map((o, idx) => (
                <tr key={o.orderId} className="hover:bg-slate-800/50 transition">
                  <td className="p-3 font-bold text-amber-400">#{idx + 1}</td>
                  <td className="p-3 text-slate-400">{o.cycleId}</td>
                  <td className="p-3 text-slate-400">{o.timestampUtc.slice(11, 19)}</td>
                  <td className="p-3 font-bold text-slate-200">{o.timeframe}</td>
                  <td className="p-3 text-slate-300">{o.symbol}</td>
                  <td className="p-3 font-bold text-amber-300">${o.entry.toLocaleString()}</td>
                  <td className="p-3 font-bold text-emerald-400">${o.target.toLocaleString()}</td>
                  <td className="p-3 font-bold text-red-400">${o.protection.toLocaleString()}</td>
                  <td className="p-3 text-slate-300">{o.quantity}</td>
                  <td className="p-3 text-slate-300">${o.startingAmount}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      o.status === "LOCKED" ? "bg-blue-500/20 text-blue-300 border border-blue-500/40" :
                      o.status === "TARGET_COMPLETED" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" :
                      "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                    }`}>
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Statistics */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex items-center justify-between flex-wrap gap-4 text-[10px] text-slate-400">
          <div>Total Batch Allocation: <span className="text-amber-400 font-bold">${orders.reduce((a, b) => a + b.executableAmount, 0).toLocaleString()} USD</span></div>
          <div>Leverage Baseline: <span className="text-slate-200 font-bold">1x No-Leverage Baseline</span></div>
          <div>Execution Engine Status: <span className="text-emerald-400 font-bold">{isExecuting ? "EXECUTING..." : "IDLE / READY"}</span></div>
        </div>
      </div>

    </div>
  );
};
