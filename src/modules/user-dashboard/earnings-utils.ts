import { DASHBOARD_FORMAT, DASHBOARD_RULES } from "./constants";
import {
  EARNINGS_COPY,
  EARNINGS_MONTHS,
  EARNINGS_PERIODS,
  EARNINGS_RULES,
} from "./earnings-constants";
import {
  YEAR_SERIES,
  type ChartMonth,
  type EarningsPeriod,
  type PaymentRecord,
} from "./earnings-data";
import { formatMoney, toMinorUnits } from "@/shared/utils/money";

const {
  FIRST_PAGE,
  PAGE_SIZE,
  PAGE_STEP,
  AXIS_STEP_MINOR,
  AXIS_TICK_COUNT,
  CHART_WIDTH,
  CHART_HEIGHT,
  CHART_PAD_X,
  CHART_PAD_Y,
  SMOOTH_DIVISOR,
  PERCENT_SCALE,
  AMOUNT_PATTERN,
  MONTH_COUNT,
} = EARNINGS_RULES;
const ZERO = DASHBOARD_RULES.EMPTY_COUNT;

const DATE_FORMATTER = new Intl.DateTimeFormat(DASHBOARD_FORMAT.LOCALE, {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: DASHBOARD_FORMAT.TIME_ZONE,
});

export interface PaymentPageResult {
  readonly items: readonly PaymentRecord[];
  readonly page: number;
  readonly hasPrevious: boolean;
  readonly hasNext: boolean;
  readonly summary: string;
}

export interface ChartPoint {
  readonly x: number;
  readonly y: number;
}

export interface ChartAxis {
  readonly max: number;
  readonly ticks: readonly number[];
}

export function formatEarningsMoney(amountMinor: number): string {
  return formatMoney(amountMinor, {
    currency: DASHBOARD_FORMAT.CURRENCY,
    locale: DASHBOARD_FORMAT.LOCALE,
    showDecimals: true,
  });
}

export function formatChartAxisMoney(amountMinor: number): string {
  return `$${Math.round(amountMinor / 100)}`;
}

export function formatChartTooltipMoney(amountMinor: number): string {
  return `$${(amountMinor / 100).toFixed(2)}`;
}

export function formatPaymentDate(isoDate: string): string {
  return DATE_FORMATTER.format(new Date(isoDate));
}

export function parseEarningsPeriod(value: string): EarningsPeriod {
  return EARNINGS_PERIODS.includes(value as EarningsPeriod)
    ? (value as EarningsPeriod)
    : "thisYear";
}

export function buildYearPoints(period: EarningsPeriod): readonly ChartMonth[] {
  const series = YEAR_SERIES[period];
  return EARNINGS_MONTHS.map((month, index) => ({
    month,
    year: series.year,
    revenue: series.revenue[index] ?? ZERO,
    commission: series.commission[index] ?? ZERO,
  }));
}

export function buildChartAxis(maxMinor: number): ChartAxis {
  const max = Math.max(
    AXIS_STEP_MINOR,
    Math.ceil(maxMinor / AXIS_STEP_MINOR) * AXIS_STEP_MINOR
  );
  const lastTick = AXIS_TICK_COUNT - PAGE_STEP;
  const ticks = Array.from(
    { length: AXIS_TICK_COUNT },
    (_, index) => (max * index) / lastTick
  );
  return { max, ticks };
}

export function buildChartX(index: number, count: number): number {
  const span = Math.max(count - PAGE_STEP, PAGE_STEP);
  const plot = CHART_WIDTH - CHART_PAD_X * 2;
  return CHART_PAD_X + (index / span) * plot;
}

export function buildChartY(value: number, max: number): number {
  const plot = CHART_HEIGHT - CHART_PAD_Y * 2;
  const ratio = max === ZERO ? ZERO : value / max;
  return CHART_PAD_Y + (PAGE_STEP - ratio) * plot;
}

export function buildSeriesPoints(
  values: readonly number[],
  max: number
): readonly ChartPoint[] {
  return values.map((value, index) => ({
    x: buildChartX(index, values.length),
    y: buildChartY(value, max),
  }));
}

export function buildSmoothPath(points: readonly ChartPoint[]): string {
  if (points.length === ZERO) {
    return "";
  }
  const first = points[ZERO];
  if (!first) {
    return "";
  }
  let path = `M${first.x},${first.y}`;
  for (let index = 0; index < points.length - PAGE_STEP; index += PAGE_STEP) {
    const current = points[index];
    const next = points[index + PAGE_STEP];
    if (!current || !next) {
      continue;
    }
    const previous = points[index - PAGE_STEP] ?? current;
    const after = points[index + PAGE_STEP + PAGE_STEP] ?? next;
    const cp1x = current.x + (next.x - previous.x) / SMOOTH_DIVISOR;
    const cp1y = current.y + (next.y - previous.y) / SMOOTH_DIVISOR;
    const cp2x = next.x - (after.x - current.x) / SMOOTH_DIVISOR;
    const cp2y = next.y - (after.y - current.y) / SMOOTH_DIVISOR;
    path += ` C${cp1x},${cp1y} ${cp2x},${cp2y} ${next.x},${next.y}`;
  }
  return path;
}

export function findChartPeak(points: readonly ChartMonth[]): number {
  return points.reduce<number>(
    (peak, point) => Math.max(peak, point.revenue, point.commission),
    ZERO
  );
}

export function formatChartMonthLabel(point: ChartMonth): string {
  return `${point.month} ${point.year}: ${EARNINGS_COPY.REVENUE} ${formatEarningsMoney(point.revenue)}, ${EARNINGS_COPY.COMMISSION} ${formatEarningsMoney(point.commission)}`;
}

export function paginatePayments(
  payments: readonly PaymentRecord[],
  requestedPage: number
): PaymentPageResult {
  const total = payments.length;
  const pageCount = Math.max(FIRST_PAGE, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(requestedPage, FIRST_PAGE), pageCount);
  const start = (page - FIRST_PAGE) * PAGE_SIZE;
  const items = payments.slice(start, start + PAGE_SIZE);
  const unit =
    total === DASHBOARD_RULES.SINGULAR_COUNT
      ? EARNINGS_COPY.RESULT
      : EARNINGS_COPY.RESULTS;
  const from = total === ZERO ? ZERO : start + PAGE_STEP;
  return {
    items,
    page,
    hasPrevious: page > FIRST_PAGE,
    hasNext: page < pageCount,
    summary: `Showing ${from} to ${start + items.length} of ${total} ${unit}`,
  };
}

export function parseWithdrawAmount(value: string): number | null {
  const trimmed = value.trim();
  if (!AMOUNT_PATTERN.test(trimmed)) {
    return null;
  }
  const major = Number(trimmed);
  if (major <= ZERO) {
    return null;
  }
  return toMinorUnits(major, DASHBOARD_FORMAT.CURRENCY);
}

export function validateWithdraw(
  value: string,
  availableMinor: number
): string | null {
  const amount = parseWithdrawAmount(value);
  if (amount === null) {
    return EARNINGS_COPY.AMOUNT_ERROR;
  }
  if (amount > availableMinor) {
    return EARNINGS_COPY.BALANCE_ERROR;
  }
  return null;
}

export function formatCommissionRate(percent: number): string {
  return `${percent}%`;
}

export function buildChartPercent(value: number, total: number): number {
  return (value / total) * PERCENT_SCALE;
}

export function getDefaultMonthIndex(): number {
  return Math.min(EARNINGS_RULES.MAY_INDEX, MONTH_COUNT - PAGE_STEP);
}
