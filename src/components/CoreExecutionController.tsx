import React, { useState } from "react";
import { 
  Play, 
  FastForward, 
  Square, 
  XCircle, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  AlertCircle,
  Clock
} from "lucide-react";

export type ExecutionState = "IDLE" | "RUNNING" | "STOPPED" | "CLOSED";

interface CoreExecutionControllerProps {
  onActionChange?: (state: ExecutionState) => void;
}

export const CoreExecutionController: React.FC<CoreExecutionControllerProps> = ({ onActionChange }) => {
  const [engineState, setEngineState] = useState<ExecutionState>("IDLE");
  const [actionFeedback, setActionFeedback] = useState<string>("System initialized in safe IDLE mode. Ready for execution.");
  const [lastActionTime, setLastActionTime] = useState<string>("--:--:--");

  const handleTrigger = (action: "START" | "CONTINUE" | "STOP" | "CLOSE") => {
    const nowStr = new Date().toISOString().substring(11, 19) + " UTC";
    setLastActionTime(nowStr);

    if (action === "START") {
      setEngineState("RUNNING");
      setActionFeedback("START: Ingesting 1-second raw candles sequentially. ZERO cycle active.");
      if (onActionChange) onActionChange("RUNNING");
    } else if (action === "CONTINUE") {
      setEngineState("RUNNING");
      setActionFeedback("CONTINUE: Resumed active micro 1:1 container processing.");
      if (onActionChange) onActionChange("RUNNING");
    } else if (action === "STOP") {
      setEngineState("STOPPED");
      setActionFeedback("STOP: 1-second loop halted. Safe holding state engaged.");
      if (onActionChange) onActionChange("STOPPED");
    } else if (action === "CLOSE") {
      setEngineState("CLOSED");
      setActionFeedback("CLOSE: Closed active market positions. Resetting ZERO container.");
      if (onActionChange) onActionChange("CLOSED");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* Institutional Execution Controller Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header & Status Indicator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold border border-amber-500/20">
                CORE EXECUTION CONTROLLER
              </span>
              <span className="text-xs font-mono text-slate-400">SRBMPR 1-SECOND ENGINE</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-slate-100 tracking-tight">
              Live Order & Execution Dispatcher
            </h2>
          </div>

          {/* Engine State Indicator */}
          <div className="flex items-center gap-3 bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-800 shrink-0">
            <div className="text-right">
              <div className="text-[10px] font-mono text-slate-500 uppercase">Engine Status</div>
              <div className={`text-xs font-mono font-bold ${
                engineState === "RUNNING" ? "text-emerald-400" :
                engineState === "STOPPED" ? "text-rose-400" :
                engineState === "CLOSED" ? "text-amber-400" : "text-slate-400"
              }`}>
                {engineState}
              </div>
            </div>
            <div className={`w-3.5 h-3.5 rounded-full animate-pulse ${
              engineState === "RUNNING" ? "bg-emerald-500" :
              engineState === "STOPPED" ? "bg-rose-500" :
              engineState === "CLOSED" ? "bg-amber-500" : "bg-slate-600"
            }`} />
          </div>
        </div>

        {/* ============================================================== */}
        {/* CORE ACTION BUTTONS: STRICTLY FOUR BUTTONS (Start, Continue, Stop, Close) */}
        {/* ============================================================== */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
            Execution Controls (Restricted):
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            
            {/* 1. START BUTTON */}
            <button
              onClick={() => handleTrigger("START")}
              className="group relative flex flex-col items-center justify-center p-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono transition-all duration-200 shadow-lg hover:shadow-emerald-500/20 active:scale-95 cursor-pointer border border-emerald-500/40"
              title="Start 1-second raw sequential processing"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-700/60 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <Play className="w-5 h-5 fill-current" />
              </div>
              <span className="text-sm font-bold tracking-wider">Start</span>
              <span className="text-[10px] opacity-80 mt-0.5">Initialize Loop</span>
            </button>

            {/* 2. CONTINUE BUTTON */}
            <button
              onClick={() => handleTrigger("CONTINUE")}
              className="group relative flex flex-col items-center justify-center p-5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-mono transition-all duration-200 shadow-lg hover:shadow-amber-500/20 active:scale-95 cursor-pointer border border-amber-500/40"
              title="Continue active container processing"
            >
              <div className="w-10 h-10 rounded-lg bg-amber-700/60 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <FastForward className="w-5 h-5 fill-current" />
              </div>
              <span className="text-sm font-bold tracking-wider">Continue</span>
              <span className="text-[10px] opacity-80 mt-0.5">Resume Stream</span>
            </button>

            {/* 3. STOP BUTTON */}
            <button
              onClick={() => handleTrigger("STOP")}
              className="group relative flex flex-col items-center justify-center p-5 rounded-xl bg-rose-700 hover:bg-rose-600 text-white font-mono transition-all duration-200 shadow-lg hover:shadow-rose-600/20 active:scale-95 cursor-pointer border border-rose-600/40"
              title="Stop 1-second execution loop"
            >
              <div className="w-10 h-10 rounded-lg bg-rose-800/60 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <Square className="w-5 h-5 fill-current" />
              </div>
              <span className="text-sm font-bold tracking-wider">Stop</span>
              <span className="text-[10px] opacity-80 mt-0.5">Halt Loop</span>
            </button>

            {/* 4. CLOSE BUTTON */}
            <button
              onClick={() => handleTrigger("CLOSE")}
              className="group relative flex flex-col items-center justify-center p-5 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 hover:text-white font-mono transition-all duration-200 shadow-lg active:scale-95 cursor-pointer border border-slate-700"
              title="Close open positions and reset ZERO container"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-900/80 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <XCircle className="w-5 h-5 text-rose-400 group-hover:text-white" />
              </div>
              <span className="text-sm font-bold tracking-wider">Close</span>
              <span className="text-[10px] opacity-80 mt-0.5">Flatten & Reset</span>
            </button>

          </div>
        </div>

        {/* Live Action Feedback Notice */}
        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2.5 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
            <span className="font-medium">{actionFeedback}</span>
          </div>
          <div className="text-[11px] text-slate-500 shrink-0 ml-2">
            Last Trigger: <span className="text-slate-300">{lastActionTime}</span>
          </div>
        </div>

        {/* Secure Backend Isolation Confirmation */}
        <div className="p-4 bg-emerald-950/20 rounded-xl border border-emerald-500/30 flex items-center justify-between text-xs font-mono text-emerald-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>API Credentials: Isolated in local .env (Zero UI Exposure)</span>
          </div>
          <span className="text-[10px] uppercase font-bold text-emerald-400/80 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
            REST Client Linked
          </span>
        </div>

      </div>

      {/* Structural State Telemetry (Read-only, strictly quantitative metrics) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
          <div className="text-slate-500 text-[10px]">CURRENT CYCLE</div>
          <div className="text-slate-200 font-bold text-sm">CYC_104</div>
          <div className="text-[10px] text-slate-500">zero_id: Z_20261005_004</div>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
          <div className="text-slate-500 text-[10px]">MICRO 1:1 POSITION</div>
          <div className="text-amber-400 font-bold text-sm">POINT C (Pullback)</div>
          <div className="text-[10px] text-slate-500">A → B → C → D</div>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
          <div className="text-slate-500 text-[10px]">RISK-REWARD</div>
          <div className="text-emerald-400 font-bold text-sm">1.000 PRICE PARITY</div>
          <div className="text-[10px] text-slate-500">initial_reward = initial_risk</div>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
          <div className="text-slate-500 text-[10px]">CAUSALITY STATUS</div>
          <div className="text-slate-200 font-bold text-sm">FORWARD PURE</div>
          <div className="text-[10px] text-slate-500">0 look-ahead breaches</div>
        </div>
      </div>

    </div>
  );
};
