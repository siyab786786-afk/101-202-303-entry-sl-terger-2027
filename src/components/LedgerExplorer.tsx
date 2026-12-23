import React, { useState } from "react";
import { MANDATORY_LEDGERS, LedgerMetadata } from "../data/protocolData";
import { 
  Database, 
  FileSpreadsheet, 
  Download, 
  Search, 
  CheckCircle2, 
  Sliders, 
  Layers, 
  BarChart3,
  ExternalLink
} from "lucide-react";

export const LedgerExplorer: React.FC = () => {
  const [selectedLedgerId, setSelectedLedgerId] = useState<string>("01");
  const [searchFilter, setSearchFilter] = useState<string>("");

  const filteredLedgers = MANDATORY_LEDGERS.filter(
    (l) =>
      l.fileName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      l.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      l.description.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const activeLedger = MANDATORY_LEDGERS.find((l) => l.id === selectedLedgerId) || MANDATORY_LEDGERS[0];

  const exportCsv = (ledger: LedgerMetadata) => {
    const headers = ledger.columns.join(",");
    const rowValues = ledger.columns.map((col) => {
      const val = ledger.sampleRow[col];
      return val !== undefined ? `"${val}"` : '""';
    }).join(",");
    const csvContent = `${headers}\n${rowValues}\n`;

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", ledger.fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportAllLedgersZipSimulation = () => {
    // Generate combined bundle download
    const bundleText = MANDATORY_LEDGERS.map((l) => {
      const h = l.columns.join(",");
      const r = l.columns.map(c => `"${l.sampleRow[c] ?? ""}"`).join(",");
      return `### ${l.fileName} ###\n${h}\n${r}\n`;
    }).join("\n==============================\n\n");

    const blob = new Blob([bundleText], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "SRBMPR_ALL_17_LEDGERS_SAMPLE_BUNDLE.txt");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Top Ledger Overview Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold border border-blue-500/30">
              SECTION 14 AUDIT RECONCILIATION
            </span>
            <span className="text-xs font-mono text-slate-400">17 Mandatory Artifacts</span>
          </div>
          <h2 className="text-xl font-bold font-mono text-slate-100 mt-1">
            Execution & Causal Ledgers Registry
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Every qualifying candle, cycle, order, fill, and friction tick is deterministically written across these 17 relational ledgers. No skipped events; no sample clipping.
          </p>
        </div>

        <button
          onClick={exportAllLedgersZipSimulation}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold rounded-lg transition shadow cursor-pointer shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export All 17 Ledgers Manifest</span>
        </button>
      </div>

      {/* Ledger Grid & Detail Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: 17 Ledgers Navigation */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter 17 ledgers..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
            />
          </div>

          <div className="space-y-1 max-h-[600px] overflow-y-auto scrollbar-thin pr-1">
            {filteredLedgers.map((ledger) => {
              const isSelected = ledger.id === selectedLedgerId;
              return (
                <button
                  key={ledger.id}
                  onClick={() => setSelectedLedgerId(ledger.id)}
                  className={`w-full text-left p-2.5 rounded-lg text-xs font-mono transition flex items-center justify-between gap-2 border cursor-pointer ${
                    isSelected
                      ? "bg-blue-600/20 border-blue-500/50 text-blue-200"
                      : "bg-slate-950/40 border-slate-800/80 text-slate-300 hover:bg-slate-800/60"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      isSelected ? "bg-blue-500 text-slate-950" : "bg-slate-800 text-slate-400"
                    }`}>
                      {ledger.id}
                    </span>
                    <span className="truncate font-semibold">{ledger.fileName}</span>
                  </div>
                  <FileSpreadsheet className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-blue-400" : "text-slate-600"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Ledger Inspector */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-blue-400">LEDGER #{activeLedger.id}</span>
                <span className="text-xs text-slate-400 font-mono">({activeLedger.columns.length} columns)</span>
              </div>
              <h3 className="text-base font-bold font-mono text-slate-100 mt-0.5">
                {activeLedger.fileName}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {activeLedger.description}
              </p>
            </div>

            <button
              onClick={() => exportCsv(activeLedger)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-mono transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CSV</span>
            </button>
          </div>

          {/* Universal Leading Columns Check */}
          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-2">
            <div className="text-[11px] font-mono font-bold text-amber-400 uppercase flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
              Mandatory Universal Leading Columns Status:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["event_id", "timestamp_utc", "symbol", "timezone", "parent_id", "child_id", "sequence_state", "validation_status"].map((col) => {
                const present = activeLedger.columns.includes(col);
                return (
                  <span
                    key={col}
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      present
                        ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                        : "bg-slate-800 text-slate-500 border-slate-700"
                    }`}
                  >
                    {col} {present ? "✓" : ""}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Columns Schema */}
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold text-slate-300 uppercase">
              Field Definitions & Schema Types
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {activeLedger.columns.map((c, idx) => (
                <div key={idx} className="bg-slate-950 p-2 rounded border border-slate-800 text-[11px] font-mono">
                  <span className="text-slate-500 mr-1">#{idx + 1}</span>
                  <span className="text-slate-200 font-semibold">{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sample Row JSON / Table */}
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold text-slate-300 uppercase">
              Live Mock Execution Record
            </div>
            <div className="bg-slate-950 rounded-lg border border-slate-800 p-3 overflow-x-auto text-xs font-mono">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500">
                    <th className="pb-2 pr-4">FIELD</th>
                    <th className="pb-2">VALUE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {Object.entries(activeLedger.sampleRow).map(([key, value]) => (
                    <tr key={key}>
                      <td className="py-1.5 pr-4 text-cyan-400 font-semibold">{key}</td>
                      <td className="py-1.5 text-slate-200">
                        {typeof value === "number" ? value.toLocaleString() : String(value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 12 Reconcilation Balance Note if Ledger 17 */}
          {activeLedger.id === "17" && (
            <div className="p-4 bg-emerald-950/30 border border-emerald-500/40 rounded-lg text-xs font-mono text-emerald-200 space-y-1">
              <div className="font-bold text-emerald-300 uppercase">
                SECTION 12 BALANCE RECONCILIATION FORMULA:
              </div>
              <div className="text-emerald-400 font-bold">
                TOTAL_QUALIFYING = WIN + LOSS + EXIT + SKIP + AMBIGUOUS + INVALID
              </div>
              <div className="text-slate-400 text-[11px] pt-1">
                84 + 46 + 4 + 8 + 0 + 0 = 142. Zero discrepancy permitted; audit ledger verified complete.
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
