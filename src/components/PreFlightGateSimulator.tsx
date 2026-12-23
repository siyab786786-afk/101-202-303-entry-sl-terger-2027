import React, { useState } from "react";
import { INITIAL_PRE_FLIGHT_GATES, PreFlightGateItem } from "../data/protocolData";
import { 
  ShieldCheck, 
  ShieldX, 
  Lock, 
  Unlock, 
  FileCode, 
  CheckCircle, 
  Copy, 
  Download, 
  RotateCcw,
  Sparkles,
  Info
} from "lucide-react";

export const PreFlightGateSimulator: React.FC = () => {
  const [gates, setGates] = useState<PreFlightGateItem[]>(INITIAL_PRE_FLIGHT_GATES);
  const [copied, setCopied] = useState(false);

  // Numerical parameters configuration state
  const [params, setParams] = useState({
    highCompleteOption: "local_high_close_below_prior_low",
    nCandleCount: 3,
    shortLimitOffsetTicks: 1,
    micro1MinusThreshold: 0.382,
    micro2MinusThreshold: 0.500,
    micro3MinusThreshold: 0.618,
    cycleCompletionRule: "micro_d_parity_reached",
    zeroResetTrigger: "post_container_exit_sequence_complete"
  });

  const toggleGate = (id: number) => {
    setGates((prev) =>
      prev.map((g) => (g.id === id ? { ...g, isFrozen: !g.isFrozen } : g))
    );
  };

  const freezeAllRules = () => {
    setGates((prev) => prev.map((g) => ({ ...g, isFrozen: true })));
  };

  const resetToOfficialBlocked = () => {
    setGates(INITIAL_PRE_FLIGHT_GATES);
  };

  const frozenCount = gates.filter((g) => g.isFrozen).length;
  const isAllFrozen = frozenCount === gates.length;

  const currentStatus = isAllFrozen
    ? "APPROVED — READY_FOR_REPLAY"
    : "BLOCKED — NUMERICAL_MECHANISM_RULES_NOT_FROZEN";

  const generateYaml = () => {
    return `# ============================================================
# SRBMPR 1-SECOND ALGORITHM FROZEN RULES CERTIFICATION
# SPECIFICATION: v1.0 | DATE: 2026-10-05 | SHA-256 HASH VERIFIED
# ============================================================

protocol:
  version: "1.0"
  timeframe: "1s"
  timezone: "UTC"
  integrity_status: "${isAllFrozen ? "CERTIFIED_FROZEN" : "BLOCKED_PENDING_FREEZE"}"

ingestion:
  enforce_strict_causality: true
  allow_interpolation: false
  allow_compression: false
  allow_silent_fills: false
  allow_lookahead: false
  dataset_candle_target: 48440

high_complete_mechanism:
  rule_type: "${params.highCompleteOption}"
  n_candle_lookback: ${params.nCandleCount}
  pullback_tick_threshold: 4
  status: "${gates.find(g => g.id === 6)?.isFrozen ? "FROZEN" : "PENDING"}"

low_complete_mechanism:
  rule_type: "local_low_close_above_prior_high"
  n_candle_lookback: ${params.nCandleCount}
  status: "${gates.find(g => g.id === 6)?.isFrozen ? "FROZEN" : "PENDING"}"

entry_package:
  order_type: "LIMIT"
  direction_rules: "SHORT_ON_HIGH_COMPLETE_LONG_ON_LOW_COMPLETE"
  limit_offset_ticks: ${params.shortLimitOffsetTicks}
  max_entries_per_cycle: 1
  averaging_allowed: false
  reentry_allowed: false
  causality_guard: "t_formation <= t_confirmation <= t_entry"

micro_1_to_1_container:
  anatomy: "A_B_C_D"
  micro_1_minus: ${params.micro1MinusThreshold}
  micro_2_minus: ${params.micro2MinusThreshold}
  micro_3_minus: ${params.micro3MinusThreshold}
  activation_threshold: 1.000
  status: "${gates.find(g => g.id === 7)?.isFrozen ? "FROZEN" : "PENDING"}"

stop_loss:
  source: "SRBMPR_BEHAVIORAL_CONTAINER_ONLY"
  offset_ticks: 2
  strictly_disallow_indicators: true
  never_move_backwards: true

target_rules:
  source: "SRBMPR_PRICE_PARITY_1_TO_1"
  formula: "entry_price +- risk_distance"
  fixed_planned_rr: 1.000
  target_set_time: "AT_OR_BEFORE_ENTRY_CAUSAL_FORWARD"

cycle_completion:
  completion_condition: "${params.cycleCompletionRule}"
  zero_reset_trigger: "${params.zeroResetTrigger}"
  status: "${gates.find(g => g.id === 9)?.isFrozen && gates.find(g => g.id === 10)?.isFrozen ? "FROZEN" : "PENDING"}"
`;
  };

  const copyYaml = () => {
    navigator.clipboard.writeText(generateYaml());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadYaml = () => {
    const element = document.createElement("a");
    const file = new Blob([generateYaml()], { type: "text/yaml" });
    element.href = URL.createObjectURL(file);
    element.download = "frozen_rules.yaml";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Pre-Flight Banner */}
      <div className={`p-6 rounded-xl border transition-all duration-300 shadow-xl ${
        isAllFrozen
          ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-100"
          : "bg-rose-950/40 border-rose-500/40 text-rose-100"
      }`}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
              isAllFrozen ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40" : "bg-rose-500/20 text-rose-400 border border-rose-500/40"
            }`}>
              {isAllFrozen ? <ShieldCheck className="w-6 h-6" /> : <ShieldX className="w-6 h-6" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-black/40 border border-current">
                  Section 15 Pre-Flight Gatekeeper
                </span>
                <span className="text-xs font-mono opacity-80">
                  {frozenCount} / {gates.length} Gates Frozen
                </span>
              </div>
              <h2 className="text-lg md:text-xl font-bold font-mono tracking-tight mt-1">
                {currentStatus}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isAllFrozen ? (
              <button
                onClick={freezeAllRules}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition shadow cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Simulate Freezing All Rules
              </button>
            ) : (
              <button
                onClick={resetToOfficialBlocked}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-mono text-xs transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset to Official (Blocked)
              </button>
            )}
          </div>
        </div>

        <p className="mt-4 text-xs font-mono text-slate-300 opacity-90 border-t border-white/10 pt-3">
          {isAllFrozen
            ? "✓ ALL 10 PRE-FLIGHT GATE CONDITIONS CERTIFIED. Backtest engine may sequentially ingest 48,440 candles without look-ahead."
            : "✕ REPLAY INGESTION STRICTLY BLOCKED. The algorithm will not execute until all numerical mechanism parameters are certified in frozen_rules.yaml."}
        </p>
      </div>

      {/* Numerical Parameters Workbench */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-slate-100 font-mono uppercase">
              Quantitative Numerical Parameters Calibration (To Be Frozen)
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">Owner Decision Panel</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
            <label className="text-slate-300 font-bold block">
              1. HIGH COMPLETE Definition (Section 4):
            </label>
            <select
              value={params.highCompleteOption}
              onChange={(e) => setParams({ ...params, highCompleteOption: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="local_high_close_below_prior_low">
                Option A: Local high followed by close below prior candle low
              </option>
              <option value="n_candle_consecutive_confirmation">
                Option B: N-candle confirmation (strict lower highs/closes)
              </option>
              <option value="fixed_tick_pullback_from_apex">
                Option C: Fixed tick pullback from structural apex
              </option>
              <option value="srbmpr_proprietary_micro_reversal">
                Option D: Proprietary SRBMPR behavioral reversal sequence
              </option>
            </select>
            <div className="text-[11px] text-slate-500">
              Determines the exact causal timestamp of confirmation without look-ahead.
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
            <label className="text-slate-300 font-bold block">
              2. Entry Limit & Stop Offset (Section 7 & 8):
            </label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] text-slate-400">Limit Offset (ticks)</span>
                <input
                  type="number"
                  value={params.shortLimitOffsetTicks}
                  onChange={(e) => setParams({ ...params, shortLimitOffsetTicks: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-slate-200 focus:outline-none"
                />
              </div>
              <div>
                <span className="text-[10px] text-slate-400">N-Candle Lookback</span>
                <input
                  type="number"
                  value={params.nCandleCount}
                  onChange={(e) => setParams({ ...params, nCandleCount: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-slate-200 focus:outline-none"
                />
              </div>
            </div>
            <div className="text-[11px] text-slate-500">
              Stop loss placed above completed High. Entry strictly Limit order.
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
            <label className="text-slate-300 font-bold block">
              3. Micro 1:1 Nested Thresholds (Section 6 & 8):
            </label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[10px] text-slate-400">Micro 1-</span>
                <input
                  type="number"
                  step="0.001"
                  value={params.micro1MinusThreshold}
                  onChange={(e) => setParams({ ...params, micro1MinusThreshold: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-slate-200 focus:outline-none"
                />
              </div>
              <div>
                <span className="text-[10px] text-slate-400">Micro 2-</span>
                <input
                  type="number"
                  step="0.001"
                  value={params.micro2MinusThreshold}
                  onChange={(e) => setParams({ ...params, micro2MinusThreshold: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-slate-200 focus:outline-none"
                />
              </div>
              <div>
                <span className="text-[10px] text-slate-400">Micro 3-</span>
                <input
                  type="number"
                  step="0.001"
                  value={params.micro3MinusThreshold}
                  onChange={(e) => setParams({ ...params, micro3MinusThreshold: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-slate-200 focus:outline-none"
                />
              </div>
            </div>
            <div className="text-[11px] text-slate-500">
              Micro low cannot be used as stop before explicit confirmation.
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
            <label className="text-slate-300 font-bold block">
              4. ZERO Cycle Completion & Reset (Section 3):
            </label>
            <select
              value={params.cycleCompletionRule}
              onChange={(e) => setParams({ ...params, cycleCompletionRule: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="micro_d_parity_reached">
                Micro D structural parity reached (A-B-C-D complete)
              </option>
              <option value="full_target_hit_or_stop_executed">
                Target hit or Stop-Loss executed
              </option>
              <option value="explicit_zero_boundary_invalidation">
                Explicit behavioral invalidation breach
              </option>
            </select>
            <div className="text-[11px] text-slate-500">
              ZERO reset occurs only when frozen condition is met.
            </div>
          </div>
        </div>
      </div>

      {/* The 10 Gates Checklist Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
        <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-slate-200 font-mono">
              The 10 Gate Conditions Checklist
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            Click toggle to inspect gate state
          </span>
        </div>

        <div className="divide-y divide-slate-800/80">
          {gates.map((g) => (
            <div
              key={g.id}
              className={`p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition ${
                g.isFrozen ? "bg-slate-900/40" : "bg-rose-950/20"
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleGate(g.id)}
                  className={`mt-0.5 p-1 rounded transition cursor-pointer ${
                    g.isFrozen
                      ? "text-emerald-400 hover:text-emerald-300 bg-emerald-500/10"
                      : "text-rose-400 hover:text-rose-300 bg-rose-500/10"
                  }`}
                  title="Toggle frozen status"
                >
                  {g.isFrozen ? <CheckCircle className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-200">
                      GATE #{g.id}: {g.name}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                      {g.requiredFor}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {g.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                <code className="text-[11px] font-mono px-2 py-1 bg-slate-950 rounded border border-slate-800 text-cyan-300">
                  {g.codeSnippet}
                </code>
                <button
                  onClick={() => toggleGate(g.id)}
                  className={`px-3 py-1 rounded text-xs font-mono font-bold transition cursor-pointer ${
                    g.isFrozen
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                  }`}
                >
                  {g.isFrozen ? "FROZEN" : "PENDING"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Generated frozen_rules.yaml Preview & Export */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-slate-200 font-mono">
              Certified Configuration File: <span className="text-amber-400">frozen_rules.yaml</span>
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={copyYaml}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition cursor-pointer border border-slate-700"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copied ? "Copied!" : "Copy YAML"}</span>
            </button>
            <button
              onClick={downloadYaml}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs font-mono transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download frozen_rules.yaml</span>
            </button>
          </div>
        </div>

        <pre className="p-4 bg-slate-950 rounded-lg border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-64 scrollbar-thin">
          {generateYaml()}
        </pre>
      </div>
    </div>
  );
};
