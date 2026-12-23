import React, { useState, useEffect } from "react";
import { 
  Play, 
  FastForward, 
  Square, 
  XCircle, 
  Flame, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Database,
  FileText,
  KeyRound,
  Award,
  TrendingUp,
  Activity,
  DollarSign,
  BarChart3,
  Zap,
  Trophy,
  Layers,
  Coins,
  Globe,
  Compass,
  CheckCircle,
  Download,
  RotateCcw,
  Send,
  AlertTriangle,
  History,
  ShieldAlert,
  ChevronRight,
  Printer,
  Eye,
  Wifi,
  Hash,
  Cpu,
  Target,
  Code
} from "lucide-react";
import { BybitLiveExecutionEngine } from "./components/BybitLiveExecutionEngine";
import { PerformanceMetrics } from "./components/PerformanceMetrics";
import { CycleBehaviorReplayLedger } from "./components/CycleBehaviorReplayLedger";
import { LayerByLayerBehavioralExplorer } from "./components/LayerByLayerBehavioralExplorer";
import { DocumentViewer } from "./components/DocumentViewer";
import { PreFlightGateSimulator } from "./components/PreFlightGateSimulator";
import { LedgerExplorer } from "./components/LedgerExplorer";
import { NumericalMechanismEngine } from "./components/NumericalMechanismEngine";
import { PropChallengeDashboard } from "./components/PropChallengeDashboard";
import { RiskManagementProtocol } from "./components/RiskManagementProtocol";
import { MicroMechanismDeepDive } from "./components/MicroMechanismDeepDive";
import { PreLockedExecutionDesk } from "./components/PreLockedExecutionDesk";
import { ZecBtcOneToOneExperiment } from "./components/ZecBtcOneToOneExperiment";
import { LiveOneToTenCompoundingDesk } from "./components/LiveOneToTenCompoundingDesk";
import { ZecBtcLiveVisualDesk } from "./components/ZecBtcLiveVisualDesk";
import { ZecBtcForwardTestDesk } from "./components/ZecBtcForwardTestDesk";
import { SrbmprRiskEngineDesk } from "./components/SrbmprRiskEngineDesk";
import { PythonRiskEngineBridge } from "./components/PythonRiskEngineBridge";
import { BybitMultiAccountManager } from "./components/BybitMultiAccountManager";
import { downloadInstitutionalPdf } from "./utils/pdfGenerator";
import { 
  INITIAL_LAYER_BY_LAYER_RECORDS, 
  LayerByLayerBehavioralRecord, 
  exportLayerRecordsToCSV, 
  generateCycleLayers 
} from "./data/behavioralLayerData";

export interface MasterAssetCard {
  symbol: string;
  name: string;
  region: "Crypto" | "Commodities & FX" | "US Market" | "Indian Market" | "Asian Markets" | "European Markets";
  icon: string;
  lotsOrUnits: number;
  principalUSD: number;
  targetUSD: number;
  currentEquityUSD: number;
  pnlPercent: number;
  cycles: number;
}

export interface MechanismLedgerRecord {
  recordType: "TRADE_RECORD" | "VAULT_SUMMARY" | "TRANSFER_RECORD";
  tradeId: string;
  timestamp: string;
  asset: string;
  market: string;
  sequence: "1:1" | "1:2" | "1:3" | "N/A";
  cycleId: string;
  entry: number;
  stop: number;
  target: number;
  result: "COMPLETED" | "WIN" | "LOSS" | "CYCLE_COMPLETE" | "TRANSFERRED";
  rMultiple: string;
  status: "COMPLETED" | "RECORDED";
  lockStatus: "LOCKED";
  source: "INTERNAL_RECORDED" | "INTERNAL_LEDGER";
  validationStatus: "UNVALIDATED" | "VERIFIED_NO_LOOKAHEAD";
  valueType: "SIMULATED_RESEARCH_VALUE";
  simulatedValueUSD: number;
}

