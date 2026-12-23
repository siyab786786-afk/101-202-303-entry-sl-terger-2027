import React, { useState } from "react";
import { MicroTradeSetup } from "../data/tradeExecutionData";
import { 
  Layers, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Globe2, 
  Target,
  ExternalLink
} from "lucide-react";

interface Coin100MonitorProps {
  setups: MicroTradeSetup[];
  onSelectCoin: (setup: MicroTradeSetup) => void;
}

export const Coin100Monitor: React.FC<Coin100MonitorProps> = ({ setups, onSelectCoin }) => {
  const [query, setQuery] = useState("");
  const [filterDirection, setFilterDirection] = useState<string>("ALL");
  const [filterRR, setFilterRR] = useState<string>("ALL");

  const filtered = setups.filter((s) => {
    const matchesQuery = 
      s.symbol.toLowerCase().includes(query.toLowerCase()) ||
      s.coin.toLowerCase().includes(query.toLowerCase()) ||
      s.calculationNumber.toLowerCase().includes(query.toLowerCase());

    const matchesDir = filterDirection === "ALL" || s.direction === filterDirection;
    const matchesRR = filterRR === "ALL" || s.rr === filterRR;

    return matchesQuery && matchesDir && matchesRR;
  });

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      
      {/* 100-Coin Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
              SECTION 12 EXECUTION MATRIX
            </span>
            <span className="text-xs font-mono text-slate-400">100 Monitored Cryptocurrency Pairs</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-mono text-slate-100 mt-1">
            100-Coin Micro Price & Time-Zone Matrix
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Continuously identifying qualifying setups across 100 coins. Click any coin setup to load its exact limit entry directly into the live manual execution screen.
          </p>
        </div>

        <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-xs font-mono">
          <div className="text-slate-500 text-[10px]">MONITORED UNIVERSE</div>
          <div className="text-emerald-400 font-bold text-sm">100 / 100 ACTIVE FEEDS</div>
        </div>
      </div>

      {/* Chain Formula Callout */}
      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono flex items-center justify-between text-slate-400 overflow-x-auto">
        <span className="shrink-0 font-bold text-slate-300">QUALIFYING PATTERN:</span>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-amber-400 font-bold">COIN</span> →
          <span className="text-amber-300 font-bold">MICRO PRICE</span> →
          <span className="text-cyan-400 font-bold">CALCULATION NUMBER</span> →
          <span className="text-slate-200 font-bold">LIMIT ENTRY</span> →
          <span className="text-rose-400 font-bold">SL</span> →
          <span className="text-emerald-400 font-bold">TARGET</span> →
          <span className="text-slate-300 font-bold">RR</span> →
          <span className="text-purple-400 font-bold">TIME</span> →
          <span className="text-purple-300 font-bold">TIME ZONE</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
        <div className="flex items-center gap-2 flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search across 100 coins (e.g. BTC, SOL, SUI, DOGE)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 text-[11px]">DIRECTION:</span>
            <select
              value={filterDirection}
              onChange={(e) => setFilterDirection(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none"
            >
              <option value="ALL">All Directions</option>
              <option value="LONG">LONG</option>
              <option value="SHORT">SHORT</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 text-[11px]">RR:</span>
            <select
              value={filterRR}
              onChange={(e) => setFilterRR(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none"
            >
              <option value="ALL">All RR (1:1, 1:2, 1:3)</option>
              <option value="1:1">1:1</option>
              <option value="1:2">1:2</option>
              <option value="1:3">1:3</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of 100 Coins */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((s) => (
          <div
            key={s.id}
            onClick={() => onSelectCoin(s)}
            className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-4 shadow-lg hover:shadow-amber-500/10 transition-all duration-200 font-mono text-xs space-y-3 cursor-pointer group"
          >
            {/* Header: Symbol & Direction */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div>
                <span className="font-bold text-base text-slate-100 group-hover:text-amber-300 transition-colors">
                  {s.symbol}
                </span>
                <span className="text-[10px] text-slate-500 block">{s.coin}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-bold text-[10px]">
                  {s.rr}
                </span>
                <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                  s.direction === "SHORT" ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/20 text-emerald-300"
                }`}>
                  {s.direction}
                </span>
              </div>
            </div>

            {/* Core Values: Limit Entry & Micro Price */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[10px] uppercase">LIMIT ENTRY:</span>
                <span className="font-bold text-amber-300 text-sm">
                  ${s.limitEntry.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-500 text-[11px]">
                <span>Micro Level Origin:</span>
                <span className="text-slate-300 font-semibold">{s.microPriceOrigin}</span>
              </div>
              <div className="flex items-center justify-between text-slate-500 text-[11px]">
                <span>Calculation Number:</span>
                <span className="text-cyan-300">{s.calculationNumber}</span>
              </div>
            </div>

            {/* SL and Target */}
            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-950">
              <div className="bg-slate-950 p-2 rounded-lg border border-slate-800/80">
                <span className="text-[9px] text-rose-400 block uppercase">SL</span>
                <span className="font-bold text-slate-200">${s.sl.toLocaleString()}</span>
              </div>
              <div className="bg-slate-950 p-2 rounded-lg border border-slate-800/80">
                <span className="text-[9px] text-emerald-400 block uppercase">Target ({s.rr})</span>
                <span className="font-bold text-slate-200">${s.target.toLocaleString()}</span>
              </div>
            </div>

            {/* Time & Time Zone */}
            <div className="flex items-center justify-between text-[11px] text-purple-300 bg-purple-950/20 p-2 rounded-lg border border-purple-500/20">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-purple-400" />
                <span className="font-bold">{s.selectedTime}</span>
              </div>
              <span className="font-bold px-1.5 py-0.2 bg-purple-500/20 rounded text-[10px]">
                {s.timeZone} ({s.timeZoneOffset})
              </span>
            </div>

            {/* Bottom Status & CTA */}
            <div className="flex items-center justify-between pt-1 text-[10px] text-slate-500 border-t border-slate-800">
              <span className={`font-semibold ${
                s.status === "ACTIVE" ? "text-emerald-400" :
                s.status === "WAITING" ? "text-amber-400" : "text-slate-400"
              }`}>
                ● {s.status}
              </span>
              <span className="text-amber-400 group-hover:underline flex items-center gap-0.5">
                Load Setup <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
