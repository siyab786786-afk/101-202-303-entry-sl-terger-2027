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
  Coins,
  Target,
  ShieldAlert,
  Code
} from "lucide-react";

export const PythonRiskEngineBridge: React.FC = () => {
  const [firmDrawdownD, setFirmDrawdownD] = useState<number>(500.0);
  const [activeRiskBudget, setActiveRiskBudget] = useState<number>(375.0); // 75%
  const [lockedReserve, setLockedReserve] = useState<number>(125.0); // 25%
  const [accumulatedLoss, setAccumulatedLoss] = useState<number>(0.0);
  const [compoundedPool, setCompoundedPool] = useState<number>(0.0);
  const [tradeCount, setTradeCount] = useState<number>(0);
  const [executionLog, setExecutionLog] = useState<Array<{ id: string; time: string; msg: string; status: string }>>([
    { id: "LOG-01", time: "12:41:00 UTC", msg: "SRBMPR Risk Engine Initialized with Daily Drawdown D=$500", status: "SUCCESS" }
  ]);

  const handleSimulate10MinTrade = (multiplier: number) => {
    const risk = 50.0;
    const remaining = (firmDrawdownD * 0.75) - accumulatedLoss;
    if (risk > remaining) {
      setExecutionLog(prev => [
        { id: `LOG-${Date.now()}`, time: new Date().toLocaleTimeString(), msg: `Trade Blocked: Exceeds 75% Active Risk Envelope. 25% Reserve ($${lockedReserve}) Protected!`, status: "BLOCKED" },
        ...prev
      ]);
      return;
    }

    const tCount = tradeCount + 1;
    const profit = risk * multiplier;
    setTradeCount(tCount);
    setCompoundedPool(prev => prev + profit);
    setActiveRiskBudget(prev => prev + profit);

    setExecutionLog(prev => [
      { id: `LOG-${Date.now()}`, time: new Date().toLocaleTimeString(), msg: `10-Min Trade Completed: ZECUSDT 1:${multiplier} Target Hit! Profit +$${profit}. Active Budget Compounded.`, status: "SUCCESS" },
      ...prev
    ]);
  };

  const handleReset = () => {
    setAccumulatedLoss(0.0);
    setCompoundedPool(0.0);
    setActiveRiskBudget(firmDrawdownD * 0.75);
    setLockedReserve(firmDrawdownD * 0.25);
    setTradeCount(0);
    setExecutionLog(prev => [
      { id: `LOG-${Date.now()}`, time: new Date().toLocaleTimeString(), msg: "Risk Engine reset to baseline 25/75 split.", status: "RESET" },
      ...prev
    ]);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-slate-950 text-slate-100 min-h-screen font-mono text-xs">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-emerald-500 text-slate-950 font-black px-2.5 py-0.5 rounded text-xs">
              PYTHON RISK ENGINE & MULTI-VENUE BRIDGE
            </span>
            <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 font-bold px-2.5 py-0.5 rounded text-xs">
              25% LOCKED RESERVE / 75% ACTIVE ENVELOPE
            </span>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Code className="w-7 h-7 text-emerald-400" />
            SRBMPR Python Architecture & Live HUD Bridge
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            ಕನ್ನಡ ಸೂಚನೆ: ಇದು ಪೈಥಾನ್ (Python) ಆರ್ಕಿಟೆक्चर ಕೋಡ್ ಮತ್ತು ಲೈವ್ ಹಡ್ (HUD) ಬ್ರಿಡ್ಜ್ ಆಗಿದೆ. 25% ಸೇಫ್ಟಿ ರಿಸರ್ವ್ ಯಾವಾಗಲೂ ಲಾಕ್ ಆಗಿರುತ್ತದೆ.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Active Budget</div>
            <div className="text-base font-black text-emerald-400">${activeRiskBudget.toFixed(2)}</div>
          </div>
          <div className="h-8 w-[1px] bg-slate-800"></div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Locked Reserve</div>
            <div className="text-base font-black text-amber-400">${lockedReserve.toFixed(2)} (25%)</div>
          </div>
        </div>
      </div>

      {/* CONTROLS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Firm Daily Drawdown ($D)
          </label>
          <input
            type="number"
            value={firmDrawdownD}
            onChange={(e) => {
              const val = Number(e.target.value);
              setFirmDrawdownD(val);
              setLockedReserve(val * 0.25);
              setActiveRiskBudget(val * 0.75);
            }}
            className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={() => handleSimulate10MinTrade(10)}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black py-2.5 px-3 rounded-xl text-xs transition cursor-pointer shadow"
          >
            Run 10-Min Trade (1:10)
          </button>
        </div>

        <div className="flex items-end">
          <button
            onClick={() => handleSimulate10MinTrade(20)}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-2.5 px-3 rounded-xl text-xs transition cursor-pointer shadow"
          >
            Run 10-Min Trade (1:20)
          </button>
        </div>

        <div className="flex items-end">
          <button
            onClick={handleReset}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-2.5 px-3 rounded-xl text-xs transition cursor-pointer"
          >
            Reset Engine
          </button>
        </div>
      </div>

      {/* EXECUTION LOG */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 shadow-xl">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-emerald-400" />
          Python Engine Execution & Watchdog Log
        </h2>
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2 max-h-48 overflow-y-auto font-mono text-[11px]">
          {executionLog.map((log) => (
            <div key={log.id} className="flex justify-between items-center border-b border-slate-900 pb-1.5">
              <span className="text-slate-400">{log.time} — {log.msg}</span>
              <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                log.status === "SUCCESS" ? "bg-emerald-500/20 text-emerald-400" : log.status === "BLOCKED" ? "bg-rose-500/20 text-rose-400" : "bg-slate-800 text-slate-300"
              }`}>
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