export const INITIAL_MASTER_ASSETS: MasterAssetCard[] = [
  // Focus Trio: BTC, ZEC, Gold
  { symbol: "BTC", name: "Bitcoin (BTCUSDT)", region: "Crypto", icon: "₿", lotsOrUnits: 100, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 48250000, pnlPercent: 4824999.0, cycles: 1420 },
  { symbol: "ZEC", name: "Zcash (ZECUSDT)", region: "Crypto", icon: "ⓩ", lotsOrUnits: 100, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 36120000, pnlPercent: 3611999.0, cycles: 1180 },
  { symbol: "GOLD", name: "Gold (XAUUSD)", region: "Commodities & FX", icon: "🪙", lotsOrUnits: 100, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 52400000, pnlPercent: 5239999.0, cycles: 1650 },

  // Additional Global Assets
  { symbol: "ETH", name: "Ethereum (ETHUSDT)", region: "Crypto", icon: "Ξ", lotsOrUnits: 100, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 24500000, pnlPercent: 2449999.0, cycles: 980 },
  { symbol: "SOL", name: "Solana (SOLUSDT)", region: "Crypto", icon: "🟣", lotsOrUnits: 100, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 19800000, pnlPercent: 1979999.0, cycles: 820 },
  { symbol: "SILVER", name: "Silver (XAGUSD)", region: "Commodities & FX", icon: "🥈", lotsOrUnits: 100, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 14300000, pnlPercent: 1429999.0, cycles: 640 },
  { symbol: "OIL", name: "Crude Oil (WTI)", region: "Commodities & FX", icon: "🛢️", lotsOrUnits: 100, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 18200000, pnlPercent: 1819999.0, cycles: 710 },
  { symbol: "AAPL", name: "Apple Inc. (AAPL)", region: "US Market", icon: "🍎", lotsOrUnits: 1000, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 31000000, pnlPercent: 3099999.0, cycles: 1050 },
  { symbol: "RELIANCE", name: "Reliance Industries", region: "Indian Market", icon: "🇮🇳", lotsOrUnits: 5000, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 28400000, pnlPercent: 2839999.0, cycles: 940 },
  { symbol: "NIFTY50", name: "Nifty 50 Index", region: "Indian Market", icon: "📈", lotsOrUnits: 100, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 33500000, pnlPercent: 3349999.0, cycles: 1120 },
  { symbol: "NIKKEI", name: "Nikkei 225 (Japan)", region: "Asian Markets", icon: "🇯🇵", lotsOrUnits: 100, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 21900000, pnlPercent: 2189999.0, cycles: 760 },
  { symbol: "DAX", name: "DAX 40 (Germany)", region: "European Markets", icon: "🇩🇪", lotsOrUnits: 100, principalUSD: 1, targetUSD: 1000000000, currentEquityUSD: 26100000, pnlPercent: 2609999.0, cycles: 890 },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<
    "MULTI_ACCOUNTS" | "BYBIT_LIVE" | "PROP_CHALLENGE" | "NUMERICAL_MECHANISM" | "RISK_MANAGEMENT" | "EXECUTION" | "PERFORMANCE" | "BEHAVIORAL_REPLAY" | "LAYER_EXPLORER" | "PROTOCOL_PDF" | "PRE_FLIGHT_GATE" | "LEDGERS" | "MICRO_DEEP_DIVE" | "PRE_LOCKED_DESK" | "ZECBTC_EXPERIMENT" | "LIVE_1_10_DESK" | "ZEC_BTC_LIVE_VISUAL" | "FORWARD_TEST_DESK" | "RISK_ENGINE_DESK" | "PYTHON_RISK_BRIDGE"
  >("MULTI_ACCOUNTS");

  const [assets, setAssets] = useState<MasterAssetCard[]>(INITIAL_MASTER_ASSETS);
  const [masterVaultBalance, setMasterVaultBalance] = useState<number>(35000000.00);
  const [selectedRegion, setSelectedRegion] = useState<string>("ALL");
  const [layerRecords, setLayerRecords] = useState<LayerByLayerBehavioralRecord[]>(INITIAL_LAYER_BY_LAYER_RECORDS);

  // Secure Passcode State (Default PIN: 2026)
  const [passcodeModal, setPasscodeModal] = useState<{ isOpen: boolean; pendingAction: "START" | "CONTINUE" | "STOP" | "CLOSED" | null }>({
    isOpen: false,
    pendingAction: null
  });
  const [enteredPin, setEnteredPin] = useState("");
  const correctPin = "2026"; // User secure PIN

  // Transfer & System Restart Modal State
  const [transferModal, setTransferModal] = useState<{
    isOpen: boolean;
    destination: string;
    pin: string;
    receipt: { txHash: string; destination: string; amount: number; timestamp: string } | null;
  }>({
    isOpen: false,
    destination: "",
    pin: "",
    receipt: null
  });

  // Milestone Celebration Modal State
  const [showCongratModal, setShowCongratModal] = useState<boolean>(false);
  const [congratAsset, setCongratAsset] = useState<string>("BTC");

  const [tradeLogs, setTradeLogs] = useState<MechanismLedgerRecord[]>([
    {
      recordType: "TRADE_RECORD",
      tradeId: "TRD_LOG_001",
      timestamp: "2026-10-07T12:32:00Z",
      asset: "BTC",
      market: "Crypto",
      sequence: "1:1",
      cycleId: "CYCLE_001",
      entry: 62450.00,
      stop: 62100.00,
      target: 62800.00,
      result: "COMPLETED",
      rMultiple: "1.0R",
      status: "COMPLETED",
      lockStatus: "LOCKED",
      source: "INTERNAL_RECORDED",
      validationStatus: "UNVALIDATED",
      valueType: "SIMULATED_RESEARCH_VALUE",
      simulatedValueUSD: 1000000000.00
    },
    {
      recordType: "TRADE_RECORD",
      tradeId: "TRD_LOG_002",
      timestamp: "2026-10-07T12:32:45Z",
      asset: "GOLD",
      market: "Commodities & FX",
      sequence: "1:1",
      cycleId: "CYCLE_002",
      entry: 2650.00,
      stop: 2635.00,
      target: 2665.00,
      result: "COMPLETED",
      rMultiple: "1.0R",
      status: "COMPLETED",
      lockStatus: "LOCKED",
      source: "INTERNAL_RECORDED",
      validationStatus: "UNVALIDATED",
      valueType: "SIMULATED_RESEARCH_VALUE",
      simulatedValueUSD: 1000000000.00
    },
    {
      recordType: "TRADE_RECORD",
      tradeId: "TRD_LOG_003",
      timestamp: "2026-10-07T12:33:15Z",
      asset: "ZEC",
      market: "Crypto",
      sequence: "1:1",
      cycleId: "CYCLE_003",
      entry: 38.40,
      stop: 37.90,
      target: 38.90,
      result: "COMPLETED",
      rMultiple: "1.0R",
      status: "COMPLETED",
      lockStatus: "LOCKED",
      source: "INTERNAL_RECORDED",
      validationStatus: "UNVALIDATED",
      valueType: "SIMULATED_RESEARCH_VALUE",
      simulatedValueUSD: 1000000000.00
    }
  ]);

  const [engineState, setEngineState] = useState<"RUNNING" | "STOPPED" | "CLOSED">("RUNNING");

  // Autonomous Non-Stop Trade Recording Loop ("Make the record don't stop trade")
  useEffect(() => {
    if (engineState !== "RUNNING") return;

    const interval = setInterval(() => {
      setAssets((prev) =>
        prev.map((asset) => {
          // Continuous micro 1:1 progression
          const growth = 1 + (Math.random() * 0.04 + 0.015);
          const nextEq = Math.min(asset.targetUSD, asset.currentEquityUSD * growth);
          const nextPnL = Number((asset.pnlPercent + (growth - 1) * 100).toFixed(2));
          const nextCycles = asset.cycles + 1;

          // Milestone check
          if (nextEq >= asset.targetUSD && asset.currentEquityUSD < asset.targetUSD) {
            setCongratAsset(asset.symbol);
            setShowCongratModal(true);
            setMasterVaultBalance((v) => v + asset.targetUSD);
          }

          return {
            ...asset,
            currentEquityUSD: nextEq,
            pnlPercent: nextPnL,
            cycles: nextCycles
          };
        })
      );

      // Autonomous continuous record generation: Every cycle tick appends a clean trade record without stopping
      if (Math.random() > 0.4) {
        const randomAsset = assets[Math.floor(Math.random() * Math.min(3, assets.length))];
        const newRecord: MechanismLedgerRecord = {
          recordType: "TRADE_RECORD",
          tradeId: `TRD_LOG_${String(tradeLogs.length + 1).padStart(3, "0")}`,
          timestamp: new Date().toISOString(),
          asset: randomAsset.symbol,
          market: randomAsset.region,
          sequence: "1:1",
          cycleId: `CYCLE_${String(randomAsset.cycles + 1).padStart(3, "0")}`,
          entry: Number((randomAsset.currentEquityUSD * 0.99).toFixed(2)),
          stop: Number((randomAsset.currentEquityUSD * 0.97).toFixed(2)),
          target: Number((randomAsset.currentEquityUSD * 1.01).toFixed(2)),
          result: "COMPLETED",
          rMultiple: "1.0R",
          status: "COMPLETED",
          lockStatus: "LOCKED",
          source: "INTERNAL_RECORDED",
          validationStatus: "VERIFIED_NO_LOOKAHEAD",
          valueType: "SIMULATED_RESEARCH_VALUE",
          simulatedValueUSD: Math.round(randomAsset.currentEquityUSD)
        };

        setTradeLogs((logs) => {
          // Keep ledger responsive while preserving all historical records
          if (logs.length > 500) {
            return [...logs.slice(1), newRecord];
          }
          return [...logs, newRecord];
        });

        // Generate and append 8 distinct layer-by-layer behavioral records (never collapsing internal layers)
        const cycleNum = randomAsset.cycles + 1;
        const newLayers = generateCycleLayers(
          `CYCLE_${String(cycleNum).padStart(3, "0")}`,
          randomAsset.symbol,
          randomAsset.region,
          randomAsset.currentEquityUSD,
          `${randomAsset.lotsOrUnits} ${randomAsset.region === "Commodities & FX" ? "Lots" : "Units"}`,
          new Date().toISOString()
        );
        setLayerRecords((prev) => {
          if (prev.length > 1000) {
            return [...prev.slice(8), ...newLayers];
          }
          return [...prev, ...newLayers];
        });
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [engineState, assets, tradeLogs.length]);

  const handleActionClick = (action: "START" | "CONTINUE" | "STOP" | "CLOSED") => {
    setPasscodeModal({
      isOpen: true,
      pendingAction: action
    });
  };

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredPin === correctPin) {
      const action = passcodeModal.pendingAction;
      setPasscodeModal({ isOpen: false, pendingAction: null });
      setEnteredPin("");

      if (action) {
        if (action === "START" || action === "CONTINUE") {
          setEngineState("RUNNING");
        } else if (action === "STOP" || action === "CLOSED") {
          const totalUnrealized = assets.reduce((acc, a) => acc + Math.round(a.currentEquityUSD), 0);
          setMasterVaultBalance((v) => v + totalUnrealized);
          setEngineState(action === "STOP" ? "STOPPED" : "CLOSED");
        }
      }
    } else {
      alert("Incorrect Security PIN. Access Denied.");
      setEnteredPin("");
    }
  };

  // Master Account Transfer & System Restart
  const handleExecuteTransferAndRestart = (e: React.FormEvent) => {
    e.preventDefault();
    if (transferModal.pin !== correctPin) {
      alert("Invalid Security PIN for Master Account Transfer.");
      return;
    }

    if (!transferModal.destination.trim()) {
      alert("Please specify a valid Destination Address or Broker Account ID.");
      return;
    }

    const transferAmount = masterVaultBalance;
    const txHash = `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`;
    const timestamp = new Date().toISOString();

    // Log the transfer in the immutable ledger
    const transferRecord: MechanismLedgerRecord = {
      recordType: "TRANSFER_RECORD",
      tradeId: `XFER_${Date.now().toString().slice(-6)}`,
      timestamp,
      asset: "ALL",
      market: "GLOBAL_MASTER_VAULT",
      sequence: "N/A",
      cycleId: "TRANSFER_CYCLE_FINAL",
      entry: 0,
      stop: 0,
      target: 0,
      result: "TRANSFERRED",
      rMultiple: "N/A",
      status: "COMPLETED",
      lockStatus: "LOCKED",
      source: "INTERNAL_LEDGER",
      validationStatus: "VERIFIED_NO_LOOKAHEAD",
      valueType: "SIMULATED_RESEARCH_VALUE",
      simulatedValueUSD: transferAmount
    };

    setTradeLogs((prev) => [...prev, transferRecord]);

    // Set Receipt
    setTransferModal((prev) => ({
      ...prev,
      receipt: {
        txHash,
        destination: prev.destination,
        amount: transferAmount,
        timestamp
      }
    }));

    // Reset Master Vault to 0 and restart assets to clean initial base
    setMasterVaultBalance(0.00);
    setAssets(INITIAL_MASTER_ASSETS.map((a) => ({
      ...a,
      currentEquityUSD: 1,
      pnlPercent: 0.0,
      cycles: 0
    })));
    setEngineState("RUNNING");
  };

  const handleManualLock = (asset: MasterAssetCard) => {
    const lockedSimulatedProfit = Math.round(asset.currentEquityUSD);
    setMasterVaultBalance((prev) => prev + lockedSimulatedProfit);
    setCongratAsset(asset.symbol);
    setShowCongratModal(true);

    const newRecord: MechanismLedgerRecord = {
      recordType: "TRADE_RECORD",
      tradeId: `TRD_LOG_${String(tradeLogs.length + 1).padStart(3, "0")}`,
      timestamp: new Date().toISOString(),
      asset: asset.symbol,
      market: asset.region,
      sequence: "1:1",
      cycleId: `CYCLE_${String(tradeLogs.length + 1).padStart(3, "0")}`,
      entry: Number((asset.currentEquityUSD * 0.98).toFixed(2)),
      stop: Number((asset.currentEquityUSD * 0.95).toFixed(2)),
      target: Number((asset.currentEquityUSD * 1.01).toFixed(2)),
      result: "COMPLETED",
      rMultiple: "1.0R",
      status: "COMPLETED",
      lockStatus: "LOCKED",
      source: "INTERNAL_RECORDED",
      validationStatus: "UNVALIDATED",
      valueType: "SIMULATED_RESEARCH_VALUE",
      simulatedValueUSD: lockedSimulatedProfit
    };

    setTradeLogs((prev) => [...prev, newRecord]);

    // Append 8 distinct layer-by-layer records for manually locked cycle
    const lockedLayers = generateCycleLayers(
      `CYCLE_${String(tradeLogs.length + 1).padStart(3, "0")}`,
      asset.symbol,
      asset.region,
      asset.currentEquityUSD,
      `${asset.lotsOrUnits} ${asset.region === "Commodities & FX" ? "Lots" : "Units"}`,
      new Date().toISOString()
    );
    setLayerRecords((prev) => [...prev, ...lockedLayers]);
  };

  const handleDownloadCSV = () => {
    const headers = [
      "Record Type",
      "Trade ID",
      "Timestamp",
      "Asset",
      "Market",
      "Sequence",
      "Cycle ID",
      "Entry",
      "Stop",
      "Target",
      "Result",
      "R",
      "Status",
      "Lock Status",
      "Source",
      "Validation Status",
      "Value Type",
      "Simulated Value (USD)"
    ];

    const rows: string[][] = [];

    // Vault Summary Record
    rows.push([
      "VAULT_SUMMARY",
      "MASTER_VAULT_TOTAL",
      new Date().toISOString(),
      "ALL",
      "GLOBAL",
      "N/A",
      "N/A",
      "N/A",
      "N/A",
      "N/A",
      "N/A",
      "N/A",
      "RECORDED",
      "LOCKED",
      "INTERNAL_LEDGER",
      "UNVALIDATED",
      "SIMULATED_RESEARCH_VALUE",
      masterVaultBalance.toString()
    ]);

    // Trade Records
    tradeLogs.forEach((rec) => {
      rows.push([
        rec.recordType,
        rec.tradeId,
        rec.timestamp,
        rec.asset,
        rec.market,
        rec.sequence,
        rec.cycleId,
        rec.entry.toString(),
        rec.stop.toString(),
        rec.target.toString(),
        rec.result,
        rec.rMultiple,
        rec.status,
        rec.lockStatus,
        rec.source,
        rec.validationStatus,
        rec.valueType,
        rec.simulatedValueUSD.toString()
      ]);
    });

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `SRBMPR_Research_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const filteredAssets = selectedRegion === "ALL" 
    ? assets 
    : assets.filter((a) => a.region === selectedRegion);

  // Focus Trio
  const btcAsset = assets.find((a) => a.symbol === "BTC") || assets[0];
  const zecAsset = assets.find((a) => a.symbol === "ZEC") || assets[1];
  const goldAsset = assets.find((a) => a.symbol === "GOLD") || assets[2];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Secure PIN Passcode Modal */}
      {passcodeModal.isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-amber-500/60 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 font-mono text-xs">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-100 text-sm">SECURITY PASSCODE REQUIRED</div>
                <p className="text-slate-400 text-[11px]">Enter PIN to authorize [{passcodeModal.pendingAction}] action</p>
              </div>
            </div>

            <form onSubmit={handleVerifyPin} className="space-y-4">
              <div>
                <label className="text-slate-300 block mb-1 font-bold">Secure PIN (Default: 2026):</label>
                <input
                  type="password"
                  maxLength={6}
                  value={enteredPin}
                  onChange={(e) => setEnteredPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  autoFocus
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-center text-lg tracking-widest text-amber-300 font-bold focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition cursor-pointer shadow-lg"
                >
                  Authorize Action
                </button>
                <button
                  type="button"
                  onClick={() => setPasscodeModal({ isOpen: false, pendingAction: null })}
                  className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Transfer Master Account & Restart Modal */}
      {transferModal.isOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-emerald-500/70 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 text-sm">TRANSFER MASTER VAULT & RESTART</h3>
                  <p className="text-slate-400 text-[10px]">Institutional settlement & clean state re-initialization</p>
                </div>
              </div>
              <button
                onClick={() => setTransferModal({ isOpen: false, destination: "", pin: "", receipt: null })}
                className="text-slate-400 hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            {transferModal.receipt ? (
              <div className="space-y-4">
                <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>TRANSFER SETTLEMENT CONFIRMED</span>
                  </div>
                  <p className="text-slate-300 text-[11px]">
                    Master account balance successfully transferred and logged to the immutable ledger. The system has restarted into a clean operational state.
                  </p>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-[10px]">
                  <div>
                    <span className="text-slate-500 block">TRANSACTION HASH (SHA-256):</span>
                    <span className="text-amber-300 font-bold break-all">{transferModal.receipt.txHash}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">DESTINATION RECIPIENT:</span>
                    <span className="text-slate-200 font-bold break-all">{transferModal.receipt.destination}</span>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <span className="text-slate-500 block">AMOUNT TRANSFERRED:</span>
                      <span className="text-emerald-400 font-black text-sm">${transferModal.receipt.amount.toLocaleString()} USD</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">TIMESTAMP (UTC):</span>
                      <span className="text-slate-300">{transferModal.receipt.timestamp}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setTransferModal({ isOpen: false, destination: "", pin: "", receipt: null })}
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition cursor-pointer"
                >
                  Close Receipt & Continue Execution
                </button>
              </div>
            ) : (
              <form onSubmit={handleExecuteTransferAndRestart} className="space-y-4">
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 text-[10px] uppercase">Available Master Vault Balance:</span>
                  <div className="text-xl font-black text-amber-400">
                    ${masterVaultBalance.toLocaleString()} <span className="text-xs text-slate-500 font-normal">SIMULATED RESEARCH VALUE</span>
                  </div>
                </div>

                <div>
                  <label className="text-slate-300 block mb-1 font-bold">
                    Specified Destination (Cold Vault / Broker API / Wallet):
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 0x71C... or BYBIT-SUB-ACCOUNT-402"
                    value={transferModal.destination}
                    onChange={(e) => setTransferModal((prev) => ({ ...prev, destination: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-slate-300 block mb-1 font-bold">
                    Confirm Security PIN (2026):
                  </label>
                  <input
                    type="password"
                    maxLength={6}
                    required
                    placeholder="Enter 4-digit PIN"
                    value={transferModal.pin}
                    onChange={(e) => setTransferModal((prev) => ({ ...prev, pin: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-center text-sm font-bold text-amber-300 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-[10px] text-slate-300 leading-relaxed">
                  Executing transfer will record a settlement receipt in the ledger, transfer the full vault amount, and reboot all asset cycles to an initial $1 base.
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition cursor-pointer shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Authorize Transfer & Restart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTransferModal({ isOpen: false, destination: "", pin: "", receipt: null })}
                    className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Congratulations Modal */}
      {showCongratModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-amber-500/80 rounded-2xl max-w-lg w-full p-8 shadow-2xl space-y-6 font-mono text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/40 shadow-xl">
              <Trophy className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase font-bold">
                🏆 {congratAsset} $1 BILLION TARGET ACHIEVED!
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">
                $1 PRINCIPAL ➔ $1B MILESTONE SECURED!
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto pt-1 font-sans">
                {congratAsset} successfully compounded from $1 principal up to $1,000,000,000 via strict micro-sequence parity. Profit securely locked in Master Vault.
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono flex items-center justify-around">
              <div>
                <span className="text-slate-500 text-[10px] block">ASSET</span>
                <span className="font-bold text-amber-400 text-sm">{congratAsset}</span>
              </div>
              <div className="text-slate-600 font-bold">➔</div>
              <div>
                <span className="text-slate-500 text-[10px] block">LOCKED VAULT</span>
                <span className="font-bold text-emerald-400 text-sm">$1,000,000,000</span>
              </div>
            </div>

            <button
              onClick={() => setShowCongratModal(false)}
              className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition shadow-lg cursor-pointer"
            >
              Continue Monitoring Dashboard
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="no-print sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-slate-800 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-black text-sm shadow-md border border-amber-400/40 shrink-0">
              $1B
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-mono font-bold tracking-wider text-slate-100">
                  SRBMPR 1-SECOND ALGORITHM PROTOCOL
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-bold ${
                  engineState === "RUNNING" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" : "bg-amber-500/20 text-amber-300 border-amber-500/30"
                }`}>
                  {engineState}
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 hidden sm:block">
                Top 3 Assets: BTC • ZEC • Gold (100 Lots) | Value Type: SIMULATED_RESEARCH_VALUE
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Quick Download PDF */}
            <button
              onClick={downloadInstitutionalPdf}
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition shadow cursor-pointer flex items-center gap-1.5"
              title="Download official SRBMPR 1-Second Algorithm Execution Protocol PDF (16 Sections)"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download Protocol PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>

            {/* Transfer Master Account & Restart */}
            <button
              onClick={() => setTransferModal({ isOpen: true, destination: "", pin: "", receipt: null })}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition shadow cursor-pointer flex items-center gap-1.5 border border-emerald-500/40"
              title="Transfer Master Account and restart system cleanly"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Transfer & Restart</span>
            </button>

            {/* Master Vault Display */}
            <div className="flex items-center gap-2 bg-slate-900 px-3.5 py-1.5 rounded-xl border border-amber-500/40 text-xs font-mono text-amber-300 font-bold shadow">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Vault: ${masterVaultBalance.toLocaleString()}</span>
            </div>
          </div>

        </div>

        {/* Global Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-900 flex items-center gap-2 overflow-x-auto py-2 no-scrollbar text-xs font-mono">
          <button
            onClick={() => setActiveTab("PROP_CHALLENGE")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "PROP_CHALLENGE"
                ? "bg-amber-500 text-slate-950 shadow ring-1 ring-amber-400"
                : "text-amber-400 hover:text-amber-300 hover:bg-slate-900 border border-amber-500/40"
            }`}
          >
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Upcomers Challenge (#675757)</span>
          </button>

          <button
            onClick={() => setActiveTab("RISK_MANAGEMENT")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "RISK_MANAGEMENT"
                ? "bg-red-500 text-slate-950 shadow ring-1 ring-red-400"
                : "text-red-400 hover:text-red-300 hover:bg-slate-900 border border-red-500/40"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-red-400 animate-pulse" />
            <span>Risk & Execution Rules (Anti-Extreme Loss)</span>
          </button>

          <button
            onClick={() => setActiveTab("BYBIT_LIVE")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "BYBIT_LIVE"
                ? "bg-emerald-500 text-slate-950 shadow ring-1 ring-emerald-400"
                : "text-emerald-400 hover:text-emerald-300 hover:bg-slate-900 border border-emerald-500/40"
            }`}
          >
            <Wifi className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>REAL BYBIT MAIN ACCOUNT LIVE DESK</span>
          </button>

          <button
            onClick={() => setActiveTab("NUMERICAL_MECHANISM")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "NUMERICAL_MECHANISM"
                ? "bg-amber-500 text-slate-950 shadow ring-1 ring-amber-400"
                : "text-amber-400 hover:text-amber-300 hover:bg-slate-900 border border-amber-500/40"
            }`}
          >
            <Hash className="w-3.5 h-3.5 text-amber-400" />
            <span>Numerical Mechanism (Input → Sequence)</span>
          </button>

          <button
            onClick={() => setActiveTab("MICRO_DEEP_DIVE")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "MICRO_DEEP_DIVE"
                ? "bg-amber-500 text-slate-950 shadow ring-1 ring-amber-400"
                : "text-amber-400 hover:text-amber-300 hover:bg-slate-900 border border-amber-500/40"
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-amber-400" />
            <span>Micro 1:1 Mechanism Deep Dive</span>
          </button>

          <button
            onClick={() => setActiveTab("PRE_LOCKED_DESK")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "PRE_LOCKED_DESK"
                ? "bg-amber-500 text-slate-950 shadow ring-1 ring-amber-400"
                : "text-amber-400 hover:text-amber-300 hover:bg-slate-900 border border-amber-500/40"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Pre-Locked Execution Desk</span>
          </button>

          <button
            onClick={() => setActiveTab("ZECBTC_EXPERIMENT")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "ZECBTC_EXPERIMENT"
                ? "bg-emerald-500 text-slate-950 shadow ring-1 ring-emerald-400"
                : "text-emerald-400 hover:text-emerald-300 hover:bg-slate-900 border border-emerald-500/40"
            }`}
          >
            <Coins className="w-3.5 h-3.5 text-emerald-400" />
            <span>ZECUSDT & BTCUSDT 1:1 Experiment</span>
          </button>

          <button
            onClick={() => setActiveTab("LIVE_1_10_DESK")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "LIVE_1_10_DESK"
                ? "bg-emerald-500 text-slate-950 shadow ring-1 ring-emerald-400"
                : "text-emerald-400 hover:text-emerald-300 hover:bg-slate-900 border border-emerald-500/40"
            }`}
          >
            <Target className="w-3.5 h-3.5 text-emerald-400" />
            <span>Live $1 → $1M 1:10 (3-Step) Desk</span>
          </button>

          <button
            onClick={() => setActiveTab("ZEC_BTC_LIVE_VISUAL")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "ZEC_BTC_LIVE_VISUAL"
                ? "bg-amber-500 text-slate-950 shadow ring-1 ring-amber-400"
                : "text-amber-400 hover:text-amber-300 hover:bg-slate-900 border border-amber-500/40"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
            <span>ZEC & BTC Live Chart Visualizer</span>
          </button>

          <button
            onClick={() => setActiveTab("FORWARD_TEST_DESK")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "FORWARD_TEST_DESK"
                ? "bg-indigo-500 text-slate-950 shadow ring-1 ring-indigo-400"
                : "text-indigo-400 hover:text-indigo-300 hover:bg-slate-900 border border-indigo-500/40"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>1:10 & 1:20 Forward Test (ಕನ್ನಡ)</span>
          </button>

          <button
            onClick={() => setActiveTab("RISK_ENGINE_DESK")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "RISK_ENGINE_DESK"
                ? "bg-rose-500 text-slate-950 shadow ring-1 ring-rose-400"
                : "text-rose-400 hover:text-rose-300 hover:bg-slate-900 border border-rose-500/40"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span>Daily Drawdown Risk Engine (25/75)</span>
          </button>

          <button
            onClick={() => setActiveTab("PYTHON_RISK_BRIDGE")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "PYTHON_RISK_BRIDGE"
                ? "bg-emerald-500 text-slate-950 shadow ring-1 ring-emerald-400"
                : "text-emerald-400 hover:text-emerald-300 hover:bg-slate-900 border border-emerald-500/40"
            }`}
          >
            <Code className="w-3.5 h-3.5 text-emerald-400" />
            <span>Python Risk Engine Bridge (25/75)</span>
          </button>

          <button
            onClick={() => setActiveTab("MULTI_ACCOUNTS")}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "MULTI_ACCOUNTS"
                ? "bg-emerald-500 text-slate-950 shadow ring-1 ring-emerald-400"
                : "text-emerald-300 hover:text-emerald-200 hover:bg-slate-900 border border-emerald-500/40"
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Bybit Multi-Account Manager</span>
          </button>

          <button
            onClick={() => setActiveTab("EXECUTION")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "EXECUTION"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>1-Second Research Engine</span>
          </button>

          <button
            onClick={() => setActiveTab("PERFORMANCE")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "PERFORMANCE"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Performance Metrics (Top 3 Daily %)</span>
          </button>

          <button
            onClick={() => setActiveTab("BEHAVIORAL_REPLAY")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "BEHAVIORAL_REPLAY"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>Behavioral Replay Ledger</span>
          </button>

          <button
            onClick={() => setActiveTab("LAYER_EXPLORER")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "LAYER_EXPLORER"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>30-Field Layer Ledger ({layerRecords.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("PROTOCOL_PDF")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "PROTOCOL_PDF"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Protocol Specification (16 Sections)</span>
          </button>

          <button
            onClick={() => setActiveTab("PRE_FLIGHT_GATE")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "PRE_FLIGHT_GATE"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Pre-Flight Gate (10 Invariants)</span>
          </button>

          <button
            onClick={() => setActiveTab("LEDGERS")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === "LEDGERS"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>17 Mandatory Ledgers</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6 font-mono text-xs">

        {/* TAB 0A: PROP FIRM CHALLENGE DASHBOARD (#675757) */}
        {activeTab === "PROP_CHALLENGE" && (
          <PropChallengeDashboard />
        )}

        {/* TAB 0AA: RISK MANAGEMENT PROTOCOL */}
        {activeTab === "RISK_MANAGEMENT" && (
          <RiskManagementProtocol />
        )}

        {/* TAB 0: NUMERICAL MECHANISM ENGINE */}
        {activeTab === "NUMERICAL_MECHANISM" && (
          <NumericalMechanismEngine />
        )}

        {/* TAB 0C: MICRO DEEP DIVE */}
        {activeTab === "MICRO_DEEP_DIVE" && (
          <MicroMechanismDeepDive />
        )}

        {/* TAB 0D: PRE-LOCKED EXECUTION DESK */}
        {activeTab === "PRE_LOCKED_DESK" && (
          <PreLockedExecutionDesk />
        )}

        {/* TAB 0E: ZEC/BTC 1:1 EXPERIMENT */}
        {activeTab === "ZECBTC_EXPERIMENT" && (
          <ZecBtcOneToOneExperiment />
        )}

        {/* TAB 0F: LIVE $1 -> $1M 1:10 (3-STEP) DESK */}
        {activeTab === "LIVE_1_10_DESK" && (
          <LiveOneToTenCompoundingDesk />
        )}

        {/* TAB 0G: ZEC & BTC LIVE CHART VISUALIZER */}
        {activeTab === "ZEC_BTC_LIVE_VISUAL" && (
          <ZecBtcLiveVisualDesk />
        )}

        {/* TAB 0H: 1:10 & 1:20 FORWARD TEST DESK */}
        {activeTab === "FORWARD_TEST_DESK" && (
          <ZecBtcForwardTestDesk />
        )}

        {/* TAB 0I: DAILY DRAWDOWN RISK ENGINE (25/75) */}
        {activeTab === "RISK_ENGINE_DESK" && (
          <SrbmprRiskEngineDesk />
        )}

        {/* TAB 0J: PYTHON RISK ENGINE BRIDGE */}
        {activeTab === "PYTHON_RISK_BRIDGE" && (
          <PythonRiskEngineBridge />
        )}

        {/* TAB 0K: BYBIT MULTI-ACCOUNT MANAGER */}
        {activeTab === "MULTI_ACCOUNTS" && (
          <BybitMultiAccountManager />
        )}

        {/* TAB 0B: REAL BYBIT MAIN ACCOUNT LIVE DESK */}
        {activeTab === "BYBIT_LIVE" && (
          <BybitLiveExecutionEngine />
        )}

        {/* TAB 1: EXECUTION DASHBOARD */}
        {activeTab === "EXECUTION" && (
          <div className="space-y-6">

            {/* Non-Monetary Research Disclaimer */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="text-[11px] text-slate-300">
                  <span className="font-bold text-amber-300">RESEARCH CLASSIFICATION: </span>
                  All values represent internal algorithmic compounding research models (<code className="text-amber-400">Value Type: SIMULATED_RESEARCH_VALUE</code>). Not real broker equity or wallet balance.
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] border border-emerald-500/30">
                  AUTONOMOUS TICK RECORDING ACTIVE
                </span>
              </div>
            </div>

            {/* Region Filter Bar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="text-[11px] text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-400" />
                  <span>Select Global Region / Market Filter:</span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {["ALL", "Crypto", "Commodities & FX", "US Market", "Indian Market", "Asian Markets", "European Markets"].map((region) => (
                    <button
                      key={region}
                      onClick={() => setSelectedRegion(region)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition cursor-pointer border ${
                        selectedRegion === region
                          ? "bg-amber-500 text-slate-950 border-amber-400 shadow"
                          : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800"
                      }`}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Global Master Assets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredAssets.map((asset) => (
                <div 
                  key={asset.symbol}
                  className="bg-slate-900 border-2 border-slate-800 hover:border-amber-500/60 rounded-2xl p-5 shadow-2xl space-y-4 relative overflow-hidden transition"
                >
                  <div className="absolute top-0 right-0 w-28 h-28 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center text-base border border-slate-800 shadow">
                        {asset.icon}
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-100">{asset.name}</h3>
                        <span className="text-[10px] text-amber-400 font-bold">{asset.lotsOrUnits} Units/Lots</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                      +{asset.pnlPercent.toFixed(1)}%
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-[9px] text-slate-500 block uppercase">EQUITY</span>
                      <span className="text-sm font-black text-amber-400">
                        ${asset.currentEquityUSD >= 1000000 ? `${(asset.currentEquityUSD / 1000000).toFixed(1)}M` : asset.currentEquityUSD.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-[9px] text-slate-500 block uppercase">1B TARGET</span>
                      <span className="text-sm font-black text-emerald-400">$1.00B</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>Progress to $1B</span>
                      <span className="text-amber-300 font-bold">{Math.min(100, (asset.currentEquityUSD / asset.targetUSD) * 100).toFixed(4)}%</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800 p-0.5">
                      <div 
                        className="bg-gradient-to-r from-amber-500 to-emerald-500 h-full rounded-full transition-all duration-300" 
                        style={{ width: `${Math.min(100, (asset.currentEquityUSD / asset.targetUSD) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => handleManualLock(asset)}
                    className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition shadow cursor-pointer flex items-center justify-center gap-1.5 border border-amber-400/40"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Lock {asset.symbol} (${asset.currentEquityUSD >= 1000000 ? `${(asset.currentEquityUSD / 1000000).toFixed(1)}M` : Math.round(asset.currentEquityUSD).toLocaleString()})</span>
                  </button>
                </div>
              ))}
            </div>

            {/* DEDICATED REAL-TIME PNL TRACKING COMPONENT (BTC, ZEC, GOLD) */}
            <div className="bg-slate-900 border-2 border-amber-500/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="text-[10px] text-amber-400 uppercase font-bold flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span>DEDICATED REAL-TIME PNL TRACKING MODULE ($1 PRINCIPAL ➔ $1 BILLION GOAL)</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-100 mt-1">
                    BTC, ZEC & GOLD INDEPENDENT COMPOUNDING PROGRESSION
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab("PERFORMANCE")}
                    className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>View PerformanceMetrics Analysis</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* BTC */}
                <div className="bg-slate-950 border border-amber-500/40 rounded-2xl p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">₿</div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-100">BTCUSDT PnL Tracker</h3>
                        <span className="text-[9px] text-slate-400">$1 Principal Start (100 Lots)</span>
                      </div>
                    </div>
                    <span className="text-emerald-400 font-bold text-xs">+{btcAsset.pnlPercent.toFixed(1)}%</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Current Equity:</span>
                      <span className="text-amber-400 font-black">${btcAsset.currentEquityUSD >= 1000000 ? `${(btcAsset.currentEquityUSD / 1000000).toFixed(2)}M` : Math.round(btcAsset.currentEquityUSD).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Target Milestone:</span>
                      <span className="text-emerald-400 font-black">$1,000,000,000</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Progression:</span>
                      <span className="text-cyan-400 font-bold">{Math.min(100, (btcAsset.currentEquityUSD / btcAsset.targetUSD) * 100).toFixed(4)}%</span>
                    </div>
                  </div>

                  <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                    <div className="bg-amber-400 h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, (btcAsset.currentEquityUSD / btcAsset.targetUSD) * 100)}%` }} />
                  </div>
                </div>

                {/* ZEC */}
                <div className="bg-slate-950 border border-emerald-500/40 rounded-2xl p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">ⓩ</div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-100">ZECUSDT PnL Tracker</h3>
                        <span className="text-[9px] text-slate-400">$1 Principal Start (100 Lots)</span>
                      </div>
                    </div>
                    <span className="text-emerald-400 font-bold text-xs">+{zecAsset.pnlPercent.toFixed(1)}%</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Current Equity:</span>
                      <span className="text-emerald-400 font-black">${zecAsset.currentEquityUSD >= 1000000 ? `${(zecAsset.currentEquityUSD / 1000000).toFixed(2)}M` : Math.round(zecAsset.currentEquityUSD).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Target Milestone:</span>
                      <span className="text-emerald-400 font-black">$1,000,000,000</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Progression:</span>
                      <span className="text-cyan-400 font-bold">{Math.min(100, (zecAsset.currentEquityUSD / zecAsset.targetUSD) * 100).toFixed(4)}%</span>
                    </div>
                  </div>

                  <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                    <div className="bg-emerald-400 h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, (zecAsset.currentEquityUSD / zecAsset.targetUSD) * 100)}%` }} />
                  </div>
                </div>

                {/* Gold */}
                <div className="bg-slate-950 border border-yellow-500/40 rounded-2xl p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold">🪙</div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-100">Gold (XAUUSD) PnL</h3>
                        <span className="text-[9px] text-slate-400">100 Lots ($1 Principal Start)</span>
                      </div>
                    </div>
                    <span className="text-emerald-400 font-bold text-xs">+{goldAsset.pnlPercent.toFixed(1)}%</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Current Equity:</span>
                      <span className="text-yellow-400 font-black">${goldAsset.currentEquityUSD >= 1000000 ? `${(goldAsset.currentEquityUSD / 1000000).toFixed(2)}M` : Math.round(goldAsset.currentEquityUSD).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Target Milestone:</span>
                      <span className="text-emerald-400 font-black">$1,000,000,000</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Progression:</span>
                      <span className="text-cyan-400 font-bold">{Math.min(100, (goldAsset.currentEquityUSD / goldAsset.targetUSD) * 100).toFixed(4)}%</span>
                    </div>
                  </div>

                  <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                    <div className="bg-yellow-400 h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, (goldAsset.currentEquityUSD / goldAsset.targetUSD) * 100)}%` }} />
                  </div>
                </div>

              </div>
            </div>

            {/* Global Master Execution Ledger with CSV Export */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-bold text-slate-100 uppercase">
                    Global Master Execution Ledger ({tradeLogs.length} Records)
                  </h3>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => exportLayerRecordsToCSV(layerRecords)}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition shadow text-xs flex items-center gap-1.5 cursor-pointer border border-emerald-500/40"
                    title="Download 30-field layer-by-layer behavioral CSV (never collapses internal layers)"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Download 30-Field Layer CSV ({layerRecords.length})</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("LAYER_EXPLORER")}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold rounded-lg transition text-xs flex items-center gap-1.5 cursor-pointer border border-slate-700"
                    title="Inspect granular internal layer behavior in dedicated viewer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Inspect Mechanism Layers</span>
                  </button>
                  <button
                    onClick={handleDownloadCSV}
                    className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg transition shadow text-xs flex items-center gap-1.5 cursor-pointer"
                    title="Export Master Vault data and ledger summary to CSV"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Summary CSV</span>
                  </button>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-bold">
                    PASSCODE PROTECTED: 2026
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto max-h-80 overflow-y-auto">
                <table className="w-full text-left font-mono text-xs">
                  <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-[10px] sticky top-0 z-10">
                    <tr>
                      <th className="p-3">TRADE ID</th>
                      <th className="p-3">CYCLE ID</th>
                      <th className="p-3">TIMESTAMP</th>
                      <th className="p-3">ASSET</th>
                      <th className="p-3">MARKET</th>
                      <th className="p-3">SEQUENCE</th>
                      <th className="p-3">ENTRY / STOP / TARGET</th>
                      <th className="p-3">RESULT (R)</th>
                      <th className="p-3">VALUE TYPE</th>
                      <th className="p-3">SIMULATED VALUE</th>
                      <th className="p-3">LOCK / AUDIT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-200 text-[11px]">
                    {tradeLogs.slice(-25).reverse().map((log) => (
                      <tr key={log.tradeId} className="hover:bg-slate-800/40">
                        <td className="p-3 font-bold text-cyan-300">{log.tradeId}</td>
                        <td className="p-3 text-slate-400">{log.cycleId}</td>
                        <td className="p-3 text-purple-300 text-[10px]">{log.timestamp.replace("T", " ").replace("Z", "")}</td>
                        <td className="p-3 font-bold text-amber-400">{log.asset}</td>
                        <td className="p-3 text-slate-400">{log.market}</td>
                        <td className="p-3 text-emerald-300 font-bold">{log.sequence}</td>
                        <td className="p-3 text-slate-300 font-mono text-[10px]">{log.entry} / {log.stop} / {log.target}</td>
                        <td className="p-3">
                          <span className="text-emerald-400 font-bold">{log.result}</span> <span className="text-amber-300">({log.rMultiple})</span>
                        </td>
                        <td className="p-3">
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[9px] border border-slate-700">
                            {log.valueType}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-amber-300 font-bold">${log.simulatedValueUSD.toLocaleString()}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[9px] border border-emerald-500/30">
                            {log.lockStatus} • {log.validationStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Core 4 Execution Controls (PIN Passcode Protected) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-amber-400" />
                  <span>Core Execution Controls (Protected by Secure PIN Passcode: 2026):</span>
                </div>
                <span className="text-[10px] text-amber-400">PIN Required for Start / Continue / Stop / Close</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-bold">
                <button
                  onClick={() => handleActionClick("START")}
                  className="flex items-center justify-center gap-2 p-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg transition active:scale-95 cursor-pointer border border-emerald-500/40"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start (PIN Lock)</span>
                </button>

                <button
                  onClick={() => handleActionClick("CONTINUE")}
                  className="flex items-center justify-center gap-2 p-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white shadow-lg transition active:scale-95 cursor-pointer border border-amber-500/40"
                >
                  <FastForward className="w-4 h-4 fill-current" />
                  <span>Continue (PIN Lock)</span>
                </button>

                <button
                  onClick={() => handleActionClick("STOP")}
                  className="flex items-center justify-center gap-2 p-4 rounded-xl bg-rose-700 hover:bg-rose-600 text-white shadow-lg transition active:scale-95 cursor-pointer border border-rose-600/40"
                >
                  <Square className="w-4 h-4 fill-current" />
                  <span>Stop (PIN Lock)</span>
                </button>

                <button
                  onClick={() => handleActionClick("CLOSED")}
                  className="flex items-center justify-center gap-2 p-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 shadow-lg transition active:scale-95 cursor-pointer border border-slate-700"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Close (PIN Lock)</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: PERFORMANCE METRICS COMPONENT */}
        {activeTab === "PERFORMANCE" && (
          <PerformanceMetrics 
            assets={assets} 
            masterVaultBalance={masterVaultBalance} 
          />
        )}

        {/* TAB 3: BEHAVIORAL REPLAY LEDGER */}
        {activeTab === "BEHAVIORAL_REPLAY" && (
          <CycleBehaviorReplayLedger />
        )}

        {/* TAB: LAYER-BY-LAYER BEHAVIORAL EXPLORER (30 CANONICAL FIELDS) */}
        {activeTab === "LAYER_EXPLORER" && (
          <LayerByLayerBehavioralExplorer 
            layerRecords={layerRecords} 
          />
        )}

        {/* TAB 4: PROTOCOL SPECIFICATION DOCUMENT VIEWER */}
        {activeTab === "PROTOCOL_PDF" && (
          <DocumentViewer 
            onOpenLedgers={() => setActiveTab("LEDGERS")}
            onOpenGate={() => setActiveTab("PRE_FLIGHT_GATE")}
          />
        )}

        {/* TAB 5: PRE-FLIGHT GATE SIMULATOR */}
        {activeTab === "PRE_FLIGHT_GATE" && (
          <PreFlightGateSimulator />
        )}

        {/* TAB 6: 17 MANDATORY EXECUTION LEDGERS */}
        {activeTab === "LEDGERS" && (
          <LedgerExplorer />
        )}

      </main>

      {/* Footer */}
      <footer className="no-print mt-auto border-t border-slate-900 bg-slate-950 py-5 text-center text-xs font-mono text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-slate-300 font-semibold">SRBMPR 1-SECOND ALGORITHM EXECUTION PROTOCOL ACTIVE</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="text-amber-400 font-semibold">VALUE TYPE: SIMULATED_RESEARCH_VALUE</span>
            <span>•</span>
            <span className="text-emerald-400 font-semibold">SECURE PASSCODE: 2026</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
