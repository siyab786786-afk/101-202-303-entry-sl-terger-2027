import React from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowRight, 
  RotateCw, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Activity
} from "lucide-react";

export const HighLowTransferMatrix: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40 uppercase">
            STRUCTURAL BEHAVIORAL INVARIANTS
          </span>
          <span className="text-xs font-mono text-slate-400">Left-Side Confirmation & Data Transfer</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold font-mono text-slate-100 mt-1">
          High Complete (Higher High), Low Complete (Lower Low) & Low → High Transfer
        </h2>
        <p className="text-xs font-mono text-slate-400 mt-1">
          "हाई कंप्लीट होने के भी उसका हायर हाई चाहिए। लो कंप्लीट होने के लोअर लो चाहिए। लेफ्ट साइड में हायर हाई मिलता है। लो ट्रांसफर होकर हाई में बदल जाता है।"
        </p>
      </div>

      {/* Grid of the 3 Key Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
        
        {/* 1. HIGH COMPLETE REQUIRES HIGHER HIGH */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-bold uppercase border-b border-slate-800 pb-3">
            <TrendingUp className="w-4 h-4" />
            <span>High Complete → Left Side Higher High</span>
          </div>

          <p className="text-slate-300 leading-relaxed">
            "हाई, लो, हाई हम वहाँ काउंट करते हैं—हाई, लो, हाई कभी भी नहीं आता। हाई कंप्लीट होने के बाद भी उसका हायर हाई (Left-Side HH) चाहिए।"
          </p>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">APEX CANDLE:</span>
              <span className="font-bold text-slate-100">$64,285.50</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-900 pt-2">
              <span className="text-slate-500">LEFT-SIDE HIGHER HIGH:</span>
              <span className="font-bold text-amber-300">$64,288.00</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] pt-1">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>Confirmed by left-side historical structure.</span>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
            <strong>The 3 Lower Highs Paradox:</strong>
            <p className="mt-1 text-slate-500 text-[10px]">
              तीसरा लोअर हाई बनने के बाद मार्केट 4th लोअर हाई कभी नहीं बनाता, चाहे कितना भी वॉल्यूम हो—मैकेनिज्म हायर हाई शिफ्ट की माँग करता है।
            </p>
          </div>
        </div>

        {/* 2. LOW COMPLETE REQUIRES LOWER LOW */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-rose-400 font-bold uppercase border-b border-slate-800 pb-3">
            <TrendingDown className="w-4 h-4" />
            <span>Low Complete → Lower Low (LL)</span>
          </div>

          <p className="text-slate-300 leading-relaxed">
            "लो कंप्लीट होने के बाद लोअर लो चाहिए। जब तक बड़ा डेटा शिफ्ट नहीं हुआ, तब तक छोटा डेटा के अंदर भी तुम्हें लो नहीं मिलता।"
          </p>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">TROUGH CANDLE:</span>
              <span className="font-bold text-slate-100">$64,260.00</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-900 pt-2">
              <span className="text-slate-500">LOWER LOW (LL) REQUIRED:</span>
              <span className="font-bold text-rose-400">$64,256.00</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] pt-1">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>Strict lower low structural closure achieved.</span>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
            <strong>Micro to Macro Alignment:</strong>
            <p className="mt-1 text-slate-500 text-[10px]">
              छोटा डेटा में भी हायर हाई/लोअर लो मिलता है, और बड़ा डेटा में भी वही अनुपात मिलता है जब तक बड़ा डेटा शिफ्ट नहीं होता।
            </p>
          </div>
        </div>

        {/* 3. LOW → HIGH TRANSFER */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-purple-400 font-bold uppercase border-b border-slate-800 pb-3">
            <RotateCw className="w-4 h-4" />
            <span>Low → High Behavior Transfer</span>
          </div>

          <p className="text-slate-300 leading-relaxed">
            "जब लो दिखाता है, मंथली एंड फिनिश होने में वह लो ट्रांसफर होकर हाई में बदल जाता है—मतलब लो का डेटा का जो बिहेवियर था, वह वहाँ ट्रांसफर हो जाएगा।"
          </p>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">ORIGINATING LOW LEVEL:</span>
              <span className="font-bold text-rose-300">$64,238.50</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-900 pt-2">
              <span className="text-slate-500">DESTINATION HIGH EXPANSION:</span>
              <span className="font-bold text-purple-300">$64,320.00</span>
            </div>
            <div className="flex items-center gap-1.5 text-purple-400 text-[10px] pt-1">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>Cycle Transfer State: COMPLETE & SHIFTED.</span>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
            <strong>Cycle End Transfer Principle:</strong>
            <p className="mt-1 text-slate-500 text-[10px]">
              Cycle close होने पर लो संरचना समाप्त नहीं होती; वह ऊर्जा और बिहेवियर अगले चक्र के हाई में रूपांतरित होती है।
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
