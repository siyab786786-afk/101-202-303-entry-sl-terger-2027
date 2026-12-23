import React, { useState } from "react";
import { 
  PROTOCOL_METADATA, 
  PROTOCOL_SECTIONS 
} from "../data/protocolData";
import { 
  FileText, 
  ShieldAlert, 
  Lock, 
  Printer, 
  Download, 
  ChevronRight, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  Layers,
  Database,
  Search,
  ExternalLink
} from "lucide-react";
import { downloadInstitutionalPdf } from "../utils/pdfGenerator";

interface DocumentViewerProps {
  onOpenLedgers: () => void;
  onOpenGate: () => void;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({ onOpenLedgers, onOpenGate }) => {
  const [activeSection, setActiveSection] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSections = PROTOCOL_SECTIONS.filter((s) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.title.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q) ||
      s.subsections?.some(sub => 
        sub.subtitle?.toLowerCase().includes(q) ||
        sub.content?.some(c => c.toLowerCase().includes(q)) ||
        sub.rules?.some(r => r.toLowerCase().includes(q))
      )
    );
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Top Document Controls Bar (Hidden during print) */}
      <div className="no-print bg-slate-900/90 backdrop-blur border border-slate-800 rounded-xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-4 sticky top-4 z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
                OFFICIAL SPECIFICATION
              </span>
              <span className="text-xs font-mono text-slate-400">v{PROTOCOL_METADATA.version}</span>
            </div>
            <h2 className="text-sm font-semibold text-slate-200">
              Institutional Document Engine (16 Sections)
            </h2>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search protocol rules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-950/80 border border-slate-700/80 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500/50 w-44 md:w-56"
            />
          </div>

          <button
            onClick={downloadInstitutionalPdf}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs transition shadow-sm cursor-pointer"
            title="Download PDF directly generated to A4 specifications"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Institutional PDF</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs transition cursor-pointer"
            title="Native print or Save to PDF with exact print layout"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Export</span>
          </button>
        </div>
      </div>

      {/* Main Printable Institutional Sheet Container */}
      <div className="institutional-sheet bg-white text-slate-900 border border-slate-300 rounded-xl shadow-2xl p-6 sm:p-12 md:p-16 space-y-10 font-sans print:border-none print:shadow-none print:p-0">
        
        {/* Document Header & Watermark Header */}
        <div className="border-b-2 border-slate-900 pb-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-200 pb-2 gap-2">
            <div>DOC ID: <span className="font-semibold text-slate-800">{PROTOCOL_METADATA.documentId}</span></div>
            <div>SECURITY CLASSIFICATION: <span className="font-semibold text-rose-700">FROZEN QUANTITATIVE PROTOCOL</span></div>
            <div>DATE: <span className="font-semibold text-slate-800">{PROTOCOL_METADATA.date}</span></div>
          </div>

          <div className="pt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-100 border border-amber-300 text-amber-900 font-mono text-xs font-bold mb-3">
              <Lock className="w-3.5 h-3.5" />
              STATUS: {PROTOCOL_METADATA.status}
            </div>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-950 font-cinzel">
              {PROTOCOL_METADATA.title}
            </h1>
            
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed font-serif-doc italic">
              {PROTOCOL_METADATA.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs bg-slate-50 p-4 rounded-lg border border-slate-200 font-mono">
            <div>
              <div className="text-slate-400">VERSION</div>
              <div className="font-bold text-slate-900">{PROTOCOL_METADATA.version}</div>
            </div>
            <div>
              <div className="text-slate-400">TIMEFRAME</div>
              <div className="font-bold text-slate-900">1-SECOND (RAW OHLC)</div>
            </div>
            <div>
              <div className="text-slate-400">AUDIENCE</div>
              <div className="font-bold text-slate-900">Trading / Backtest Engine</div>
            </div>
            <div>
              <div className="text-slate-400">SHA-256 HASH</div>
              <div className="font-bold text-slate-900 truncate" title={PROTOCOL_METADATA.hash}>
                {PROTOCOL_METADATA.hash.slice(0, 12)}...
              </div>
            </div>
          </div>
        </div>

        {/* Core Principles Callout Box */}
        <div className="bg-rose-50 border-2 border-rose-300 rounded-lg p-5 sm:p-6 space-y-3 page-break-inside-avoid">
          <div className="flex items-center gap-2 text-rose-900 font-bold font-mono text-sm tracking-wide uppercase">
            <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
            <span>Core Protocol Invariants (Uncompromising Laws)</span>
          </div>
          <p className="text-xs text-rose-800 font-medium">
            The execution engine must process 1-second raw OHLC data under strict physical causality:
          </p>
          <ul className="space-y-1.5 text-xs text-slate-800 font-mono">
            {PROTOCOL_METADATA.corePrinciple.map((cp, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-rose-600 font-bold">[{idx + 1}]</span>
                <span className="font-semibold">{cp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links Navigation (Interactive web view only) */}
        <div className="no-print bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-700">
            <span>QUICK SECTION INDEX:</span>
            <div className="flex gap-2">
              <button 
                onClick={onOpenGate}
                className="text-amber-700 hover:text-amber-900 underline flex items-center gap-1 cursor-pointer"
              >
                Inspect Pre-Flight Gate (Sec 15) <ArrowRight className="w-3 h-3" />
              </button>
              <span className="text-slate-300">|</span>
              <button 
                onClick={onOpenLedgers}
                className="text-blue-700 hover:text-blue-900 underline flex items-center gap-1 cursor-pointer"
              >
                Inspect 17 Output Ledgers (Sec 14) <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PROTOCOL_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#sec-${sec.id}`}
                className="px-2 py-0.5 text-[11px] rounded bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-900 font-mono transition"
              >
                §{sec.id} {sec.title.split(" ")[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Sections Listing */}
        <div className="space-y-10">
          {filteredSections.map((sec) => (
            <section
              key={sec.id}
              id={`sec-${sec.id}`}
              className="space-y-4 pt-4 border-t border-slate-200 page-break-inside-avoid"
            >
              {/* Section Header Bar */}
              <div className="flex items-center justify-between gap-4 bg-slate-100/80 p-3 rounded-lg border border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 bg-slate-900 text-white rounded font-mono font-bold text-xs shrink-0">
                    SECTION {sec.id}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-950 tracking-tight font-cinzel">
                    {sec.title}
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-500 hidden sm:inline">
                  §{sec.id}.0
                </span>
              </div>

              {/* Summary */}
              <p className="text-xs font-medium text-slate-600 italic pl-1">
                {sec.summary}
              </p>

              {/* Subsections Content */}
              <div className="space-y-4 pl-1 sm:pl-3">
                {sec.subsections?.map((sub, sIdx) => (
                  <div key={sIdx} className="space-y-2.5">
                    {sub.subtitle && (
                      <h4 className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                        <ChevronRight className="w-3.5 h-3.5 text-amber-600" />
                        {sub.subtitle}
                      </h4>
                    )}

                    {sub.content && (
                      <div className="space-y-1 text-xs text-slate-700 leading-relaxed">
                        {sub.content.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    )}

                    {/* Equations Box */}
                    {sub.equations && sub.equations.length > 0 && (
                      <div className="bg-slate-900 text-emerald-300 p-3.5 rounded-lg border border-slate-800 font-mono text-xs space-y-1 my-2 overflow-x-auto shadow-inner">
                        <div className="text-[10px] text-slate-400 uppercase tracking-widest font-sans mb-1">
                          FORMAL PROTOCOL EQUATION
                        </div>
                        {sub.equations.map((eq, eqIdx) => (
                          <div key={eqIdx} className="font-bold">
                            {eq}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Rules Bullet List */}
                    {sub.rules && sub.rules.length > 0 && (
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1.5 my-2">
                        {sub.rules.map((rule, rIdx) => (
                          <div key={rIdx} className="flex items-start gap-2 text-xs text-slate-800 font-mono">
                            <span className="text-slate-400 font-bold shrink-0">•</span>
                            <span>{rule}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Forbidden Practices Box */}
                    {sub.forbidden && sub.forbidden.length > 0 && (
                      <div className="bg-rose-50/70 border border-rose-200 rounded-lg p-3 space-y-1.5 my-2">
                        <div className="text-[11px] font-mono font-bold text-rose-800 uppercase flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                          Categorically Forbidden Legacy Mechanisms
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1">
                          {sub.forbidden.map((f, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-1.5 text-xs text-rose-950 font-mono">
                              <span className="text-rose-500 font-bold">✕</span>
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Options List */}
                    {sub.options && sub.options.length > 0 && (
                      <div className="bg-amber-50/60 border border-amber-200 rounded-lg p-3 space-y-1 my-2 text-xs font-mono text-amber-950">
                        <div className="text-[11px] font-bold text-amber-900 uppercase">
                          Pending Quantitative Options (Owner must freeze one):
                        </div>
                        {sub.options.map((opt, oIdx) => (
                          <div key={oIdx} className="pl-2">
                            {opt}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Notes */}
                    {sub.notes && (
                      <div className="text-xs bg-amber-100/70 border-l-4 border-amber-500 p-2 text-amber-900 font-medium">
                        <strong>CRITICAL AUDIT NOTE:</strong> {sub.notes}
                      </div>
                    )}
                  </div>
                ))}

                {/* Section Specific Shortcuts & Jump points */}
                {sec.id === 14 && (
                  <div className="no-print pt-2">
                    <button
                      onClick={onOpenLedgers}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded text-xs font-mono font-semibold transition cursor-pointer"
                    >
                      <Database className="w-3.5 h-3.5" />
                      Launch Interactive 17 Ledgers Schema Explorer
                    </button>
                  </div>
                )}

                {sec.id === 15 && (
                  <div className="no-print pt-2">
                    <button
                      onClick={onOpenGate}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded text-xs font-mono font-semibold transition cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Launch Pre-Flight Gate Certification Auditor
                    </button>
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* Section 16 Final Law Grand Callout */}
        <div className="bg-slate-950 text-white rounded-xl p-6 sm:p-8 space-y-4 border border-slate-800 page-break-inside-avoid">
          <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-sm tracking-widest uppercase">
            <span>SECTION 16 — THE FINAL LAW</span>
          </div>
          <div className="space-y-1 font-mono text-xs sm:text-sm text-slate-300">
            <p>No raw data, no validation.</p>
            <p>No frozen numerical rule, no replay.</p>
            <p>No confirmed stop, no stop-loss.</p>
            <p>No pre-defined target, no target.</p>
            <p>No fees/slippage, no PnL.</p>
            <p>No replay, no validation.</p>
            <p>No execution evidence, no execution claim.</p>
          </div>
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
            <span className="text-amber-300 font-bold text-sm sm:text-base">WHO VALIDATES THE VALIDATOR?</span>
            <span className="text-slate-500 font-semibold">17 DETERMINISTIC LEDGERS</span>
          </div>
        </div>

        {/* Institutional Formal Sign-Off Footer Table */}
        <div className="border border-slate-300 rounded-lg p-5 space-y-4 text-xs font-mono text-slate-700 bg-slate-50 page-break-inside-avoid">
          <div className="font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2">
            Institutional Audit & Pre-Flight Certification Block
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <div className="text-slate-400 text-[10px]">EXECUTION PLATFORM</div>
              <div className="font-semibold text-slate-900">SRBMPR Engine Core v1.0</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">CURRENT RESULT</div>
              <div className="font-bold text-rose-700">BLOCKED — RULES_NOT_FROZEN</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">CRYPTOGRAPHIC VERIFICATION</div>
              <div className="font-semibold text-slate-900">SHA-256 HASH VERIFIED</div>
            </div>
          </div>
          <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-200">
            This document represents a legally binding quantitative engineering specification. No algorithmic backtest or capital execution may proceed while numerical mechanisms remain unfrozen.
          </div>
        </div>

      </div>
    </div>
  );
};
