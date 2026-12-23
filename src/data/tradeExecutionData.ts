export interface BtcZecMappingRecord {
  id: string;
  pair: "BTCUSDT" | "ZECUSDT";
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  microPrice: number;
  calculationNumber: string;
  sequenceNumber: number;
  rr: "1:1" | "1:2" | "1:3";
  limitEntry: number;
  sl: number;
  target: number;
  status: "ACTIVE" | "COMPLETED" | "WAITING";
  result: "WIN" | "LOSS" | "PENDING";
  behaviorMatchScore: number;
  compoundingStage: string;
}

export interface MicroTradeSetup {
  id: string;
  coin: string;
  symbol: string;
  microPrice: number;
  microPriceOrigin: string;
  calculationNumber: string;
  sequenceNumber: number;
  sequenceDirection: "UPWARD" | "DOWNWARD";
  direction: "LONG" | "SHORT";
  limitEntry: number;
  currentPrice: number;
  sl: number;
  target: number;
  rr: "1:1" | "1:2" | "1:3";
  selectedTime: string;
  selectedDate: string;
  timeZone: "UTC" | "EST" | "SGT" | "GST" | "CET";
  timeZoneOffset: string;
  startTime: string;
  maxWindowEndTime: string;
  remainingSeconds: number;
  completionTime: string | null;
  status: "WAITING" | "ACTIVE" | "COMPLETED" | "EXPIRED";
  result: "WIN" | "LOSS" | "EXPIRED" | "PENDING";
  priceMovementPct: number;
  cycleId: string;
}

export interface Cycle24hStats {
  cycleId: string;
  cycleStartDate: string;
  cycleStartTime: string;
  cycleRemainingSeconds: number;
  totalSetups: number;
  activeCount: number;
  completedWins: number;
  completedLosses: number;
  expiredCount: number;
  winRatePct: number;
  realizedRRUnits: number;
}

export interface TimeZoneResultRecord {
  id: string;
  coin: string;
  price: number;
  microLevel: string;
  calculationNumber: string;
  sequence: number;
  selectedTime: string;
  timeZone: string;
  durationMinutes: number;
  result: "WIN" | "LOSS" | "EXPIRED";
  rrRealized: string;
  cycleId: string;
}

export const INITIAL_TIMEZONE_RESULTS: TimeZoneResultRecord[] = [
  {
    id: "TZR_BTC_01",
    coin: "Bitcoin",
    price: 64285.50,
    microLevel: "$0.50",
    calculationNumber: "CALC-BTC-00829",
    sequence: 1042,
    selectedTime: "11:14:20",
    timeZone: "UTC",
    durationMinutes: 1,
    result: "WIN",
    rrRealized: "1:1",
    cycleId: "CYC_24H_104"
  },
  {
    id: "TZR_ZEC_01",
    coin: "Zcash",
    price: 32.80,
    microLevel: "$0.25",
    calculationNumber: "CALC-ZEC-00135",
    sequence: 1042,
    selectedTime: "11:14:21",
    timeZone: "UTC",
    durationMinutes: 1,
    result: "WIN",
    rrRealized: "1:1",
    cycleId: "CYC_24H_104"
  }
];

