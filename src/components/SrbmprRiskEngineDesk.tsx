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
  ShieldAlert
} from "lucide-react";

export const SrbmprRiskEngineDesk: React.FC = () => {
  const [dailyDrawdownLimitD, setDailyDrawdownLimitD] = useState<number>(2000.00); // Default $D limit e.g. $2,000
  const [totalTradesToday, setTotalTradesToday] = useState<number>(42);
  const [accumulatedRealizedLoss, setAccumulatedRealizedLoss] = useState<number>(450.00);
  const [compoundedGain, setCompoundedGain] = useState<number>(1250.00);

  // Mathematical calculations based on 25/75 Hard Split Rule
  const lockedSafetyReserve = dailyDrawdownLimitD / 4; // 25%
  const usableDailyRiskBudget = dailyDrawdownLimitD * 0.75; // 75%
  const currentActiveBalance = usableDailyRiskBudget + compoundedGain - accumulatedRealizedLoss;
  const remainingActiveRisk = Math.max(0, usableDailyRiskBudget - accumulatedRealizedLoss);
  
  const status = accumulatedRealizedLoss >= usableDailyRiskBudget 
    ? "RESERVE_LOCKED_SAFE (RISK HALTED)" 
    : accumulatedRealizedLoss > usableDailyRiskBudget * 0.8 
    ? "RISK_WARNING" 
    : "ACTIVE_COMPOUNDING";

  const handleSimulateTradeLoss = () => {
    setAccumulatedRealizedLoss((prev) => prev + 100);
    setTotalTradesToday((prev) => prev + 1);
  };

  const handleSimulateTradeWin = () => {
    setCompoundedGain((prev) => prev + 300);
    setTotalTradesToday((prev) => prev + 1);
  };

  const handleResetDay = () => {
    setAccumulatedRealizedLoss(0);
    setCompoundedGain(0);
    setTotalTradesToday(0);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-slate-950 text-slate-100 min-h-screen font-mono text-xs">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-rose-950 border border-rose-500/30 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-rose-500 text-slate-950 font-black px-2.5 py-0.5 rounded text-xs">
              SRBMPR DAILY DRAWDOWN RISK ENGINE
            </span>
            <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 font-bold px-2.5 py-0.5 rounded text-xs">
              25% LOCKED SAFETY / 75% ACTIVE BUDGET SPLIT
            </span>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-7 h-7 text-rose-400" />
            Unlimited Trades Risk Enforcer (25/75 Rule)
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            ಕನ್ನಡ ಸೂಚನೆ: ಖಾತೆಯ ಒಟ್ಟು ಗಾತ್ರದ ಬದಲಿಗೆ ಫರ್ಮ್‌ನ ಡೈಲಿ ಡ್ರಾಡೌನ್ ($D) ನಿಂದ ರಿಸ್ಕ್ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ. 25% ಸೇಫ್ಟಿ ರಿಸರ್ವ್ ಸಂಪೂರ್ಣ ಲಾಕ್ ಆಗಿರುತ್ತದೆ.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Status</div>
            <div className="text-xs font-black text-emerald-400">{status}</div>
          </div>
          <div className="h-8 w-[1px] bg-slate-800"></div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Total Trades</div>
            <div className="text-base font-black text-white">{totalTradesToday} (Unlimited)</div>
          </div>
        </div>
      </div>

      {/* CONTROLS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Firm Daily Drawdown Limit ($D)
          </label>
          <input
            type="number"
            value={dailyDrawdownLimitD}
            onChange={(e) => setDailyDrawdownLimitD(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-rose-500"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={handleSimulateTradeWin}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black py-2.5 px-3 rounded-xl text-xs transition cursor-pointer shadow"
          >
            + Simulate 1:10 Win
          </button>
        </div>

        <div className="flex items-end">
          <button
            onClick={handleSimulateTradeLoss}
            className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition cursor-pointer shadow"
          >
            - Simulate Loss ($100)
          </button>
        </div>

        <div className="flex items-end">
          <button
            onClick={handleResetDay}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-2.5 px-3 rounded-xl text-xs transition cursor-pointer"
          >
            Reset Day
          </button>
        </div>
      </div>

      {/* 9 REQUIRED SYSTEM HUD PARAMETERS DISPLAY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Firm Daily Drawdown D */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 shadow-xl">
          <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold">1. Firm Daily Drawdown ($D)</div>
          <div className="text-2xl font-black text-white">${dailyDrawdownLimitD.toFixed(2)}</div>
          <div className="text-[11px] text-slate-400">ಫರ್ಮ್‌ನ ದೈನಂದಿನ ಮಿತಿ (Baseline Limit)</div>
        </div>

        {/* 2. 25% Locked Safety Reserve */}
        <div className="bg-slate-900 border border-emerald-500/30 p-5 rounded-xl space-y-2 shadow-xl">
          <div className="text-emerald-400 text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            2. 25% Locked Safety Reserve
          </div>
          <div className="text-2xl font-black text-emerald-400">${lockedSafetyReserve.toFixed(2)}</div>
          <div className="text-[11px] text-slate-400">ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತ ಮತ್ತು ಲಾಕ್ ಮಾಡಲಾದ ಬಫರ್ (ಅಚೂತ)</div>
        </div>

        {/* 3. 75% Active Compounding Budget */}
        <div className="bg-slate-900 border border-blue-500/30 p-5 rounded-xl space-y-2 shadow-xl">
          <div className="text-blue-400 text-xs uppercase tracking-wider font-semibold">3. 75% Active Budget (Usable)</div>
          <div className="text-2xl font-black text-blue-400">${usableDailyRiskBudget.toFixed(2)}</div>
          <div className="text-[11px] text-slate-400">ವ್ಯಾಪಾರಕ್ಕಾಗಿ ಲಭ್ಯವಿರುವ ಆರಂಭಿಕ ಸಕ್ರಿಯ ಬಜೆಟ್</div>
        </div>

        {/* 4. Current Active Balance */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 shadow-xl">
          <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold">4. Current Active Balance</div>
          <div className="text-2xl font-black text-white">${currentActiveBalance.toFixed(2)}</div>
          <div className="text-[11px] text-slate-400">ಪ್ರಸ್ತುತ ಸಕ್ರಿಯ ಬಜೆಟ್ ಸ್ಥಿತಿ</div>
        </div>

        {/* 5. Compounded Amount */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 shadow-xl">
          <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold">5. Compounded Gain Amount</div>
          <div className="text-2xl font-black text-emerald-400">+${compoundedGain.toFixed(2)}</div>
          <div className="text-[11px] text-slate-400">ಕಾಂಪೌಂಡಿಂಗ್‌ನಿಂದ ಹೆಚ್ಚಾದ ಮೊತ್ತ</div>
        </div>

        {/* 6. Remaining Active Risk */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 shadow-xl">
          <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold">6. Remaining Active Risk (75% Cap)</div>
          <div className="text-2xl font-black text-amber-400">${remainingActiveRisk.toFixed(2)}</div>
          <div className="text-[11px] text-slate-400">75% ವ್ಯಾಪ್ತಿಯೊಳಗೆ ಉಳಿದಿರುವ ಅಪಾಯದ ಮಿತಿ</div>
        </div>

        {/* 7. Remaining Safety Reserve */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 shadow-xl">
          <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold">7. Remaining Safety Reserve (25%)</div>
          <div className="text-2xl font-black text-emerald-400">${lockedSafetyReserve.toFixed(2)}</div>
          <div className="text-[11px] text-slate-400">100% ಸುರಕ್ಷಿತ ರಿಸರ್ವ್ (ಯಾವುದೇ ನಷ್ಟವಿಲ್ಲ)</div>
        </div>

        {/* 8. Total Trades */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 shadow-xl">
          <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold">8. Total Trades Count</div>
          <div className="text-2xl font-black text-white">{totalTradesToday} Trades</div>
          <div className="text-[11px] text-slate-400">ಅನ್‌ಲಿಮಿಟೆಡ್ ಟ್ರೇಡ್ ಕೌಂಟ್ ಟ್ರ್ಯಾಕಿಂಗ್</div>
        </div>

        {/* 9. Current Day Status */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 shadow-xl">
          <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold">9. Current Day Status</div>
          <div className="text-lg font-black text-emerald-400">{status}</div>
          <div className="text-[11px] text-slate-400">ಸಿಸ್ಟಮ್ ಸ್ಥಿತಿ (System Enforced)</div>
        </div>
      </div>
    </div>
  );
};
