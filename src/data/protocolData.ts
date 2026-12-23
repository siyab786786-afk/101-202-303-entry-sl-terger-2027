export interface ProtocolSection {
  id: number;
  title: string;
  summary: string;
  subsections?: {
    subtitle?: string;
    content?: string[];
    rules?: string[];
    equations?: string[];
    forbidden?: string[];
    options?: string[];
    notes?: string;
  }[];
  notes?: string;
}

export const PROTOCOL_METADATA = {
  title: "SRBMPR 1-SECOND ALGORITHM EXECUTION PROTOCOL",
  shortTitle: "SRBMPR-EXEC-PROTOCOL",
  subtitle: "Complete Rule Set for 1-Second Data Processing, Micro 1:1 Detection, Entry, Stop-Loss, Target, Risk-Reward, and PnL",
  version: "1.0",
  date: "2026-10-05",
  status: "FROZEN PRINCIPLES — NUMERICAL RULES PENDING",
  audience: "Trading algorithm / execution engine / backtest engine",
  classification: "INSTITUTIONAL QUANTITATIVE PROTOCOL // STRICTLY CONFIDENTIAL",
  documentId: "SRBMPR-EXEC-2026-V1.0-REV48K",
  hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  corePrinciple: [
    "The algorithm must process 1-second raw OHLC data sequentially.",
    "It must never use future data for a past decision.",
    "It must never skip events.",
    "It must never stop at a UI limit."
  ]
};

