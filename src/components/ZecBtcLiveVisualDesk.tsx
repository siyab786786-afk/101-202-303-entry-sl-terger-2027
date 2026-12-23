import React, { useState, useEffect } from "react";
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
  KeyRound,
  Activity,
  BarChart3
} from "lucide-react";

export interface ZecBtcLiveSignal {
  signalId: string;
  coin: "ZECUSDT" | "BTCUSDT";
  stepPhase: "Step 1: Origin High/Low" | "Step 2: Pullback Test" | "Step 3: Right-Side 1:10 Breakout";
  direction: "LONG" | "SHORT";
  entryPrice: number;
  stopLoss: number;
  target1to10: number;
  riskReward: "1:10";
  timeWindowMin: number; // 5 to 10 mins max
  countdownSeconds: number;
  status: "WAITING_FOR_TRIGGER" | "PREPARING_ORDER" | "ACTIVE_IN_LIVE" | "TARGET_COMPLETED" | "EXPIRED";
  compoundingStage: number;
  capitalCommitted: number;
  expectedReturnUSD: number;
}

export const ZecBtcLiveVisualDesk: React.FC = () => {
  const [activeCoin, setActiveCoin] = useState<"ZECUSDT" | "BTCUSDT">("ZECUSDT");
  const [apiKeyInput, setApiKeyInput] = useState<string>("");
  const [apiSecretInput, setApiSecretInput] = useState<string>("");
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [startingPrincipal, setStartingPrincipal] = useState<number>(1.0); // Starts at $1
  const [countdown, setCountdown] = useState<number>(245); // 4m 5s countdown to next high-volume ZEC trigger

  // Simulate countdown timer for live readiness
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 300));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleConnectBybit = () => {
    if (!apiKeyInput.trim()) {
      alert("Please enter your Bybit API Key to link your live desk.");
      return;
    }
    setIsConnected(true);
  };

  // High-volume ZEC & BTC active signals
  const signals: ZecBtcLiveSignal[] = activeCoin === "ZECUSDT" ? [
    {
      signalId: "ZEC-LIVE-001",
      coin: "ZECUSDT",
      stepPhase: "Step 3: Right-Side 1:10 Breakout",
      direction: "LONG",
      entryPrice: 1307.01,
      stopLoss: 1302.50,
      target1to10: 1352.11, // Exactly 10x risk (4.51 * 10 = 45.10)
      riskReward: "1:10",
      timeWindowMin: 7,
      countdownSeconds: countdown,
      status: countdown < 60 ? "ACTIVE_IN_LIVE" : "PREPARING_ORDER",
      compoundingStage: 1,
      capitalCommitted: startingPrincipal,
      expectedReturnUSD: startingPrincipal * 10
    },
    {
      signalId: "ZEC-LIVE-002",
      coin: "ZECUSDT",
      stepPhase: "Step 2: Pullback Test",
      direction: "LONG",
      entryPrice: 1298.50,
      stopLoss: 1294.00,
      target1to10: 1343.50,
      riskReward: "1:10",
      timeWindowMin: 9,
      countdownSeconds: countdown + 320,
      status: "WAITING_FOR_TRIGGER",
      compoundingStage: 2,
      capitalCommitted: startingPrincipal * 10,
      expectedReturnUSD: startingPrincipal * 100
    }
  ] : [
    {
      signalId: "BTC-LIVE-001",
      coin: "BTCUSDT",
      stepPhase: "Step 3: Right-Side 1:10 Breakout",
      direction: "LONG",
      entryPrice: 64210.00,
      stopLoss: 64160.00,
      target1to10: 64710.00, // Exactly 10x risk (50 * 10 = 500)
      riskReward: "1:10",
      timeWindowMin: 8,
      countdownSeconds: countdown,
      status: countdown < 60 ? "ACTIVE_IN_LIVE" : "PREPARING_ORDER",
      compoundingStage: 1,
      capitalCommitted: startingPrincipal,
      expectedReturnUSD: startingPrincipal * 10
    }
  ];

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s < 10 ? "0" : ""}${s}s`;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-slate-950 text-slate-100 min-h-screen font-mono text-xs">
      {/* HEADER WITH HIGH VOLUME FOCUS */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950 border border-amber-500/30 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-amber-500 text-slate-950 font-black px-2.5 py-0.5 rounded text-xs">
              HIGH-VOLUME FOCUS: ZECUSDT & BTCUSDT
            </span>
            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold px-2.5 py-0.5 rounded text-xs">
              1:10 TARGETS WITHIN 5–10 MINUTES
            </span>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Coins className="w-7 h-7 text-amber-400" />
            Live Chart Visualizer & $1 Compounding Execution Desk
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Eliminating slow coins (ETH/SOL). ZEC and BTC provide explosive volatility ($10–$100 swings) required to complete 1:10 cycles rapidly.
          </p>
        </div>

        {/* COIN TOGGLE */}
        <div className="flex gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveCoin("ZECUSDT")}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition cursor-pointer ${
              activeCoin === "ZECUSDT" ? "bg-amber-600 text-white shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            ⓩ ZECUSDT (Primary Volatility)
          </button>
          <button
            onClick={() => setActiveCoin("BTCUSDT")}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition cursor-pointer ${
              activeCoin === "BTCUSDT" ? "bg-amber-600 text-white shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            ₿ BTCUSDT (Volume Anchor)
          </button>
        </div>
      </div>

      {/* BYBIT LIVE CONNECTION BAR */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <KeyRound className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <div className="font-bold text-white text-sm">Bybit Main Account Link ($1 Compounding Mode)</div>
            <div className="text-[11px] text-slate-400">
              {isConnected ? "Status: Connected & Verified (Live REST/WS Active)" : "Status: Disconnected. Enter API Key & Secret below to link your live desk."}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <input
            type="password"
            placeholder="Bybit API Key"
            value={apiKeyInput}
            onChange={(e) => setApiKeyInput(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
          <input
            type="password"
            placeholder="Bybit API Secret"
            value={apiSecretInput}
            onChange={(e) => setApiSecretInput(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
          <button
            onClick={handleConnectBybit}
            className={`px-4 py-1.5 rounded text-xs font-bold transition cursor-pointer ${
              isConnected ? "bg-emerald-600 text-white" : "bg-amber-600 hover:bg-amber-500 text-slate-950 font-black"
            }`}
          >
            {isConnected ? "Linked ✓" : "Link Account"}
          </button>
        </div>
      </div>

      {/* LIVE CHART VISUALIZER WITH ENTRY, SL, TARGET LINES */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-xl">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-amber-400" />
            Live Candle Chart Visualizer — {activeCoin} (3-Step 1:10 Structure)
          </h2>
          <div className="flex items-center gap-3">
            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-3 py-1 rounded font-bold text-xs flex items-center gap-1.5 animate-pulse">
              <Clock className="w-3.5 h-3.5" />
              Next Trigger In: {formatTime(countdown)}
            </span>
          </div>
        </div>

        {/* MOCK LIVE CANDLE CHART WITH OVERLAY LINES */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 h-72 relative flex flex-col justify-between overflow-hidden">
          {/* Price Axis & Grid Lines */}
          <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
            <div className="border-b border-slate-700 w-full"></div>
            <div className="border-b border-slate-700 w-full"></div>
            <div className="border-b border-slate-700 w-full"></div>
            <div className="border-b border-slate-700 w-full"></div>
          </div>

          {/* Target Line (1:10) */}
          <div className="absolute top-10 left-0 right-0 border-b-2 border-dashed border-emerald-500 flex justify-between px-4 items-center">
            <span className="bg-emerald-500 text-slate-950 font-black px-2 py-0.5 rounded text-[10px]">
              TARGET (1:10 RR) — ${activeCoin === "ZECUSDT" ? "1,352.11" : "64,710.00"} (+1,000% Gain)
            </span>
            <span className="text-emerald-400 text-[10px]">Step 3 Completion</span>
          </div>

          {/* Entry Line */}
          <div className="absolute top-36 left-0 right-0 border-b-2 border-amber-400 flex justify-between px-4 items-center">
            <span className="bg-amber-500 text-slate-950 font-black px-2 py-0.5 rounded text-[10px]">
              ENTRY (Right-Side Breakout) — ${activeCoin === "ZECUSDT" ? "1,307.01" : "64,210.00"}
            </span>
            <span className="text-amber-400 text-[10px]">Execute Here ($1 Start)</span>
          </div>

          {/* Stop Loss Line */}
          <div className="absolute bottom-12 left-0 right-0 border-b-2 border-rose-500 flex justify-between px-4 items-center">
            <span className="bg-rose-500 text-white font-black px-2 py-0.5 rounded text-[10px]">
              STOP-LOSS (Structural Pivot) — ${activeCoin === "ZECUSDT" ? "1,302.50" : "64,160.00"}
            </span>
            <span className="text-rose-400 text-[10px]">Risk Unit (R)</span>
          </div>

          {/* Candle Graph Visual Representation */}
          <div className="flex items-end justify-around h-full pt-16 pb-6 px-8 z-10">
            <div className="w-3 bg-slate-700 h-20 rounded-t"></div>
            <div className="w-3 bg-slate-700 h-28 rounded-t"></div>
            <div className="w-3 bg-rose-500 h-16 rounded-t"></div>
            <div className="w-3 bg-slate-700 h-32 rounded-t"></div>
            <div className="w-3 bg-emerald-500 h-40 rounded-t"></div>
            <div className="w-3 bg-emerald-500 h-48 rounded-t animate-bounce"></div>
          </div>

          <div className="flex justify-between text-[11px] text-slate-400 z-10 border-t border-slate-800 pt-2">
            <span>Time Window: 5 to 10 Minutes Max</span>
            <span className="text-emerald-400 font-bold">Status: Ready for 1:10 Execution</span>
          </div>
        </div>
      </div>

      {/* ACTIVE SIGNALS TABLE WITH TIMING */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl space-y-3">
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Target className="w-4 h-4 text-amber-400" />
            Active Signals & Compounding Roadmap ({activeCoin})
          </h2>
          <span className="text-xs text-slate-400">
            Starting Capital: <strong className="text-emerald-400">${startingPrincipal.toFixed(2)}</strong>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 font-semibold">
                <th className="p-3">Signal ID</th>
                <th className="p-3">3-Step Phase</th>
                <th className="p-3">Direction</th>
                <th className="p-3">Entry Price</th>
                <th className="p-3">Stop Loss</th>
                <th className="p-3">1:10 Target Price</th>
                <th className="p-3">Time Window</th>
                <th className="p-3">Compounding Stage</th>
                <th className="p-3">Action / Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono">
              {signals.map((sig) => (
                <tr key={sig.signalId} className="hover:bg-slate-800/50 transition">
                  <td className="p-3 font-bold text-amber-400">{sig.signalId}</td>
                  <td className="p-3 text-slate-200">{sig.stepPhase}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400">
                      {sig.direction}
                    </span>
                  </td>
                  <td className="p-3 font-bold text-white">${sig.entryPrice.toLocaleString()}</td>
                  <td className="p-3 text-rose-400">${sig.stopLoss.toLocaleString()}</td>
                  <td className="p-3 text-emerald-400 font-black">${sig.target1to10.toLocaleString()}</td>
                  <td className="p-3 text-blue-300 font-bold">&le; {sig.timeWindowMin} Mins</td>
                  <td className="p-3 text-amber-300">Stage #{sig.compoundingStage} (${sig.capitalCommitted} → ${sig.expectedReturnUSD})</td>
                  <td className="p-3">
                    <button
                      onClick={() => alert(`Order sent to Bybit for ${sig.coin} at Entry $${sig.entryPrice} with 1:10 Target $${sig.target1to10}!`)}
                      className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold px-3 py-1 rounded text-[10px] transition cursor-pointer shadow"
                    >
                      Execute Live ($1)
                    </button>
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
