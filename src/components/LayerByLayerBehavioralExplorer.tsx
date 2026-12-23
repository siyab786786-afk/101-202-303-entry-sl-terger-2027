import React, { useState } from "react";
import { 
  Layers, 
  GitCommit, 
  Download, 
  Search, 
  ShieldCheck, 
  Clock, 
  FileSpreadsheet, 
  CheckCircle2, 
  ArrowRight, 
  Filter, 
  Eye, 
  Sparkles, 
  Hash, 
  AlertCircle,
  Database,
  Cpu
} from "lucide-react";
import { 
  LayerByLayerBehavioralRecord, 
  exportLayerRecordsToCSV 
} from "../data/behavioralLayerData";

interface LayerByLayerBehavioralExplorerProps {
  layerRecords: LayerByLayerBehavioralRecord[];
}

export const LayerByLayerBehavioralExplorer: React.FC<LayerByLayerBehavioralExplorerProps> = ({ layerRecords }) => {
  const [selectedCycleId, setSelectedCycleId] = useState<string>("ALL");
  const [selectedLayerNumber, setSelectedLayerNumber] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"STEPPER_VIEW" | "TABLE_VIEW">("STEPPER_VIEW");

  // Unique cycles
  const uniqueCycles = Array.from(new Set(layerRecords.map((r) => r.cycleId)));

  const filteredRecords = layerRecords.filter((rec) => {
    const matchesCycle = selectedCycleId === "ALL" || rec.cycleId === selectedCycleId;
    const matchesLayer = selectedLayerNumber === null || rec.layerNumber === selectedLayerNumber;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || (
      rec.cycleId.toLowerCase().includes(q) ||
      rec.asset.toLowerCase().includes(q) ||
      rec.layerNameType.toLowerCase().includes(q) ||
      rec.sequenceTransition.toLowerCase().includes(q) ||
      rec.triggerActivationCondition.toLowerCase().includes(q) ||
      rec.exactValuesUsed.toLowerCase().includes(q)
    );
    return matchesCycle && matchesLayer && matchesSearch;
  });

  // Selected record for deep 30-field inspect
  const [inspectedRecord, setInspectedRecord] = useState<LayerByLayerBehavioralRecord | null>(
    layerRecords[0] || null
  );

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 font-mono text-xs">
      
      {/* Top Banner & Control Bar */}
      <div className="bg-slate-900 border-2 border-amber-500/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-[10px] border border-amber-500/30">
                SRBMPR BEHAVIORAL PROTOCOL
              </span>
              <span className="text-slate-400 text-[11px]">30 Canonical Fields per Layer</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-100 mt-1">
              Layer-by-Layer Mechanism Behavioral Ledger
            </h2>
            <p className="text-slate-300 text-xs mt-1 max-w-3xl leading-relaxed">
              Every completed cycle is recorded into 8 distinct internal layers without collapsing. Any quantitative engineer can take these 30-field records and reconstruct the exact behavioral mechanism:
              <span className="text-amber-300 block font-bold pt-1">
                Raw Data → Layer → Sub-Layer → Sequence → Activation → Behavior → Transition → Cycle → Result → Replay → Validation
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={() => exportLayerRecordsToCSV(layerRecords)}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition shadow flex items-center gap-2 cursor-pointer text-xs"
              title="Download 30-field CSV containing all layer records separately"
            >
              <Download className="w-4 h-4" />
              <span>Download 30-Field Layer CSV ({layerRecords.length} Rows)</span>
            </button>
          </div>
        </div>

        {/* Filters and View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-slate-400 text-[11px] flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-amber-400" />
              <span>Filter Cycle:</span>
            </span>
            <button
              onClick={() => setSelectedCycleId("ALL")}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition cursor-pointer border ${
                selectedCycleId === "ALL"
                  ? "bg-amber-500 text-slate-950 border-amber-400 shadow"
                  : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800"
              }`}
            >
              All Cycles ({uniqueCycles.length})
            </button>
            {uniqueCycles.map((cId) => (
              <button
                key={cId}
                onClick={() => setSelectedCycleId(cId)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition cursor-pointer border ${
                  selectedCycleId === cId
                    ? "bg-amber-500 text-slate-950 border-amber-400 shadow"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800"
                }`}
              >
                {cId}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search layer data or condition..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 w-52 sm:w-64"
              />
            </div>

            <div className="flex rounded-lg bg-slate-950 border border-slate-800 p-0.5">
              <button
                onClick={() => setActiveTab("STEPPER_VIEW")}
                className={`px-3 py-1 rounded text-[10px] font-bold transition cursor-pointer ${
                  activeTab === "STEPPER_VIEW" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Layer Pipeline
              </button>
              <button
                onClick={() => setActiveTab("TABLE_VIEW")}
                className={`px-3 py-1 rounded text-[10px] font-bold transition cursor-pointer ${
                  activeTab === "TABLE_VIEW" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                30-Field Table
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* LAYER PIPELINE STEPPER VIEW */}
      {activeTab === "STEPPER_VIEW" && (
        <div className="space-y-6">
          
          {/* 8-Layer Traceability Pipeline Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GitCommit className="w-4 h-4 text-amber-400" />
                <h3 className="text-xs font-bold text-slate-100 uppercase">
                  Internal Layer Anatomy (8 Distinct Sequential Layers per Cycle)
                </h3>
              </div>
              <span className="text-[10px] text-slate-400">
                Click any layer to inspect all 30 canonical fields
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {[
                { num: 1, name: "Zero Boundary", tag: "Origin A" },
                { num: 2, name: "Impulse High", tag: "Point B" },
                { num: 3, name: "Pullback Low", tag: "Point C" },
                { num: 4, name: "Geometry Lock", tag: "1:1 Bound" },
                { num: 5, name: "Order Package", tag: "Limit Fill" },
                { num: 6, name: "Path Traversal", tag: "MFE / MAE" },
                { num: 7, name: "Target Hit", tag: "Point D" },
                { num: 8, name: "Zero Reset", tag: "Immutable" },
              ].map((step) => {
                const isSelected = inspectedRecord?.layerNumber === step.num;
                return (
                  <button
                    key={step.num}
                    onClick={() => {
                      setSelectedLayerNumber(step.num);
                      const rec = filteredRecords.find((r) => r.layerNumber === step.num) || layerRecords.find((r) => r.layerNumber === step.num);
                      if (rec) setInspectedRecord(rec);
                    }}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer space-y-1 relative ${
                      isSelected
                        ? "bg-amber-500/20 border-amber-500 text-slate-100 shadow-lg ring-1 ring-amber-500"
                        : "bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-amber-400">L{step.num}</span>
                      <span className="text-[8px] px-1 py-0.2 rounded bg-slate-900 border border-slate-800 text-slate-400">
                        {step.tag}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold truncate">{step.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* DEEP 30-FIELD INSPECTOR CARD FOR CURRENTLY SELECTED LAYER */}
          {inspectedRecord && (
            <div className="bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/40">
                    L{inspectedRecord.layerNumber}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-amber-400">{inspectedRecord.cycleId}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-xs font-bold text-slate-200">{inspectedRecord.asset} ({inspectedRecord.market})</span>
                    </div>
                    <h3 className="text-base font-black text-slate-100 mt-0.5">
                      {inspectedRecord.layerNameType}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[10px] border border-emerald-500/30">
                    {inspectedRecord.validationResult}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 font-mono text-[10px] border border-slate-700">
                    ID: {inspectedRecord.immutableRecordId}
                  </span>
                </div>
              </div>

              {/* Six Structured Attribute Blocks */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-xs">
                
                {/* Block 1: Temporal & Raw Ingestion */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>1. Temporal & Raw Ingestion</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="text-slate-500 text-[10px] block">1. Cycle Start Timestamp:</span>
                      <span className="text-slate-200 font-mono text-[11px]">{inspectedRecord.cycleStartTimestamp}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">2. Raw Input Data:</span>
                      <span className="text-cyan-300 font-mono text-[11px]">{inspectedRecord.rawInputData}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">3. Exact Candle/Tick Data:</span>
                      <span className="text-emerald-300 font-mono text-[11px]">{inspectedRecord.exactCandleTickPriceData}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">29. Timestamp & Timezone:</span>
                      <span className="text-purple-300 font-mono text-[11px]">{inspectedRecord.timestampTimezone}</span>
                    </div>
                  </div>
                </div>

                {/* Block 2: Layer & Hierarchy */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-1.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>2. Layer Hierarchy & Nesting</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="text-slate-500 text-[10px] block">4. Layer Number:</span>
                      <span className="text-amber-400 font-black text-sm">Layer {inspectedRecord.layerNumber} of 8</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">5. Layer Name / Type:</span>
                      <span className="text-slate-200 font-bold text-[11px]">{inspectedRecord.layerNameType}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">6. Parent Layer:</span>
                      <span className="text-slate-400 font-mono text-[11px]">{inspectedRecord.parentLayer}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">7. Child Layer:</span>
                      <span className="text-slate-400 font-mono text-[11px]">{inspectedRecord.childLayer}</span>
                    </div>
                  </div>
                </div>

                {/* Block 3: Sequence & Activation State */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-1.5 flex items-center gap-1.5">
                    <GitCommit className="w-3.5 h-3.5" />
                    <span>3. Sequence & Activation State</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="text-slate-500 text-[10px] block">8. Sequence Position:</span>
                      <span className="text-emerald-300 font-bold text-[11px]">{inspectedRecord.sequencePosition}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">9. Sequence Transition:</span>
                      <span className="text-amber-300 font-bold text-[11px]">{inspectedRecord.sequenceTransition}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">10. Trigger / Activation Condition:</span>
                      <span className="text-slate-300 text-[11px] leading-tight block">{inspectedRecord.triggerActivationCondition}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-900">
                      <div>
                        <span className="text-slate-500 text-[9px] block">11. State Before:</span>
                        <span className="text-slate-400 text-[10px]">{inspectedRecord.stateBeforeActivation}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[9px] block">12. State After:</span>
                        <span className="text-slate-300 text-[10px] font-bold">{inspectedRecord.stateAfterActivation}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Block 4: Values, Metrics & Structural Movement */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-1.5 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>4. Exact Values & Volume</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="text-slate-500 text-[10px] block">13. Exact Values Used By Layer:</span>
                      <span className="text-amber-300 font-mono text-[11px] break-all">{inspectedRecord.exactValuesUsed}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <span className="text-slate-500 text-[9px] block">14. Size:</span>
                        <span className="text-slate-200 font-bold text-[10px]">{inspectedRecord.size}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[9px] block">15. Volume:</span>
                        <span className="text-slate-200 font-bold text-[10px]">{inspectedRecord.volume}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[9px] block">16. Events:</span>
                        <span className="text-slate-200 font-bold text-[10px]">{inspectedRecord.transactionEventCount}</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">20. Movement Between Layers:</span>
                      <span className="text-cyan-300 font-mono text-[11px]">{inspectedRecord.movementBetweenLayers}</span>
                    </div>
                  </div>
                </div>

                {/* Block 5: Causal Execution Geometry */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-1.5 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>5. Causal Orders & Conditions</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="text-slate-500 text-[10px] block">17. Entry Formation:</span>
                      <span className="text-slate-200 text-[11px]">{inspectedRecord.entryFormation}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">18. Stop Formation:</span>
                      <span className="text-rose-300 text-[11px]">{inspectedRecord.stopFormation}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">19. Target Formation:</span>
                      <span className="text-emerald-300 text-[11px]">{inspectedRecord.targetFormation}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">21. Completion Condition:</span>
                      <span className="text-slate-300 text-[11px]">{inspectedRecord.completionCondition}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-900">
                      <div>
                        <span className="text-slate-500 text-[9px] block">22. Reset Condition:</span>
                        <span className="text-slate-400 text-[10px]">{inspectedRecord.resetCondition}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[9px] block">23. Next Activation:</span>
                        <span className="text-slate-400 text-[10px]">{inspectedRecord.nextLayerActivation}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Block 6: Replay, Audit & Immutability */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-1.5 flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5" />
                    <span>6. Replay, Audit & Immutability</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="text-slate-500 text-[10px] block">24. Cycle Completion Status:</span>
                      <span className="text-emerald-400 font-bold text-[11px]">{inspectedRecord.cycleCompletion}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">25. Final Disposition / Result:</span>
                      <span className="text-amber-300 font-bold text-[11px]">{inspectedRecord.finalResult}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">26. Replay Result:</span>
                      <span className="text-emerald-400 font-mono text-[11px]">{inspectedRecord.replayResult}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">27. Validation Result:</span>
                      <span className="text-cyan-300 font-mono text-[11px]">{inspectedRecord.validationResult}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">28. Source of Data:</span>
                      <span className="text-slate-300 font-mono text-[11px]">{inspectedRecord.sourceOfData}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">30. Immutable Record ID:</span>
                      <span className="text-purple-300 font-mono text-[10px] break-all">{inspectedRecord.immutableRecordId}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      )}

      {/* 30-FIELD COMPLETE TABLE VIEW */}
      {activeTab === "TABLE_VIEW" && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-slate-100 uppercase">
                Canonical 30-Field Layer Records ({filteredRecords.length} Rows Displayed)
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => exportLayerRecordsToCSV(filteredRecords)}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg transition shadow text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Filtered CSV</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full text-left font-mono text-xs whitespace-nowrap">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-[10px] sticky top-0 z-10">
                <tr>
                  <th className="p-3">CYCLE ID</th>
                  <th className="p-3">LAYER #</th>
                  <th className="p-3">LAYER NAME / TYPE</th>
                  <th className="p-3">ASSET</th>
                  <th className="p-3">TIMESTAMP</th>
                  <th className="p-3">EXACT VALUES</th>
                  <th className="p-3">SEQUENCE TRANSITION</th>
                  <th className="p-3">TRIGGER / ACTIVATION</th>
                  <th className="p-3">DISPOSITION</th>
                  <th className="p-3">VALIDATION</th>
                  <th className="p-3">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-200 text-[11px]">
                {filteredRecords.map((r) => (
                  <tr key={r.immutableRecordId} className="hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-cyan-300">{r.cycleId}</td>
                    <td className="p-3 font-bold text-amber-400">L{r.layerNumber}</td>
                    <td className="p-3 text-slate-200 font-bold">{r.layerNameType}</td>
                    <td className="p-3 text-amber-400">{r.asset}</td>
                    <td className="p-3 text-purple-300 text-[10px]">{r.cycleStartTimestamp.slice(11, 19)}</td>
                    <td className="p-3 text-emerald-300 text-[10px] max-w-xs truncate">{r.exactValuesUsed}</td>
                    <td className="p-3 text-slate-300 text-[10px]">{r.sequenceTransition}</td>
                    <td className="p-3 text-slate-400 text-[10px] max-w-xs truncate">{r.triggerActivationCondition}</td>
                    <td className="p-3 text-emerald-400 font-bold">{r.finalResult}</td>
                    <td className="p-3 text-cyan-300 text-[10px]">{r.validationResult}</td>
                    <td className="p-3">
                      <button
                        onClick={() => {
                          setInspectedRecord(r);
                          setActiveTab("STEPPER_VIEW");
                        }}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded text-[10px] font-bold cursor-pointer"
                      >
                        Inspect 30 Fields
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