export const PROTOCOL_SECTIONS: ProtocolSection[] = [
  {
    id: 1,
    title: "WHAT THE ALGORITHM MUST DO",
    summary: "Mandatory sequential per-second execution pipeline without sampling or truncation.",
    subsections: [
      {
        subtitle: "Sequential Per-Second Loop",
        content: [
          "The algorithm receives 1-second raw OHLC data. For every elapsed second without exception, it must execute the following 11-step pipeline in rigid sequence:"
        ],
        rules: [
          "1. Read the candle.",
          "2. Update the ZERO cycle state.",
          "3. Detect HIGH COMPLETE.",
          "4. Detect LOW COMPLETE.",
          "5. Detect MICRO 1:1 block.",
          "6. Generate entry package when rules allow.",
          "7. Apply stop-loss rule.",
          "8. Apply target rule.",
          "9. Calculate risk-reward.",
          "10. Calculate PnL.",
          "11. Record every event in the ledger."
        ]
      },
      {
        subtitle: "Dataset Integrity Constraint",
        content: [
          "The algorithm must process the COMPLETE dataset without downsampling, filtering, or display truncation.",
          "Benchmark requirement: If there are 48,440 candles, it must process all 48,440 sequentially.",
          "Strict prohibition: No sample. No 20-limit UI pagination clipping. No skipping under any market volatility regime."
        ]
      }
    ]
  },
  {
    id: 2,
    title: "INPUT DATA",
    summary: "Strict schema requirements, canonical metadata, and 7 cardinal data hygiene rules.",
    subsections: [
      {
        subtitle: "Required Ingestion Schema",
        content: [
          "Every row ingested must conform to the high-resolution tick/second format:"
        ],
        rules: [
          "timestamp (ISO-8601 UTC / epoch milliseconds)",
          "open (IEEE 754 float / high-precision decimal)",
          "high (IEEE 754 float / high-precision decimal)",
          "low (IEEE 754 float / high-precision decimal)",
          "close (IEEE 754 float / high-precision decimal)",
          "volume (if available; uint64/float)"
        ]
      },
      {
        subtitle: "Mandatory Ingestion Metadata Header",
        content: [
          "Source Name (Exchange / Direct Market Feed)",
          "Symbol (Canonical asset identifier)",
          "Contract Type (Cash / Spot / Perpetual / Delivery Future)",
          "Timeframe = 1 second (Fixed resolution)",
          "Timezone = UTC (Fixed for entire execution run)",
          "Data Start & Data End timestamps",
          "File Name & Cryptographic SHA-256 Hash of original raw file"
        ]
      },
      {
        subtitle: "The 7 Inflexible Data Rules",
        content: [
          "Any violation of these 7 rules triggers an immediate DATA_INTEGRITY_HALT:"
        ],
        rules: [
          "Rule 1: No interpolation (do not synthesize missing ticks).",
          "Rule 2: No compression (do not roll up into higher aggregations during processing).",
          "Rule 3: No silent fills (missing seconds must be explicitly flagged).",
          "Rule 4: No mixed sources (no cross-broker blending within one run).",
          "Rule 5: No look-ahead (zero access to t+1 when evaluating at t).",
          "Rule 6: No repainting (confirmed second historical state is permanently immutable).",
          "Rule 7: Forming vs confirmed candles must be strictly separate in memory."
        ]
      }
    ]
  },
  {
    id: 3,
    title: "ZERO CYCLE",
    summary: "Definition of ZERO as the primary behavioral cycle boundary and structural state machine.",
    subsections: [
      {
        subtitle: "Behavioral Cycle Trajectory",
        content: [
          "ZERO is the fundamental behavioral cycle boundary of the SRBMPR engine.",
          "The state machine executes the following unidirectional transition:",
          "ZERO → behavioral formation → sequence → entry → 1:1 container → exit/completion → ZERO reset"
        ]
      },
      {
        subtitle: "Mandatory Hierarchy Identifiers",
        content: [
          "The algorithm must assign and track relational identifiers across all ledger tables:"
        ],
        rules: [
          "zero_id (Canonical instance identifier of the ZERO boundary)",
          "cycle_id (Sequential cycle instance counter)",
          "sequence_id (Micro-sequence state identifier)",
          "parent_id (Parent behavioral container identifier)",
          "child_id (Nested micro structural child identifier)"
        ]
      },
      {
        subtitle: "Reset Preconditions & Invariants",
        content: [
          "ZERO reset occurs ONLY when the frozen cycle-completion condition is met.",
          "CRITICAL CONCEPTUAL CLARIFICATION:",
          "• ZERO is not a price target.",
          "• ZERO is not zero dollars ($0.00).",
          "• ZERO is a behavioral structural origin demarcating independent causal cycles."
        ]
      }
    ]
  },
  {
    id: 4,
    title: "HIGH COMPLETE → SHORT",
    summary: "Structural completion of a market high triggering a directional short entry package.",
    subsections: [
      {
        subtitle: "Condition Definition Status",
        content: [
          "When a HIGH is COMPLETE, the algorithm prepares a SHORT entry.",
          "HIGH COMPLETE definition: UNDEFINED / TO BE FROZEN",
          "Possible definitions (quant owner must choose and freeze exactly one in frozen_rules.yaml):"
        ],
        options: [
          "Option A: Local high followed by close below prior candle low.",
          "Option B: N-candle confirmation (strict consecutive lower highs/closes).",
          "Option C: Fixed percentage or minimum tick pullback from apex.",
          "Option D: Other frozen SRBMPR proprietary behavioral rule."
        ]
      },
      {
        subtitle: "Execution & Risk Specifications",
        content: [
          "Directional short parameter assignment:"
        ],
        rules: [
          "entry_direction = SHORT",
          "entry_price = UNDEFINED / TO BE FROZEN",
          "entry_time = Confirmation timestamp (NEVER backdated to high timestamp)",
          "stop_loss_price = Above the completed HIGH (exact offset = UNDEFINED / TO BE FROZEN)",
          "risk_distance = abs(entry_price - stop_loss_price)",
          "target_price = entry_price - risk_distance (Calculates pure 1:1 price RR)"
        ]
      }
    ]
  },
  {
    id: 5,
    title: "LOW COMPLETE → LONG",
    summary: "Structural completion of a market low triggering a directional long entry package.",
    subsections: [
      {
        subtitle: "Condition Definition Status",
        content: [
          "When a LOW is COMPLETE, the algorithm prepares a LONG entry.",
          "LOW COMPLETE definition: UNDEFINED / TO BE FROZEN"
        ]
      },
      {
        subtitle: "Execution & Risk Specifications",
        content: [
          "Directional long parameter assignment:"
        ],
        rules: [
          "entry_direction = LONG",
          "entry_price = UNDEFINED / TO BE FROZEN",
          "entry_time = Confirmation timestamp (NEVER backdated to low timestamp)",
          "stop_loss_price = Below the completed LOW (exact offset = UNDEFINED / TO BE FROZEN)",
          "risk_distance = abs(entry_price - stop_loss_price)",
          "target_price = entry_price + risk_distance (Calculates pure 1:1 price RR)"
        ]
      }
    ]
  },
  {
    id: 6,
    title: "MICRO 1:1 BLOCK",
    summary: "Nested micro-structural block detection (A → B → C → D) within active behavioral containers.",
    subsections: [
      {
        subtitle: "Four-Point Structural Anatomy",
        content: [
          "MICRO 1:1 = A → B → C → D",
          "A = Origin (pivot inception point)",
          "B = First structural movement (initial directional impulse)",
          "C = Counter / pullback movement (controlled retracement)",
          "D = Completion of micro 1:1 (extension matching structural parity)"
        ],
        rules: [
          "The algorithm must detect every micro 1:1 block inside the active larger container.",
          "Hierarchy Rule: Micro behavior stays nested inside the active 1:1. It must NEVER become an independent top-level cycle."
        ]
      },
      {
        subtitle: "Pending Numerical Parameters",
        content: [
          "The following numerical values remain pending quant calibration:"
        ],
        rules: [
          "micro_1_minus = UNDEFINED / TO BE FROZEN",
          "micro_2_minus = UNDEFINED / TO BE FROZEN",
          "micro_3_minus = UNDEFINED / TO BE FROZEN",
          "micro_confirmation_condition = UNDEFINED / TO BE FROZEN",
          "micro_activation_threshold = UNDEFINED / TO BE FROZEN"
        ]
      }
    ]
  },
  {
    id: 7,
    title: "ENTRY PACKAGE",
    summary: "Atomic order package specifications, causality rules, and zero-discretion invariants.",
    subsections: [
      {
        subtitle: "Package Atomicity",
        content: [
          "ONE CYCLE = ONE COMPLETE ORDER PACKAGE.",
          "The package must be emitted atomically containing all 7 parameters:",
          "1. entry_price  2. entry_time  3. direction  4. quantity  5. stop_loss_price  6. target_price  7. order_validity"
        ]
      },
      {
        subtitle: "Execution Rules",
        rules: [
          "Rule 1: ONE ENTRY PER CYCLE strictly enforced.",
          "Rule 2: Averaging down / Martingale sizing is STRICTLY FORBIDDEN.",
          "Rule 3: Discretionary manual or algorithmic re-entry is STRICTLY FORBIDDEN.",
          "Rule 4: Entry type = LIMIT order exclusively.",
          "Rule 5: Entry connected directly to active micro 1:1 container.",
          "Rule 6: Next entry connected to open of candle before 1:1 completion."
        ]
      },
      {
        subtitle: "The Cardinal Causal Rule",
        content: [
          "FORMATION_TIME ≤ CONFIRMATION_TIME ≤ ENTRY_TIME",
          "A pivot confirmed by future data cannot be treated as known at its original formation time.",
          "Entry must NEVER be backdated to the candle that formed the extreme."
        ],
        equations: [
          "t(formation) ≤ t(confirmation) ≤ t(entry)"
        ]
      }
    ]
  },
  {
    id: 8,
    title: "STOP-LOSS RULES",
    summary: "Pure SRBMPR behavioral anchor constraints and ban on legacy retail indicators.",
    subsections: [
      {
        subtitle: "Exclusive Stop-Loss Source",
        content: [
          "STOP-LOSS SOURCE: SRBMPR behavioral container / active 1:1 relationship ONLY.",
          "Categorically FORBIDDEN stop-loss mechanisms:"
        ],
        forbidden: [
          "Exponential Moving Averages (EMA)",
          "Relative Strength Index (RSI) / Stochastics",
          "Moving Average Convergence Divergence (MACD)",
          "Retail 'liquidity sweep' assumptions",
          "Arbitrary fixed percentage stops",
          "Arbitrary volatility multipliers (ATR)",
          "Validator-invented arbitrary 1R / 1.5R / 2R ratios"
        ]
      },
      {
        subtitle: "Micro Stop Structural Hierarchy",
        rules: [
          "micro_1_minus = UNDEFINED / TO BE FROZEN",
          "micro_2_minus = UNDEFINED / TO BE FROZEN",
          "micro_3_minus = UNDEFINED / TO BE FROZEN",
          "confirmation_condition = UNDEFINED / TO BE FROZEN",
          "activation_order = UNDEFINED / TO BE FROZEN",
          "Micro low cannot be used as stop before explicit confirmation.",
          "Stop must NEVER use a future micro low.",
          "Stop must NEVER move backwards (no expanding risk).",
          "Stop must NEVER be selected after observing trade results (zero ex-post rationalization)."
        ]
      }
    ]
  },
  {
    id: 9,
    title: "TARGET RULES",
    summary: "Behavioral parity price targets and strict causal forward-setting timing.",
    subsections: [
      {
        subtitle: "Exclusive Target Source",
        content: [
          "TARGET SOURCE: SRBMPR mechanism ONLY.",
          "Categorically FORBIDDEN target mechanisms:"
        ],
        forbidden: [
          "Indicator targets",
          "ATR multiple targets",
          "Conventional support / resistance levels",
          "Arbitrary percentage targets",
          "Validator-invented risk targets",
          "Cycle end price (Cycle end price is future information and is strictly illegal as a target)"
        ]
      },
      {
        subtitle: "Formula & Timing Constraints",
        equations: [
          "target_price = entry_price ± risk_distance",
          "LONG: target_price = entry_price + risk_distance (target above entry)",
          "SHORT: target_price = entry_price - risk_distance (target below entry)"
        ],
        rules: [
          "TARGET_SET_TIME: Set strictly before entry or at entry time, using only past verified data.",
          "Cycle end price is future information; it may NEVER be utilized as target."
        ]
      }
    ]
  },
  {
    id: 10,
    title: "RISK-REWARD",
    summary: "Clear segregation between structural positioning (1:1/1:2/1:3) and price/capital risk-reward.",
    subsections: [
      {
        subtitle: "Structural Position vs Risk-Reward Separation",
        content: [
          "1:1, 1:2, and 1:3 in SRBMPR terminology are STRUCTURAL POSITIONS within the behavioral mechanism.",
          "They are NOT conventional risk-reward ratios.",
          "Price 1:1 RR is calculated strictly as:"
        ],
        equations: [
          "initial_risk = abs(entry_price - stop_price)",
          "initial_reward = abs(target_price - entry_price)",
          "planned_rr = initial_reward / initial_risk",
          "For 1:1 price RR: initial_reward = initial_risk, planned_rr = 1.000"
        ]
      },
      {
        subtitle: "Capital 1:1 Allocation Standard",
        content: [
          "CAPITAL 1:1 IS A SEPARATE BALANCE-SHEET CONCEPT:",
          "Capital 1:1 = 50% risk + 50% active of updated available capital.",
          "It is NOT price RR.",
          "It must NEVER be commingled or confused with structural 1:1 / 1:2 / 1:3 positions."
        ]
      }
    ]
  },
  {
    id: 11,
    title: "PNL",
    summary: "Precise accounting formulas, cost friction deductions, and completeness conditions.",
    subsections: [
      {
        subtitle: "Gross & Net Mathematical Definitions",
        equations: [
          "gross_return = direction_sign * (exit_price - entry_price) * quantity",
          "net_return = gross_return - fee - slippage"
        ]
      },
      {
        subtitle: "Mandatory Input Completeness Gate",
        content: [
          "PnL is calculated ONLY when all 8 parameters exist and pass strict chronological validation:"
        ],
        rules: [
          "1. entry_price",
          "2. stop_price",
          "3. target_price",
          "4. quantity",
          "5. fee (exchange maker/taker friction)",
          "6. slippage (modeled or executed tick slippage)",
          "7. exit_price",
          "8. exit_time (where exit_time ≥ entry_time)"
        ],
        notes: "If ANY of these 8 items are missing: PNL_STATUS = NOT_CALCULABLE / INCOMPLETE. Calculation must halt."
      }
    ]
  },
  {
    id: 12,
    title: "EVENT DISPOSITION",
    summary: "Exhaustive event state classification and mathematical reconciliation denominator.",
    subsections: [
      {
        subtitle: "Exhaustive Six-State Taxonomy",
        content: [
          "Every qualifying candidate event receives exactly ONE mutually exclusive disposition:"
        ],
        rules: [
          "WIN — Target hit before stop-loss.",
          "LOSS — Stop hit before target (Note: EXPIRED cycles are classified as LOSS).",
          "EXIT — Mechanism structural exit without triggering conventional loss.",
          "SKIP — Frozen protocol rule explicitly prevents execution.",
          "AMBIGUOUS — 1-second OHLC bar contains both target and stop breach; sequence cannot be proven without sub-second ticks.",
          "INVALID — Data corrupt, missing tick, or integrity failure."
        ]
      },
      {
        subtitle: "Reconciliation Balance Equation",
        equations: [
          "TOTAL_QUALIFYING = WIN + LOSS + EXIT + SKIP + AMBIGUOUS + INVALID"
        ],
        notes: "If the sum of dispositions does not reconcile identically to TOTAL_QUALIFYING, the execution ledger is classified as INCOMPLETE and rejected."
      }
    ]
  },
  {
    id: 13,
    title: "LOOK-AHEAD AUDIT",
    summary: "Causal information barrier and 8 explicit criminal offenses against quantitative validity.",
    subsections: [
      {
        subtitle: "Core Information Inequality",
        equations: [
          "data_timestamp_used ≤ decision_timestamp"
        ]
      },
      {
        subtitle: "The 8 Strictly Forbidden Look-Ahead Violations",
        forbidden: [
          "1. Using future high price for past entry decision.",
          "2. Using future low price for past entry decision.",
          "3. Using future close price for past entry decision.",
          "4. Using future pivot confirmation retroactively for current structure.",
          "5. Using future cycle completion state to validate current cycle.",
          "6. Using future target touch to trigger retroactive order activation.",
          "7. Using future MFE (Max Favorable) / MAE (Max Adverse) to optimize entry/stop.",
          "8. Outcome-based trade selection or filtering based on ex-post PnL."
        ]
      }
    ]
  },
  {
    id: 14,
    title: "OUTPUT FILES",
    summary: "The 17 mandatory audit CSV ledgers and canonical column requirements.",
    subsections: [
      {
        subtitle: "The 17 Mandatory Ledger Specifications",
        content: [
          "The algorithm must produce exactly 17 CSV files upon completion of any run:"
        ],
        rules: [
          "01_raw_ohlcv.csv — Exact 1-second normalized feed with SHA-256 hash stamp.",
          "02_zero_ledger.csv — Record of all ZERO boundary state transitions and resets.",
          "03_high_low_cycles.csv — Validated HIGH COMPLETE and LOW COMPLETE structural events.",
          "04_sequence_events.csv — Sequential state transitions within active cycles.",
          "05_parent_child_ledger.csv — Relational container hierarchy and nesting mappings.",
          "06_entry_ledger.csv — Exact limit order generation records with causal timestamps.",
          "07_stop_loss_ledger.csv — Active, moved, and triggered stop-loss price records.",
          "08_target_ledger.csv — Parity target orders and timestamp tracking.",
          "09_trade_ledger.csv — Matched round-trip execution records.",
          "10_skipped_cycle_ledger.csv — Documented reasons for frozen rule execution skips.",
          "11_risk_reward_measurement.csv — Ex-ante planned vs ex-post realized price RR.",
          "12_fees.csv — Granular per-trade commission and exchange fee ledger.",
          "13_slippage.csv — Adverse execution slippage delta per fill.",
          "14_pnl_ledger.csv — Gross, net, and cumulative PnL reconciliation.",
          "15_lookahead_audit.csv — Automated causal validation audit logs.",
          "16_replay_results.csv — Full deterministic backtest trajectory.",
          "17_validation_balance_table.csv — Denominator check: WIN + LOSS + EXIT + SKIP + AMBIGUOUS + INVALID."
        ]
      },
      {
        subtitle: "Mandatory Universal Columns in Every Ledger",
        content: [
          "Every single file must include these 8 fields as leading columns:"
        ],
        rules: [
          "event_id",
          "timestamp_utc",
          "symbol",
          "timezone (UTC)",
          "parent_id",
          "child_id",
          "sequence_state",
          "validation_status"
        ]
      }
    ]
  },
  {
    id: 15,
    title: "PRE-FLIGHT GATE",
    summary: "10-point gatekeeper protocol. Execution is strictly blocked until frozen_rules.yaml is certified.",
    subsections: [
      {
        subtitle: "The 10 Gate Conditions",
        content: [
          "The algorithm may run replay or live execution ONLY IF all 10 pre-flight gates evaluate to TRUE:"
        ],
        rules: [
          "Gate 1: frozen_rules.yaml exists in root config directory.",
          "Gate 2: All numerical rules FROZEN (zero pending undefined parameters).",
          "Gate 3: Raw data SHA-256 hash verified against upstream manifest.",
          "Gate 4: Source identity complete and verified.",
          "Gate 5: Timezone fixed to UTC across all ingest feeds.",
          "Gate 6: Entry rule frozen.",
          "Gate 7: Micro stop rule frozen.",
          "Gate 8: Target rule frozen.",
          "Gate 9: Cycle completion frozen.",
          "Gate 10: Reset rule frozen."
        ]
      },
      {
        subtitle: "Current Official Gate Status",
        content: [
          "CURRENT_PRE_FLIGHT_RESULT: BLOCKED — NUMERICAL_MECHANISM_RULES_NOT_FROZEN",
          "Notice to Quantitative Engineering Desk:",
          "Execution engine is safely in lockdown. Numerical parameters must be certified in frozen_rules.yaml before replay is permitted."
        ]
      }
    ]
  },
  {
    id: 16,
    title: "FINAL LAW",
    summary: "The institutional foundational axioms and the ultimate quantitative governance challenge.",
    subsections: [
      {
        subtitle: "The 7 Invariants of Truth",
        rules: [
          "No raw data, no validation.",
          "No frozen numerical rule, no replay.",
          "No confirmed stop, no stop-loss.",
          "No pre-defined target, no target.",
          "No fees/slippage, no PnL.",
          "No replay, no validation.",
          "No execution evidence, no execution claim."
        ]
      },
      {
        subtitle: "The Core Governance Question",
        content: [
          "WHO VALIDATES THE VALIDATOR?",
          "The system is mathematically closed. Determinism, causal immutability, and 17 ledger reconciliations validate the validator."
        ]
      }
    ]
  }
];

