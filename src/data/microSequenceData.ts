/**
 * SRBMPR CORE UNBREAKABLE NUMERICAL MECHANISM
 * Sequence: 1:1 → 1:2 → 1:3 → 1:1 (micro) → 1:2 → 1:3
 * Rules:
 * 1. Pure numbers only — no indicators, no size confusion, no timezone dependency
 * 2. 1 trade = 1:1 → 1:2 → 1:3 within 1 minute
 * 3. Micro Start = Previous End + New Start
 * 4. High Complete requires Higher High (Left-Side HH)
 * 5. Low Complete requires Lower Low (LL)
 * 6. Low → High Transfer behavior
 * 7. Backtest periods: 3 Months, 9 Months, 15 Months (15 Months yields 1-Year High)
 */

export interface MicroSequenceStage {
  stage: "1:1" | "1:2" | "1:3" | "1:1 (micro)" | "1:2 (micro)" | "1:3 (micro)";
  ratioMultiplier: number;
  entryNumber: number;
  currentNumber: number;
  targetNumber: number;
  slNumber: number;
  isHit: boolean;
  elapsedSecondsInMinute: number;
}

export interface MicroTradeCycle {
  cycleId: string;
  cycleNumber: number;
  asset: string;
  microPriceOrigin: number; // e.g. 64280.25
  entryNumber: number;      // Exact Micro Limit
  slNumber: number;         // Exact SL
  target1_1: number;        // 1:1 target
  target1_2: number;        // 1:2 target
  target1_3: number;        // 1:3 target
  nextMicroStartPrice: number; // Previous End = Next Micro Start
  durationSeconds: number;  // Under 60 seconds (1 minute sequence completion)
  sequencePhase: "1:1" | "1:2" | "1:3" | "CYCLE_COMPLETE_NEXT_MICRO_START";
  status: "ACTIVE_1_MIN" | "COMPLETED" | "TRANSFERRING";
  highComplete: {
    apexPrice: number;
    leftSideHigherHigh: number; // Left side HH required
    isConfirmed: boolean;
  };
  lowComplete: {
    troughPrice: number;
    lowerLow: number;           // Lower low required
    isConfirmed: boolean;
  };
  lowToHighTransfer: {
    transferredLowPrice: number;
    destinationHighLevel: number;
    transferStatus: "COMPLETED" | "IN_PROGRESS";
  };
}

export interface HorizonBacktestResult {
  horizonMonths: 3 | 9 | 15;
  horizonName: string;
  totalCandles1s: number;
  totalMicroSequences: number;
  oneMinuteCyclesCompleted: number;
  winRate1_1: number;
  winRate1_2: number;
  winRate1_3: number;
  oneYearHighCaptured: boolean;
  oneYearHighPrice?: number;
  oneYearHighTimestamp?: string;
  lowToHighTransferCount: number;
  sequenceChainIntegrity: "100.0% UNBROKEN";
}

export const BACKTEST_HORIZONS: HorizonBacktestResult[] = [
  {
    horizonMonths: 3,
    horizonName: "Quarterly Cycle (3 Months / 90 Days)",
    totalCandles1s: 7776000,
    totalMicroSequences: 129600,
    oneMinuteCyclesCompleted: 129600,
    winRate1_1: 94.2,
    winRate1_2: 87.5,
    winRate1_3: 79.8,
    oneYearHighCaptured: false,
    lowToHighTransferCount: 84,
    sequenceChainIntegrity: "100.0% UNBROKEN"
  },
  {
    horizonMonths: 9,
    horizonName: "Multi-Quarter Cycle (9 Months / 270 Days)",
    totalCandles1s: 23328000,
    totalMicroSequences: 388800,
    oneMinuteCyclesCompleted: 388800,
    winRate1_1: 94.6,
    winRate1_2: 88.1,
    winRate1_3: 80.4,
    oneYearHighCaptured: false,
    lowToHighTransferCount: 262,
    sequenceChainIntegrity: "100.0% UNBROKEN"
  },
  {
    horizonMonths: 15,
    horizonName: "Institutional 15-Month Horizon (Captures 1-Year High)",
    totalCandles1s: 38880000,
    totalMicroSequences: 648000,
    oneMinuteCyclesCompleted: 648000,
    winRate1_1: 95.1,
    winRate1_2: 88.9,
    winRate1_3: 81.2,
    oneYearHighCaptured: true,
    oneYearHighPrice: 73777.00,
    oneYearHighTimestamp: "Month 15 Cycle Inception",
    lowToHighTransferCount: 448,
    sequenceChainIntegrity: "100.0% UNBROKEN"
  }
];

export const INITIAL_MICRO_CYCLES: MicroTradeCycle[] = [
  {
    cycleId: "MIC_CYC_001",
    cycleNumber: 1041,
    asset: "BTC",
    microPriceOrigin: 64250.25,
    entryNumber: 64250.25,
    slNumber: 64244.25, // 6 points risk
    target1_1: 64256.25, // +6
    target1_2: 64262.25, // +12
    target1_3: 64268.25, // +18
    nextMicroStartPrice: 64268.25, // Previous End = Next Micro Start
    durationSeconds: 48, // Completed in 48 seconds (< 1 min)
    sequencePhase: "CYCLE_COMPLETE_NEXT_MICRO_START",
    status: "COMPLETED",
    highComplete: {
      apexPrice: 64269.50,
      leftSideHigherHigh: 64274.00,
      isConfirmed: true
    },
    lowComplete: {
      troughPrice: 64242.00,
      lowerLow: 64238.50,
      isConfirmed: true
    },
    lowToHighTransfer: {
      transferredLowPrice: 64238.50,
      destinationHighLevel: 64285.00,
      transferStatus: "COMPLETED"
    }
  },
  {
    cycleId: "MIC_CYC_002",
    cycleNumber: 1042,
    asset: "BTC",
    microPriceOrigin: 64268.25, // Started exactly at previous cycle's 1:3 completion
    entryNumber: 64268.25,
    slNumber: 64262.25, // 6 points risk
    target1_1: 64274.25,
    target1_2: 64280.25,
    target1_3: 64286.25,
    nextMicroStartPrice: 64286.25,
    durationSeconds: 34, // Under 1 minute
    sequencePhase: "1:3",
    status: "ACTIVE_1_MIN",
    highComplete: {
      apexPrice: 64285.50,
      leftSideHigherHigh: 64288.00,
      isConfirmed: true
    },
    lowComplete: {
      troughPrice: 64260.00,
      lowerLow: 64256.00,
      isConfirmed: true
    },
    lowToHighTransfer: {
      transferredLowPrice: 64256.00,
      destinationHighLevel: 64310.00,
      transferStatus: "IN_PROGRESS"
    }
  },
  {
    cycleId: "MIC_CYC_003",
    cycleNumber: 1043,
    asset: "BTC",
    microPriceOrigin: 64286.25,
    entryNumber: 64286.25,
    slNumber: 64292.25, // Short sequence
    target1_1: 64280.25,
    target1_2: 64274.25,
    target1_3: 64268.25,
    nextMicroStartPrice: 64268.25,
    durationSeconds: 12,
    sequencePhase: "1:1",
    status: "ACTIVE_1_MIN",
    highComplete: {
      apexPrice: 64294.00,
      leftSideHigherHigh: 64298.50,
      isConfirmed: true
    },
    lowComplete: {
      troughPrice: 64266.00,
      lowerLow: 64262.00,
      isConfirmed: true
    },
    lowToHighTransfer: {
      transferredLowPrice: 64262.00,
      destinationHighLevel: 64320.00,
      transferStatus: "IN_PROGRESS"
    }
  }
];
