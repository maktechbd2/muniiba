import {
  EARNINGS_COPY,
  EARNINGS_PERIODS,
  EARNINGS_RULES,
} from "./earnings-constants";

export type EarningsPeriod = (typeof EARNINGS_PERIODS)[number];

export interface EarningsBalances {
  readonly totalSalesMinor: number;
  readonly totalCommissionMinor: number;
  readonly commissionPercent: number;
  readonly availableMinor: number;
  readonly withdrawnMinor: number;
  readonly pendingMinor: number;
}

export interface ChartMonth {
  readonly month: string;
  readonly year: number;
  readonly revenue: number;
  readonly commission: number;
}

export interface PaymentRecord {
  readonly id: string;
  readonly dateIso: string;
  readonly type: string;
  readonly accountType: string;
  readonly accountNumber: string;
  readonly amountMinor: number;
  readonly status: string;
}

export const DEMO_BALANCES: EarningsBalances = {
  totalSalesMinor: 125_000,
  totalCommissionMinor: 6_250,
  commissionPercent: 10,
  availableMinor: 18_000,
  withdrawnMinor: 100_750,
  pendingMinor: 100_750,
};

export const DEMO_PAYOUT = {
  type: "Withdrawal",
  accountType: "Stripe",
  accountNumber: "(406) 555-0199",
  status: "Pending",
} as const;

const THIS_YEAR_REVENUE = [
  429_100, 327_400, 318_800, 465_900, 590_000, 556_400, 467_900, 295_200,
  261_500, 355_900, 374_900, 267_200,
] as const;

const THIS_YEAR_COMMISSION = [
  233_700, 348_900, 368_400, 279_400, 560_000, 600_300, 676_300, 585_600,
  744_400, 669_300, 450_100, 460_800,
] as const;

export const CHART_MONTH_X = [
  79.5, 209.6, 341.2, 472.8, 605.4, 736.9, 867.5, 1000.1, 1132.7, 1263.8,
  1394.9, 1527,
] as const;

export const THIS_YEAR_MARKER_Y = {
  revenue: [
    346.49, 380.56, 382.49, 332.77, 275, 305.18, 334.34, 391.21, 402.12, 369.34,
    365.39, 400.34,
  ],
  commission: [
    411.22, 372.33, 366.96, 396.48, 340, 287.99, 264.4, 294.52, 241.3, 268.88,
    341.47, 335.95,
  ],
} as const;

const LAST_YEAR_REVENUE = [
  310_000, 280_000, 340_000, 360_000, 410_000, 390_000, 370_000, 300_000,
  260_000, 330_000, 290_000, 270_000,
] as const;

const LAST_YEAR_COMMISSION = [
  180_000, 210_000, 240_000, 220_000, 280_000, 310_000, 290_000, 260_000,
  340_000, 300_000, 250_000, 270_000,
] as const;

export const YEAR_SERIES = {
  thisYear: {
    year: EARNINGS_RULES.DEMO_YEAR,
    revenue: THIS_YEAR_REVENUE,
    commission: THIS_YEAR_COMMISSION,
  },
  lastYear: {
    year: EARNINGS_RULES.DEMO_YEAR - EARNINGS_RULES.LAST_YEAR_OFFSET,
    revenue: LAST_YEAR_REVENUE,
    commission: LAST_YEAR_COMMISSION,
  },
} as const;

export const PERIOD_OPTIONS = [
  { value: "thisYear", label: EARNINGS_COPY.THIS_YEAR },
  { value: "lastYear", label: EARNINGS_COPY.LAST_YEAR },
] as const;

type DemoPaymentRow = readonly [dateIso: string, accountNumber: string];

const DEMO_PAYMENT_ROWS: readonly DemoPaymentRow[] = [
  ["2025-07-05", "(702) 555-0122"],
  ["2025-07-07", "(406) 555-0120"],
  ["2025-07-08", "(205) 555-0100"],
  ["2025-07-09", "(229) 555-0109"],
  ["2025-07-10", "(319) 555-0115"],
  ["2025-07-12", "(217) 555-0113"],
  ["2025-07-14", "(512) 555-0144"],
  ["2025-07-16", "(617) 555-0188"],
];

export const DEMO_PAYMENTS: readonly PaymentRecord[] = DEMO_PAYMENT_ROWS.map(
  ([dateIso, accountNumber], index) => ({
    id: `pay-${index + EARNINGS_RULES.PAGE_STEP}`,
    dateIso,
    type: DEMO_PAYOUT.type,
    accountType: DEMO_PAYOUT.accountType,
    accountNumber,
    amountMinor: 125_000,
    status: "Approved",
  })
);