export interface LedgerMetadata {
  id: string;
  name: string;
  fileName: string;
  description: string;
  columns: string[];
  sampleRow: Record<string, string | number | boolean>;
}

export const MANDATORY_LEDGERS: LedgerMetadata[] = [
  {
    id: "01",
    name: "Raw 1-Second OHLCV",
    fileName: "01_raw_ohlcv.csv",
    description: "Exact 1-second uncompressed market feed with SHA-256 hash verification.",
    columns: ["event_id", "timestamp_utc", "symbol", "timezone", "open", "high", "low", "close", "volume", "raw_hash"],
    sampleRow: {
      event_id: "RAW_00000001",
      timestamp_utc: "2026-10-05T08:00:00.000Z",
      symbol: "BTC-USDT-PERP",
      timezone: "UTC",
      open: 64250.25,
      high: 64251.50,
      low: 64249.75,
      close: 64251.00,
      volume: 14.825,
      raw_hash: "a4f8...b12"
    }
  },
  {
    id: "02",
    name: "ZERO State Ledger",
    fileName: "02_zero_ledger.csv",
    description: "Tracks ZERO behavioral cycle boundaries, transitions, and resets.",
    columns: ["event_id", "timestamp_utc", "symbol", "zero_id", "cycle_id", "sequence_state", "validation_status"],
    sampleRow: {
      event_id: "ZRO_00000042",
      timestamp_utc: "2026-10-05T08:00:14.000Z",
      symbol: "BTC-USDT-PERP",
      zero_id: "Z_20261005_004",
      cycle_id: "CYC_104",
      sequence_state: "CYCLE_OPEN",
      validation_status: "VERIFIED_VALID"
    }
  },
  {
    id: "03",
    name: "High/Low Cycles Ledger",
    fileName: "03_high_low_cycles.csv",
    description: "Validated HIGH COMPLETE and LOW COMPLETE structural inflection points.",
    columns: ["event_id", "timestamp_utc", "symbol", "parent_id", "type", "pivot_price", "formation_time", "confirmation_time", "validation_status"],
    sampleRow: {
      event_id: "HLC_00000118",
      timestamp_utc: "2026-10-05T08:00:23.000Z",
      symbol: "BTC-USDT-PERP",
      parent_id: "CYC_104",
      type: "HIGH_COMPLETE",
      pivot_price: 64285.50,
      formation_time: "2026-10-05T08:00:20.000Z",
      confirmation_time: "2026-10-05T08:00:23.000Z",
      validation_status: "CAUSAL_VALID"
    }
  },
  {
    id: "04",
    name: "Sequence Events Ledger",
    fileName: "04_sequence_events.csv",
    description: "Sequential state machine ticks within active micro/macro containers.",
    columns: ["event_id", "timestamp_utc", "sequence_id", "cycle_id", "state_from", "state_to", "validation_status"],
    sampleRow: {
      event_id: "SEQ_00000840",
      timestamp_utc: "2026-10-05T08:00:24.000Z",
      sequence_id: "SEQ_840",
      cycle_id: "CYC_104",
      state_from: "HIGH_CONFIRMED",
      state_to: "PACKAGE_EMITTING",
      validation_status: "VALID"
    }
  },
  {
    id: "05",
    name: "Parent/Child Hierarchy",
    fileName: "05_parent_child_ledger.csv",
    description: "Relational mapping of micro 1:1 nested blocks inside parent 1:1 containers.",
    columns: ["event_id", "timestamp_utc", "parent_id", "child_id", "level", "parity_ratio", "validation_status"],
    sampleRow: {
      event_id: "REL_00000031",
      timestamp_utc: "2026-10-05T08:00:25.000Z",
      parent_id: "CTR_MACRO_104",
      child_id: "CTR_MICRO_012",
      level: "MICRO_SUB",
      parity_ratio: 1.0,
      validation_status: "NESTED_VALID"
    }
  },
  {
    id: "06",
    name: "Entry Order Package Ledger",
    fileName: "06_entry_ledger.csv",
    description: "Atomic order generation records: limit price, quantity, direction, timestamps.",
    columns: ["event_id", "timestamp_utc", "direction", "order_type", "entry_price", "quantity", "formation_t", "confirm_t", "entry_t", "validation_status"],
    sampleRow: {
      event_id: "ENT_00000078",
      timestamp_utc: "2026-10-05T08:00:26.000Z",
      direction: "SHORT",
      order_type: "LIMIT",
      entry_price: 64281.00,
      quantity: 1.5,
      formation_t: "08:00:20Z",
      confirm_t: "08:00:23Z",
      entry_t: "08:00:26Z",
      validation_status: "PASS_CAUSAL_GATE"
    }
  },
  {
    id: "07",
    name: "Stop-Loss Ledger",
    fileName: "07_stop_loss_ledger.csv",
    description: "Structural stop-loss prices tied purely to SRBMPR behavioral pivots.",
    columns: ["event_id", "timestamp_utc", "trade_id", "stop_loss_price", "anchor_pivot_price", "offset_ticks", "direction", "validation_status"],
    sampleRow: {
      event_id: "STP_00000078",
      timestamp_utc: "2026-10-05T08:00:26.000Z",
      trade_id: "TRD_0078",
      stop_loss_price: 64287.00,
      anchor_pivot_price: 64285.50,
      offset_ticks: 6,
      direction: "SHORT",
      validation_status: "BEHAVIORAL_ANCHOR_VERIFIED"
    }
  },
  {
    id: "08",
    name: "Target Ledger",
    fileName: "08_target_ledger.csv",
    description: "Pre-defined parity target orders calculated via risk_distance parity.",
    columns: ["event_id", "timestamp_utc", "trade_id", "target_price", "risk_distance", "planned_rr", "validation_status"],
    sampleRow: {
      event_id: "TGT_00000078",
      timestamp_utc: "2026-10-05T08:00:26.000Z",
      trade_id: "TRD_0078",
      target_price: 64275.00,
      risk_distance: 6.00,
      planned_rr: 1.00,
      validation_status: "PRE_SET_CAUSAL_PASS"
    }
  },
  {
    id: "09",
    name: "Trade Ledger (Fills)",
    fileName: "09_trade_ledger.csv",
    description: "Matched round-trip executions with deterministic lifecycle entries and exits.",
    columns: ["event_id", "trade_id", "entry_time", "entry_price", "exit_time", "exit_price", "disposition", "validation_status"],
    sampleRow: {
      event_id: "TRD_00000078",
      trade_id: "TRD_0078",
      entry_time: "2026-10-05T08:00:26.000Z",
      entry_price: 64281.00,
      exit_time: "2026-10-05T08:01:04.000Z",
      exit_price: 64275.00,
      disposition: "WIN",
      validation_status: "VERIFIED"
    }
  },
  {
    id: "10",
    name: "Skipped Cycle Ledger",
    fileName: "10_skipped_cycle_ledger.csv",
    description: "Documented events bypassed due to frozen rules, spread threshold, or ambiguity.",
    columns: ["event_id", "timestamp_utc", "cycle_id", "skip_rule_code", "reason_description", "validation_status"],
    sampleRow: {
      event_id: "SKP_00000012",
      timestamp_utc: "2026-10-05T08:04:11.000Z",
      cycle_id: "CYC_109",
      skip_rule_code: "RULE_MICRO_PARITY_UNCONFIRMED",
      reason_description: "Pullback exceeded C threshold before micro D completion",
      validation_status: "AUDITED_SKIP"
    }
  },
  {
    id: "11",
    name: "Risk-Reward Measurement",
    fileName: "11_risk_reward_measurement.csv",
    description: "Ex-ante planned price RR (strictly 1.0) vs ex-post realized price/capital metrics.",
    columns: ["event_id", "trade_id", "initial_risk", "initial_reward", "planned_rr", "realized_rr", "capital_risk_pct", "validation_status"],
    sampleRow: {
      event_id: "RRM_00000078",
      trade_id: "TRD_0078",
      initial_risk: 6.00,
      initial_reward: 6.00,
      planned_rr: 1.00,
      realized_rr: 1.00,
      capital_risk_pct: 0.50,
      validation_status: "RR_INTEGRITY_CHECKED"
    }
  },
  {
    id: "12",
    name: "Fee Ledger",
    fileName: "12_fees.csv",
    description: "Exchange maker/taker fees, transaction costs, and protocol funding drag.",
    columns: ["event_id", "trade_id", "entry_fee_usd", "exit_fee_usd", "total_fee_usd", "fee_rate_bps", "validation_status"],
    sampleRow: {
      event_id: "FEE_00000078",
      trade_id: "TRD_0078",
      entry_fee_usd: 1.92,
      exit_fee_usd: 1.92,
      total_fee_usd: 3.84,
      fee_rate_bps: 2.0,
      validation_status: "RECONCILED"
    }
  },
  {
    id: "13",
    name: "Slippage Ledger",
    fileName: "13_slippage.csv",
    description: "Modeled vs executed slippage metrics per limit/stop fill.",
    columns: ["event_id", "trade_id", "intended_price", "executed_price", "slippage_pts", "slippage_cost_usd", "validation_status"],
    sampleRow: {
      event_id: "SLP_00000078",
      trade_id: "TRD_0078",
      intended_price: 64275.00,
      executed_price: 64275.00,
      slippage_pts: 0.00,
      slippage_cost_usd: 0.00,
      validation_status: "ZERO_SLIPPAGE_LIMIT_PASS"
    }
  },
  {
    id: "14",
    name: "PnL Reconciliation Ledger",
    fileName: "14_pnl_ledger.csv",
    description: "Gross return, fee/slippage deduction, and net PnL with completeness gate.",
    columns: ["event_id", "trade_id", "gross_return_usd", "fee_usd", "slippage_usd", "net_return_usd", "cumulative_net_usd", "pnl_status"],
    sampleRow: {
      event_id: "PNL_00000078",
      trade_id: "TRD_0078",
      gross_return_usd: 9.00,
      fee_usd: 3.84,
      slippage_usd: 0.00,
      net_return_usd: 5.16,
      cumulative_net_usd: 248.50,
      pnl_status: "CALCULATED_COMPLETE"
    }
  },
  {
    id: "15",
    name: "Look-Ahead Audit Ledger",
    fileName: "15_lookahead_audit.csv",
    description: "Automated mathematical barrier proofs verifying data_timestamp <= decision_timestamp.",
    columns: ["event_id", "decision_id", "decision_t", "latest_candle_t", "delta_ms", "lookahead_detected", "validation_status"],
    sampleRow: {
      event_id: "AUD_00004840",
      decision_id: "DEC_ENT_0078",
      decision_t: "2026-10-05T08:00:26.000Z",
      latest_candle_t: "2026-10-05T08:00:26.000Z",
      delta_ms: 0,
      lookahead_detected: false,
      validation_status: "CAUSALLY_PURE"
    }
  },
  {
    id: "16",
    name: "Replay Trajectory Results",
    fileName: "16_replay_results.csv",
    description: "Full tick-by-tick deterministic state trajectory and equity curve.",
    columns: ["event_id", "candle_idx", "timestamp_utc", "active_cycles", "in_market_position", "unrealized_pnl", "realized_pnl", "validation_status"],
    sampleRow: {
      event_id: "RPL_00048440",
      candle_idx: 48440,
      timestamp_utc: "2026-10-05T21:27:20.000Z",
      active_cycles: 0,
      in_market_position: "FLAT",
      unrealized_pnl: 0.00,
      realized_pnl: 1842.10,
      validation_status: "FULL_48440_PROCESSED"
    }
  },
  {
    id: "17",
    name: "Validation Balance Table",
    fileName: "17_validation_balance_table.csv",
    description: "Denominator reconciliation: WIN + LOSS + EXIT + SKIP + AMBIGUOUS + INVALID.",
    columns: ["event_id", "total_qualifying", "wins", "losses", "exits", "skips", "ambiguous", "invalid", "reconciliation_delta", "ledger_status"],
    sampleRow: {
      event_id: "BAL_FINAL_01",
      total_qualifying: 142,
      wins: 84,
      losses: 46,
      exits: 4,
      skips: 8,
      ambiguous: 0,
      invalid: 0,
      reconciliation_delta: 0,
      ledger_status: "PERFECTLY_RECONCILED"
    }
  }
];