export function generate100CoinSetups(): MicroTradeSetup[] {
  return [
    {
      id: "TRD_BTC_01",
      coin: "Bitcoin",
      symbol: "BTCUSDT",
      microPrice: 64250.25,
      microPriceOrigin: "$0.50",
      calculationNumber: "CALC-BTC-00829",
      sequenceNumber: 1042,
      sequenceDirection: "UPWARD",
      direction: "LONG",
      limitEntry: 64250.25,
      currentPrice: 64256.25,
      sl: 64244.25,
      target: 64256.25,
      rr: "1:1",
      selectedTime: "11:14:20",
      selectedDate: "2026-10-06",
      timeZone: "UTC",
      timeZoneOffset: "UTC+0",
      startTime: "11:14:20",
      maxWindowEndTime: "14:14:20",
      remainingSeconds: 7200,
      completionTime: "11:15:20",
      status: "COMPLETED",
      result: "WIN",
      priceMovementPct: 0.01,
      cycleId: "CYC_24H_104"
    },
    {
      id: "TRD_ZEC_01",
      coin: "Zcash",
      symbol: "ZECUSDT",
      microPrice: 32.50,
      microPriceOrigin: "$0.25",
      calculationNumber: "CALC-ZEC-00135",
      sequenceNumber: 1042,
      sequenceDirection: "UPWARD",
      direction: "LONG",
      limitEntry: 32.50,
      currentPrice: 32.80,
      sl: 32.20,
      target: 32.80,
      rr: "1:1",
      selectedTime: "11:14:21",
      selectedDate: "2026-10-06",
      timeZone: "UTC",
      timeZoneOffset: "UTC+0",
      startTime: "11:14:21",
      maxWindowEndTime: "14:14:21",
      remainingSeconds: 7200,
      completionTime: "11:15:21",
      status: "COMPLETED",
      result: "WIN",
      priceMovementPct: 0.92,
      cycleId: "CYC_24H_104"
    }
  ];
}

export const BTC_ZEC_MAPPING_DATA: BtcZecMappingRecord[] = [
  {
    id: "REC_BTC_01",
    pair: "BTCUSDT",
    timestamp: "2026-10-06 10:50:00",
    open: 64250.00,
    high: 64285.50,
    low: 64242.00,
    close: 64281.00,
    microPrice: 64250.25,
    calculationNumber: "CALC-BTC-00829",
    sequenceNumber: 1042,
    rr: "1:1",
    limitEntry: 64250.25,
    sl: 64244.25,
    target: 64256.25,
    status: "COMPLETED",
    result: "WIN",
    behaviorMatchScore: 100.0,
    compoundingStage: "$1.00 → $2.00 (1:1 Compounded)"
  },
  {
    id: "REC_ZEC_01",
    pair: "ZECUSDT",
    timestamp: "2026-10-06 10:50:01",
    open: 32.50,
    high: 32.85,
    low: 32.25,
    close: 32.80,
    microPrice: 32.50,
    calculationNumber: "CALC-ZEC-00135",
    sequenceNumber: 1042,
    rr: "1:1",
    limitEntry: 32.50,
    sl: 32.20,
    target: 32.80,
    status: "COMPLETED",
    result: "WIN",
    behaviorMatchScore: 99.2,
    compoundingStage: "$1.00 → $2.00 (1:1 Compounded)"
  },
  {
    id: "REC_BTC_02",
    pair: "BTCUSDT",
    timestamp: "2026-10-06 10:51:00",
    open: 64281.00,
    high: 64310.00,
    low: 64268.00,
    close: 64305.00,
    microPrice: 64268.25,
    calculationNumber: "CALC-BTC-00830",
    sequenceNumber: 1043,
    rr: "1:2",
    limitEntry: 64268.25,
    sl: 64262.25,
    target: 64280.25,
    status: "ACTIVE",
    result: "PENDING",
    behaviorMatchScore: 100.0,
    compoundingStage: "$2.00 → $4.00 (1:2 Compounding)"
  },
  {
    id: "REC_ZEC_02",
    pair: "ZECUSDT",
    timestamp: "2026-10-06 10:51:00",
    open: 32.80,
    high: 33.20,
    low: 32.65,
    close: 33.15,
    microPrice: 32.75,
    calculationNumber: "CALC-ZEC-00136",
    sequenceNumber: 1043,
    rr: "1:2",
    limitEntry: 32.75,
    sl: 32.45,
    target: 33.35,
    status: "ACTIVE",
    result: "PENDING",
    behaviorMatchScore: 98.7,
    compoundingStage: "$2.00 → $4.00 (1:2 Compounding)"
  }
];
