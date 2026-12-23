import React, { useState, useEffect } from "react";
import { 
  MicroTradeCycle, 
  INITIAL_MICRO_CYCLES 
} from "../data/microSequenceData";
import { 
  Play, 
  FastForward, 
  Square, 
  XCircle, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Layers,
  ChevronRight,
  TrendingUp,
  Hash
} from "lucide-react";

export const MicroSequenceEngine: React.FC = () => {
  const [cycles, setCycles] = useState<MicroTradeCycle[]>(INITIAL_MICRO_CYCLES);
  const [activeCycleIdx, setActiveCycleIdx] = useState<number>(1);
  const [engineState, setEngineState] = useState<"RUNNING" | "STOPPED" | "CLOSED">("RUNNING");
  
  // 1-minute sequence timer (0 to 60 seconds)
  const [secondsInMinute, setSecondsInMinute] = useState<number>(34);

  const activeCycle = cycles[activeCycleIdx] || cycles[0];

  // Live 1-second ticker advancing the 1-minute cycle
  useEffect(() => {
    if (engineState !== "RUNNING") return;

    const timer = setInterval(() => {
      setSecondsInMinute((prev) => {
        if (prev >= 59) {
          // 1 minute sequence completes! Transition: Previous End = Next Micro Start
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [engineState]);

  // Determine stage based on seconds in minute
  const currentStage: "1:1" | "1:2" | "1:3" | "1:1 (micro)" = 
    secondsInMinute < 18 ? "1:1" :
    secondsInMinute < 36 ? "1:2" :
    secondsInMinute < 54 ? "1:3" : "1:1 (micro)";

  const handleAction = (action: "START" | "CONTINUE" | "STOP" | "CLOSE") => {
    if (action === "START" || action === "CONTINUE") {
      setEngineState("RUNNING");
    } else if (action === "STOP") {
      setEngineState("STOPPED");
    } else if (action === "CLOSE") {
      setEngineState("CLOSED");
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      
      {/* Top Banner: Unbreakable Numerical Law */}
      <div className="bg-slate-900 border-2 border-amber-500/50 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40 uppercase">
                UNBREAKABLE CORE LAW
              </span>
              <span className="text-xs font-mono text-slate-400">Pure Numbers // 1-Minute Micro Cycles</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-mono text-slate-100 tracking-tight mt-1">
              1:1 → 1:2 → 1:3 → 1:1 (micro) → 1:2 → 1:3
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1 max-w-2xl">
              "यह कभी टूटता नहीं, यह न किसी को छोड़ता है। ऊपर जाना हो या नीचे आना हो — यही बनाता है। छोटा-बड़ा मत देखो; सिर्फ Numbers देखो।"
            </p>
          </div>

          {/* 1-Minute Cycle Progress Pill */}
          <div className="bg-slate-950 px-5 py-3 rounded-2xl border border-slate-800 text-right shrink-0">
            <div className="text-[10px] font-mono text-slate-500 uppercase">1-Minute Sequence Timer</div>
            <div className="text-2xl font-black font-mono text-amber-400">
              {secondsInMinute}s / 60s
            </div>
            <div className="text-[10px] font-mono text-emerald-400 font-semibold">
              {secondsInMinute >= 54 ? "MICRO TRANSITIONING" : `PHASE: ${currentStage}`}
            </div>
          </div>
        </div>

        {/* The 6-Stage Visual Chain */}
        <div className="pt-6 space-y-2">
          <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-bold">
            Live Micro Sequence Progression (Strictly In Numbers):
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 font-mono text-xs text-center">
            
            {/* 1:1 */}
            <div className={`p-3 rounded-xl border transition-all ${
              currentStage === "1:1"
                ? "bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg scale-105"
                : secondsInMinute >= 18 ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300" : "bg-slate-950 border-slate-800 text-slate-400"
            }`}>
              <div className="text-xs font-black">1:1</div>
              <div className="text-[10px] opacity-80 mt-1">${activeCycle.target1_1.toLocaleString()}</div>
              <div className="text-[9px] opacity-70">Initial Parity</div>
            </div>

            {/* 1:2 */}
            <div className={`p-3 rounded-xl border transition-all ${
              currentStage === "1:2"
                ? "bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg scale-105"
                : secondsInMinute >= 36 ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300" : "bg-slate-950 border-slate-800 text-slate-400"
            }`}>
              <div className="text-xs font-black">1:2</div>
              <div className="text-[10px] opacity-80 mt-1">${activeCycle.target1_2.toLocaleString()}</div>
              <div className="text-[9px] opacity-70">2x Parity</div>
            </div>

            {/* 1:3 */}
            <div className={`p-3 rounded-xl border transition-all ${
              currentStage === "1:3"
                ? "bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg scale-105"
                : secondsInMinute >= 54 ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300" : "bg-slate-950 border-slate-800 text-slate-400"
            }`}>
              <div className="text-xs font-black">1:3</div>
              <div className="text-[10px] opacity-80 mt-1">${activeCycle.target1_3.toLocaleString()}</div>
              <div className="text-[9px] opacity-70">3x Parity (End)</div>
            </div>

            {/* 1:1 (micro) */}
            <div className={`p-3 rounded-xl border transition-all ${
              currentStage === "1:1 (micro)"
                ? "bg-purple-600 text-white font-bold border-purple-400 shadow-lg scale-105"
                : "bg-purple-950/20 border-purple-800/40 text-purple-300"
            }`}>
              <div className="text-xs font-black">1:1 (micro)</div>
              <div className="text-[10px] opacity-80 mt-1">${activeCycle.nextMicroStartPrice.toLocaleString()}</div>
              <div className="text-[9px] opacity-70">New Micro Inception</div>
            </div>

            {/* 1:2 (micro) */}
            <div className="p-3 rounded-xl border bg-slate-950 border-slate-800 text-slate-400">
              <div className="text-xs font-black">1:2 (micro)</div>
              <div className="text-[10px] opacity-80 mt-1">${(activeCycle.nextMicroStartPrice + 12).toLocaleString()}</div>
              <div className="text-[9px] opacity-70">Micro Extension</div>
            </div>

            {/* 1:3 (micro) */}
            <div className="p-3 rounded-xl border bg-slate-950 border-slate-800 text-slate-400">
              <div className="text-xs font-black">1:3 (micro)</div>
              <div className="text-[10px] opacity-80 mt-1">${(activeCycle.nextMicroStartPrice + 18).toLocaleString()}</div>
              <div className="text-[9px] opacity-70">Micro Completion</div>
            </div>

          </div>
        </div>
      </div>

      {/* The Core Structural Mechanism Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
        
        {/* Left: Previous End = Next Micro Start Rule */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-bold uppercase border-b border-slate-800 pb-3">
            <Sparkles className="w-4 h-4" />
            <span>Rule: Micro Start = Previous End + New Start</span>
          </div>

          <p className="text-slate-300 leading-relaxed">
            "माइक्रो शुरू = नया सीक्वेंस शुरू। माइक्रो कहाँ शुरू होता है, वहीं पिछले का END होता है। माइक्रो शुरू होने से पहले वह 1:3 क्या करता है—उसको देखना पड़ेगा।"
          </p>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">PREVIOUS CYCLE 1:3 END:</span>
              <span className="font-bold text-amber-400 text-sm">
                ${activeCycle.target1_3.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-900 pt-2">
              <span className="text-slate-500">NEXT MICRO START NUMBER:</span>
              <span className="font-bold text-emerald-400 text-sm">
                ${activeCycle.nextMicroStartPrice.toLocaleString()}
              </span>
            </div>
            <div className="text-[10px] text-slate-500 pt-1">
              Zero gap. Target completes exactly as the next micro origin initiates.
            </div>
          </div>
        </div>

        {/* Right: Pure Numbers Only (No Sizing / No Timezone Distortion) */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase border-b border-slate-800 pb-3">
            <Hash className="w-4 h-4" />
            <span>Rule: Pure Numbers Only (Values Without Distraction)</span>
          </div>

          <p className="text-slate-300 leading-relaxed">
            "हम सिर्फ नंबर्स पकड़ रहे हैं। नंबर छोड़कर हम कुछ नहीं पकड़ रहे हैं। नंबर हमें वैल्यू देता है। एक हाई करोड़ डॉलर में गया तो भी सीक्वेंस में कोई बदलाव नहीं आएगा।"
          </p>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">MICRO ENTRY</span>
              <span className="font-bold text-slate-100">${activeCycle.entryNumber.toLocaleString()}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">STOP LOSS (SL)</span>
              <span className="font-bold text-rose-400">${activeCycle.slNumber.toLocaleString()}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">TARGET 1:1</span>
              <span className="font-bold text-emerald-400">${activeCycle.target1_1.toLocaleString()}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">TARGET 1:3</span>
              <span className="font-bold text-emerald-400">${activeCycle.target1_3.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Execution Controls: The Four Clean Buttons */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
        <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
          Core Execution Controls (Start, Continue, Stop, Close):
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs font-bold">
          <button
            onClick={() => handleAction("START")}
            className="flex items-center justify-center gap-2 p-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg transition active:scale-95 cursor-pointer border border-emerald-500/40"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start</span>
          </button>

          <button
            onClick={() => handleAction("CONTINUE")}
            className="flex items-center justify-center gap-2 p-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white shadow-lg transition active:scale-95 cursor-pointer border border-amber-500/40"
          >
            <FastForward className="w-4 h-4 fill-current" />
            <span>Continue</span>
          </button>

          <button
            onClick={() => handleAction("STOP")}
            className="flex items-center justify-center gap-2 p-4 rounded-xl bg-rose-700 hover:bg-rose-600 text-white shadow-lg transition active:scale-95 cursor-pointer border border-rose-600/40"
          >
            <Square className="w-4 h-4 fill-current" />
            <span>Stop</span>
          </button>

          <button
            onClick={() => handleAction("CLOSE")}
            className="flex items-center justify-center gap-2 p-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 shadow-lg transition active:scale-95 cursor-pointer border border-slate-700"
          >
            <XCircle className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>
      </div>

    </div>
  );
};