export interface PreFlightGateItem {
  id: number;
  name: string;
  description: string;
  requiredFor: string;
  isFrozen: boolean;
  codeSnippet: string;
}

export const INITIAL_PRE_FLIGHT_GATES: PreFlightGateItem[] = [
  {
    id: 1,
    name: "frozen_rules.yaml Exists",
    description: "A cryptographic or versioned YAML config file must be present in root directory.",
    requiredFor: "System Boot",
    isFrozen: false,
    codeSnippet: "config/frozen_rules.yaml"
  },
  {
    id: 2,
    name: "All Numerical Rules Frozen",
    description: "No parameter may evaluate to UNDEFINED or PENDING at runtime.",
    requiredFor: "Execution Engine",
    isFrozen: false,
    codeSnippet: "numerical_integrity: FROZEN"
  },
  {
    id: 3,
    name: "Raw Data SHA-256 Hash Verified",
    description: "Cryptographic hash of the 1-second raw dataset matches input manifest.",
    requiredFor: "Data Ingestion",
    isFrozen: true,
    codeSnippet: "sha256: e3b0c44298fc1c149afbf4c8..."
  },
  {
    id: 4,
    name: "Source Identity Complete",
    description: "Verified institutional feed, symbol, and contract specification.",
    requiredFor: "Data Ingestion",
    isFrozen: true,
    codeSnippet: "source: DIRECT_EXCHANGE_TICK"
  },
  {
    id: 5,
    name: "Timezone Fixed to UTC",
    description: "All internal clocks, timestamps, and order books normalized to UTC.",
    requiredFor: "Chronology",
    isFrozen: true,
    codeSnippet: "timezone: UTC_EXACT"
  },
  {
    id: 6,
    name: "Entry Rule Frozen",
    description: "Exact limit pricing logic and post-confirmation entry trigger defined.",
    requiredFor: "Order Generation",
    isFrozen: false,
    codeSnippet: "entry_rule: TO_BE_FROZEN"
  },
  {
    id: 7,
    name: "Micro Stop Rule Frozen",
    description: "Exact micro_1_minus, 2_minus, 3_minus thresholds and tick offsets fixed.",
    requiredFor: "Risk Management",
    isFrozen: false,
    codeSnippet: "stop_offset: TO_BE_FROZEN"
  },
  {
    id: 8,
    name: "Target Rule Frozen",
    description: "Strict 1:1 price parity calculation formula anchored before order entry.",
    requiredFor: "Risk Management",
    isFrozen: true,
    codeSnippet: "target_rule: 1_TO_1_PRICE_PARITY"
  },
  {
    id: 9,
    name: "Cycle Completion Frozen",
    description: "Exact deterministic structural boundary defining container completion.",
    requiredFor: "Cycle State Machine",
    isFrozen: false,
    codeSnippet: "completion_trigger: TO_BE_FROZEN"
  },
  {
    id: 10,
    name: "Reset Rule Frozen",
    description: "Formal specification for wiping cycle state and returning to pure ZERO.",
    requiredFor: "ZERO State Machine",
    isFrozen: false,
    codeSnippet: "reset_rule: TO_BE_FROZEN"
  }
];
