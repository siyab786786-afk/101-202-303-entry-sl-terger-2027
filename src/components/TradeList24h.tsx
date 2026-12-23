import React, { useState } from "react";
import { MicroTradeSetup } from "../data/tradeExecutionData";
import { 
  FileSpreadsheet, 
  Download, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ArrowUpDown,
  Calendar
} from "lucide-react";

interface TradeList24hProps {
  setups: MicroTradeSetup[];
  cycleId: string;
}

export const TradeList24h: React.FC<TradeList24hProps> = ({ setups, cycleId }) => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [tzFilter, setTzFilter] = useState<string>("ALL");

  const filteredSetups = setups.filter((s) => {
    const matchesSearch = 
      s.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.coin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.calculationNumber.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "ALL" || s.status === statusFilter;
    const matchesTz = tzFilter === "ALL" || s.timeZone === tzFilter;

    return matchesSearch && matchesStatus && matchesTz;
  });

  const exportCsv = () => {
    const headers = [
      "Coin",
      "Micro Price",
      "Calculation Number",
      "Limit Entry",
      "SL",
      "Target",
      "RR",
      "Selected Time",
      "Time Zone",
      "Start Time",
      "Completion Time",
      "Status",
      "Price Movement %",
      "Result"
    ];

    const rows = filteredSetups.map((s) => [
      s.symbol,
      s.microPrice,
      s.calculationNumber,
      s.limitEntry,
      s.sl,
      s.target,
      s.rr,
      s.selectedTime,
      s.timeZone,
      s.startTime,
      s.completionTime || "N/A",
      s.status,
      `${s.priceMovementPct}%`,
      s.result
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `SRBMPR_24H_TRADE_LIST_${cycleId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      
      {/* Top Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold border border-blue-500/30">
              SECTION 9 MANDATORY AUDIT
            </span>
            <span className="text-xs font-mono text-slate-400">Complete 24-Hour Cycle Ledger</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-mono text-slate-100 mt-1">
            24-Hour Auditable Trade List ({cycleId})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Every qualifying micro-price trade produced during this 24-hour cycle. Zero assumptions, zero missing records.
          </p>
        </div>

        <button
          onClick={exportCsv}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold rounded-xl transition shadow cursor-pointer shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export 24-Hour Trade List (.CSV)</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
        <div className="flex items-center gap-2 flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search coin, symbol, or calc number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 text-[11px]">STATUS:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="ACTIVE">ACTIVE</option>
              <option value="COMPLETED">COMPLETED</option>
              <option value="WAITING">WAITING</option>
              <option value="EXPIRED">EXPIRED</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 text-[11px]">TIME ZONE:</span>
            <select
              value={tzFilter}
              onChange={(e) => setTzFilter(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none"
            >
              <option value="ALL">All Zones</option>
              <option value="UTC">UTC</option>
              <option value="EST">EST</option>
              <option value="SGT">SGT</option>
              <option value="GST">GST</option>
              <option value="CET">CET</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mandatory 14-Field Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-[11px]">
              <tr>
                <th className="p-3">COIN</th>
                <th className="p-3">MICRO PRICE</th>
                <th className="p-3">CALCULATION NUMBER</th>
                <th className="p-3">LIMIT ENTRY</th>
                <th className="p-3">SL</th>
                <th className="p-3">TARGET</th>
                <th className="p-3">RR</th>
                <th className="p-3">SELECTED TIME</th>
                <th className="p-3">TIME ZONE</th>
                <th className="p-3">START TIME</th>
                <th className="p-3">COMPLETION</th>
                <th className="p-3">STATUS</th>
                <th className="p-3">MOMENTUM %</th>
                <th className="p-3">RESULT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {filteredSetups.map((s) => (
                <tr key={s.id} className="hover:bg-slate-800/40 transition">
                  {/* 1. Coin */}
                  <td className="p-3 font-bold text-slate-100 whitespace-nowrap">
                    {s.symbol}
                  </td>
                  {/* 2. Micro Price */}
                  <td className="p-3 font-semibold text-amber-300 whitespace-nowrap">
                    ${s.microPrice.toLocaleString()} <span className="text-[10px] text-slate-500">({s.microPriceOrigin})</span>
                  </td>
                  {/* 3. Calculation Number */}
                  <td className="p-3 text-cyan-300 whitespace-nowrap font-medium">
                    {s.calculationNumber}
                  </td>
                  {/* 4. Limit Entry */}
                  <td className="p-3 font-bold text-amber-400 whitespace-nowrap">
                    ${s.limitEntry.toLocaleString()}
                  </td>
                  {/* 5. SL */}
                  <td className="p-3 text-rose-300 font-semibold whitespace-nowrap">
                    ${s.sl.toLocaleString()}
                  </td>
                  {/* 6. Target */}
                  <td className="p-3 text-emerald-300 font-semibold whitespace-nowrap">
                    ${s.target.toLocaleString()}
                  </td>
                  {/* 7. RR */}
                  <td className="p-3 font-bold text-slate-300 whitespace-nowrap">
                    {s.rr}
                  </td>
                  {/* 8. Selected Time */}
                  <td className="p-3 font-bold text-purple-300 whitespace-nowrap">
                    {s.selectedTime}
                  </td>
                  {/* 9. Time Zone */}
                  <td className="p-3 whitespace-nowrap">
                    <span className="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[10px] font-bold">
                      {s.timeZone}
                    </span>
                  </td>
                  {/* 10. Start Time */}
                  <td className="p-3 text-slate-400 whitespace-nowrap">
                    {s.startTime}
                  </td>
                  {/* 11. Completion Time */}
                  <td className="p-3 text-slate-400 whitespace-nowrap">
                    {s.completionTime || "--:--:--"}
                  </td>
                  {/* 12. Status */}
                  <td className="p-3 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      s.status === "ACTIVE" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" :
                      s.status === "WAITING" ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" :
                      s.status === "COMPLETED" ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" :
                      "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                    }`}>
                      {s.status}
                    </span>
                  </td>
                  {/* 13. Price Movement % */}
                  <td className={`p-3 font-bold whitespace-nowrap ${
                    s.priceMovementPct > 0 ? "text-emerald-400" : s.priceMovementPct < 0 ? "text-rose-400" : "text-slate-400"
                  }`}>
                    {s.priceMovementPct > 0 ? `+${s.priceMovementPct}%` : `${s.priceMovementPct}%`}
                  </td>
                  {/* 14. Result */}
                  <td className="p-3 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      s.result === "WIN" ? "bg-emerald-500 text-slate-950" :
                      s.result === "LOSS" ? "bg-rose-500 text-white" :
                      s.result === "EXPIRED" ? "bg-slate-700 text-slate-300" :
                      "bg-slate-800 text-slate-400"
                    }`}>
                      {s.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
          <div>
            Showing {filteredSetups.length} of {setups.length} qualifying 24h trades
          </div>
          <div>
            Cycle Denominator Reconciled (Win + Loss + Expired + Waiting)
          </div>
        </div>
      </div>

    </div>
  );
};
