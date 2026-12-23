import React, { useState } from "react";
import { 
  TimeZoneResultRecord, 
  INITIAL_TIMEZONE_RESULTS 
} from "../data/tradeExecutionData";
import { 
  Globe2, 
  Clock, 
  Layers, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RefreshCw, 
  Calendar,
  Filter,
  BarChart2
} from "lucide-react";

export const TimeZoneResultModule: React.FC = () => {
  const [records, setRecords] = useState<TimeZoneResultRecord[]>(INITIAL_TIMEZONE_RESULTS);
  const [selectedTzFilter, setSelectedTzFilter] = useState<string>("ALL");

  const filteredRecords = records.filter(
    (r) => selectedTzFilter === "ALL" || r.timeZone === selectedTzFilter
  );

  // Time zone analytics breakdown
  const tzCounts = records.reduce((acc, curr) => {
    acc[curr.timeZone] = (acc[curr.timeZone] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const winCount = records.filter((r) => r.result === "WIN").length;
  const winRate = ((winCount / records.length) * 100).toFixed(1);

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      
      {/* Brand Identity Header: TIME-ZONE RESULT */}
      <div className="bg-slate-900 border-2 border-purple-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-4">
            {/* Dedicated Identity Badge */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-800 flex items-center justify-center text-white shadow-lg border border-purple-400/40 shrink-0">
              <Globe2 className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 uppercase">
                  SECTION 8 DEDICATED MODULE
                </span>
                <span className="text-xs font-mono text-slate-400">24h Cycle Auto-Sync</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black font-cinzel text-slate-100 tracking-tight mt-1">
                TIME-ZONE RESULT
              </h1>
              <p className="text-xs font-mono text-purple-300/80 mt-0.5">
                Auditable Time-Zone Relationship Architecture: Price → Micro Level → Sequence → Time → Time Zone → Result
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-800 text-xs font-mono">
            <div>
              <span className="text-slate-500 text-[10px] block">TZ WIN RATE</span>
              <span className="font-bold text-emerald-400">{winRate}% ({winCount}/{records.length})</span>
            </div>
            <div className="w-px h-6 bg-slate-800" />
            <div>
              <span className="text-slate-500 text-[10px] block">ACTIVE CYCLE</span>
              <span className="font-bold text-slate-200">CYC_24H_104</span>
            </div>
          </div>
        </div>

        {/* The Mandatory Chain Definition */}
        <div className="mt-4 p-3 bg-slate-950/80 rounded-xl border border-purple-500/20 text-xs font-mono flex flex-wrap items-center gap-2 text-purple-200">
          <span className="text-slate-400 font-bold">RELATIONAL FORMULA:</span>
          <span className="font-bold text-amber-300">PRICE</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="font-bold text-amber-300">MICRO LEVEL</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="font-bold text-slate-300">SEQUENCE</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="font-bold text-purple-300">TIME</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="font-bold text-purple-400">TIME ZONE</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="font-bold text-emerald-400">RESULT</span>
        </div>
      </div>

      {/* Time-Zone Distribution Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {["ALL", "UTC", "EST", "SGT", "GST", "CET"].map((tz) => (
          <button
            key={tz}
            onClick={() => setSelectedTzFilter(tz)}
            className={`p-3.5 rounded-xl border text-left font-mono transition cursor-pointer ${
              selectedTzFilter === tz
                ? "bg-purple-600/20 border-purple-500 text-purple-200 shadow-lg"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold">{tz === "ALL" ? "All Time Zones" : tz}</span>
              <Clock className="w-3.5 h-3.5 opacity-60" />
            </div>
            <div className="text-lg font-bold text-slate-100 mt-1">
              {tz === "ALL" ? records.length : (tzCounts[tz] || 0)} <span className="text-[10px] text-slate-500">trades</span>
            </div>
          </button>
        ))}
      </div>

      {/* Auditable Time-Zone Result Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-bold font-mono text-slate-200 uppercase">
              Completed 24-Hour Cycle Time-Zone Output Ledger
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {filteredRecords.length} completed execution traces
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800 text-[11px]">
              <tr>
                <th className="p-3.5">COIN</th>
                <th className="p-3.5">PRICE</th>
                <th className="p-3.5">MICRO LEVEL</th>
                <th className="p-3.5">CALCULATION NUMBER</th>
                <th className="p-3.5">SEQUENCE</th>
                <th className="p-3.5">SELECTED TIME</th>
                <th className="p-3.5">TIME ZONE</th>
                <th className="p-3.5">DURATION</th>
                <th className="p-3.5">RR</th>
                <th className="p-3.5">RESULT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {filteredRecords.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-800/40 transition">
                  <td className="p-3.5 font-bold text-slate-100">{rec.coin}</td>
                  <td className="p-3.5 font-bold text-amber-300">${rec.price.toLocaleString()}</td>
                  <td className="p-3.5 font-semibold text-amber-400">{rec.microLevel}</td>
                  <td className="p-3.5 text-cyan-300">{rec.calculationNumber}</td>
                  <td className="p-3.5 text-slate-300">#{rec.sequence}</td>
                  <td className="p-3.5 font-bold text-purple-300">{rec.selectedTime}</td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-purple-300 font-bold">
                      {rec.timeZone}
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-400">{rec.durationMinutes}m</td>
                  <td className="p-3.5 font-bold text-slate-300">{rec.rrRealized}</td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      rec.result === "WIN" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" :
                      rec.result === "LOSS" ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" :
                      "bg-slate-800 text-slate-400"
                    }`}>
                      {rec.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 24-Hour Cycle Independence Rule Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-xs font-mono text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <strong>INVARIANT LAW:</strong> No fixed daily time. Time is dynamically determined from actual qualifying data each 24h cycle.
          </div>
          <div className="text-purple-400">
            Cycle State: CLOSED & RECORDED → NEW CYCLE PENDING
          </div>
        </div>
      </div>

    </div>
  );
};
