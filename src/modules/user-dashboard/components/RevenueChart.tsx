import type { ChangeEvent } from "react";
import { useChartScroll } from "../hooks/useChartScroll";
import Image from "next/image";
import { cn } from "@/shared/utils/cn";
import {
  EARNINGS_COPY,
  EARNINGS_IDS,
  EARNINGS_RULES,
} from "../earnings-constants";
import {
  CHART_MONTH_X,
  PERIOD_OPTIONS,
  THIS_YEAR_MARKER_Y,
  type ChartMonth,
  type EarningsPeriod,
} from "../earnings-data";
import {
  EARNINGS_PERIOD_CLASSES,
  PUBLIC_SANS_CLASSES,
} from "../earnings-styles";
import { FOCUS_RING_CLASSES } from "../styles";
import {
  buildChartAxis,
  buildSeriesPoints,
  buildSmoothPath,
  formatChartAxisMoney,
  formatChartMonthLabel,
  formatChartTooltipMoney,
} from "../earnings-utils";
import {
  ENTER_ANIMATION_CLASSES,
  INTER_CLASSES,
  POPPINS_CLASSES,
} from "../styles";

const {
  CHART_FRAME_WIDTH,
  CHART_FRAME_HEIGHT,
  CHART_HEADER_HEIGHT,
  CHART_HEADER_PAD_X,
  CHART_HEADER_PAD_Y,
  CHART_HEADER_INNER_WIDTH,
  CHART_PLOT_TOP,
  CHART_PLOT_BOTTOM,
  CHART_AXIS_MAX_MINOR,
  CHART_AXIS_LEFT,
  CHART_GRID_LEFT,
  CHART_GRID_WIDTH,
  CHART_MONTH_LEFT,
  CHART_MONTH_TOP,
  CHART_MONTH_WIDTH,
  CHART_LINE_LEFT,
  CHART_LINE_TOP,
  CHART_LINE_WIDTH,
  CHART_LINE_HEIGHT,
  CHART_MAY_X,
  CHART_TOOLTIP_LEFT,
  CHART_TOOLTIP_TOP,
  CHART_TOOLTIP_WIDTH,
  CHART_TOOLTIP_HEIGHT,
  CHART_TOOLTIP_TEXT_LEFT,
  CHART_TOOLTIP_TEXT_TOP,
  CHART_TOOLTIP_TEXT_WIDTH,
  CHART_DASH_HEIGHT,
  CHART_DASH_GAP,
  CHART_MARKER_WIDTH,
  CHART_MARKER_SIZE,
  CHART_CARET_SIZE,
  CHART_MIN_WIDTH,
  MAY_INDEX,
} = EARNINGS_RULES;

const GRID_YS = [159, 242, 325, 408, 491] as const;
const AXIS_LABELS = [
  { labelTop: 152, tickIndex: 4 },
  { labelTop: 235, tickIndex: 3 },
  { labelTop: 318, tickIndex: 2 },
  { labelTop: 401, tickIndex: 1 },
  { labelTop: 484, tickIndex: 0 },
] as const;

const CHART_ASSETS = {
  LINES: "/assets/user-dashboard/revenue-lines.svg",
  TOOLTIP: "/assets/user-dashboard/revenue-tooltip.svg",
  DASH: "/assets/user-dashboard/revenue-dash.svg",
  GRID: "/assets/user-dashboard/revenue-grid.svg",
  CARET: "/assets/user-dashboard/revenue-caret.svg",
} as const;

interface RevenueChartProps {
  readonly period: EarningsPeriod;
  readonly points: readonly ChartMonth[];
  readonly selected: ChartMonth;
  readonly monthIndex: number;
  readonly peak: number;
  readonly onPeriodChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  readonly onMonthSelect: (index: number) => void;
}

function frameX(value: number): string {
  return `${value}px`;
}

function frameY(value: number): string {
  return `${value}px`;
}

const CHART_SCALE = `calc(max(100cqw, ${CHART_MIN_WIDTH}px) / ${CHART_FRAME_WIDTH}px)`;

function valueToFrameY(amountMinor: number): number {
  const plot = CHART_PLOT_BOTTOM - CHART_PLOT_TOP;
  return (
    CHART_PLOT_BOTTOM - (amountMinor / CHART_AXIS_MAX_MINOR) * plot
  );
}

function getMonthX(period: EarningsPeriod, monthIndex: number): number {
  if (period === "thisYear" && monthIndex === MAY_INDEX) {
    return CHART_MAY_X;
  }
  return CHART_MONTH_X[monthIndex] ?? CHART_MONTH_X[0];
}

function getMarkerY(
  period: EarningsPeriod,
  monthIndex: number,
  series: "revenue" | "commission",
  amountMinor: number
): number {
  if (period === "thisYear") {
    return THIS_YEAR_MARKER_Y[series][monthIndex] ?? valueToFrameY(amountMinor);
  }
  return valueToFrameY(amountMinor);
}

function ChartTooltip({
  selected,
  monthX,
  isMay,
}: {
  readonly selected: ChartMonth;
  readonly monthX: number;
  readonly isMay: boolean;
}) {
  const left = isMay
    ? CHART_TOOLTIP_LEFT
    : Math.min(
        Math.max(monthX - CHART_TOOLTIP_WIDTH / 2, CHART_AXIS_LEFT),
        CHART_FRAME_WIDTH - CHART_TOOLTIP_WIDTH - CHART_AXIS_LEFT
      );

  return (
    <div
      className="pointer-events-none absolute z-10"
      style={{
        left: frameX(left),
        top: frameY(CHART_TOOLTIP_TOP),
        width: frameX(CHART_TOOLTIP_WIDTH),
        height: frameY(CHART_TOOLTIP_HEIGHT),
      }}
    >
      <Image
        src={CHART_ASSETS.TOOLTIP}
        alt=""
        width={165}
        height={175}
        unoptimized
        className="absolute max-w-none"
        style={{
          top: "-5.59%",
          right: "-12%",
          bottom: "-16.78%",
          left: "-12%",
          width: "124%",
          height: "122.37%",
        }}
      />
      <div
        className="absolute flex flex-col gap-3"
        style={{
          left: `${(CHART_TOOLTIP_TEXT_LEFT / CHART_TOOLTIP_WIDTH) * 100}%`,
          top: `${(CHART_TOOLTIP_TEXT_TOP / CHART_TOOLTIP_HEIGHT) * 100}%`,
          width: `${(CHART_TOOLTIP_TEXT_WIDTH / CHART_TOOLTIP_WIDTH) * 100}%`,
        }}
      >
        <div className="flex flex-col gap-1">
          <p
            className={cn(
              INTER_CLASSES,
              "text-[12px] leading-3 text-[#002217]"
            )}
          >
            {EARNINGS_COPY.REVENUE}
          </p>
          <p
            className={cn(
              POPPINS_CLASSES,
              "text-[22px] leading-7 font-bold text-[#10b981]"
            )}
          >
            {formatChartTooltipMoney(selected.revenue)}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <p
            className={cn(
              INTER_CLASSES,
              "text-[12px] leading-3 text-[#040042]"
            )}
          >
            {EARNINGS_COPY.COMMISSION}
          </p>
          <p
            className={cn(
              POPPINS_CLASSES,
              "text-[22px] leading-7 font-bold text-[#4f46e5]"
            )}
          >
            {formatChartTooltipMoney(selected.commission)}
          </p>
        </div>
      </div>
    </div>
  );
}

function LastYearLines({ points }: { readonly points: readonly ChartMonth[] }) {
  const axis = buildChartAxis(CHART_AXIS_MAX_MINOR);
  const toPath = (values: readonly number[]) =>
    buildSmoothPath(
      buildSeriesPoints(values, axis.max).map((point, index) => ({
        x: CHART_MONTH_X[index] ?? point.x,
        y: valueToFrameY(values[index] ?? 0),
      }))
    );

  return (
    <svg
      viewBox={`0 0 ${CHART_FRAME_WIDTH} ${CHART_FRAME_HEIGHT}`}
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      <path
        d={toPath(points.map((point) => point.revenue))}
        fill="none"
        stroke="#10b981"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d={toPath(points.map((point) => point.commission))}
        fill="none"
        stroke="#4f46e5"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChartMarker({
  x,
  y,
  color,
}: {
  readonly x: number;
  readonly y: number;
  readonly color: string;
}) {
  return (
    <span
      aria-hidden
      className="absolute rounded-[10px] border-4 border-white shadow-[0px_2.667px_2.667px_0px_#3232470f,0px_2.667px_5.333px_0px_#3232470f]"
      style={{
        left: frameX(x - CHART_MARKER_WIDTH / 2),
        top: frameY(y - CHART_MARKER_SIZE / 2),
        width: frameX(CHART_MARKER_WIDTH),
        height: frameY(CHART_MARKER_SIZE),
        backgroundColor: color,
      }}
    />
  );
}

function ChartDash({
  monthX,
  top,
  height,
}: {
  readonly monthX: number;
  readonly top: number;
  readonly height: number;
}) {
  return (
    <Image
      src={CHART_ASSETS.DASH}
      alt=""
      width={CHART_DASH_HEIGHT}
      height={1}
      unoptimized
      aria-hidden
      className="absolute max-w-none origin-top-left rotate-90"
      style={{
        left: frameX(monthX),
        top: frameY(top),
        width: frameX(height),
        height: 1,
      }}
    />
  );
}

function ChartPlot({
  period,
  points,
  selected,
  monthIndex,
  onMonthSelect,
}: Omit<RevenueChartProps, "onPeriodChange" | "peak">) {
  const monthX = getMonthX(period, monthIndex);
  const isMay = period === "thisYear" && monthIndex === MAY_INDEX;
  const revenueY = getMarkerY(
    period,
    monthIndex,
    "revenue",
    selected.revenue
  );
  const commissionY = getMarkerY(
    period,
    monthIndex,
    "commission",
    selected.commission
  );
  const dashTop = Math.min(revenueY, commissionY) + CHART_DASH_GAP;
  const dashHeight = Math.max(CHART_PLOT_BOTTOM - dashTop, 0);
  const axis = buildChartAxis(CHART_AXIS_MAX_MINOR);

  return (
    <div
      className="relative"
      style={{ width: CHART_FRAME_WIDTH, height: CHART_FRAME_HEIGHT }}
    >
      {AXIS_LABELS.map(({ labelTop, tickIndex }) => (
        <p
          key={labelTop}
          className={cn(
            PUBLIC_SANS_CLASSES,
            "absolute text-[12px] leading-[14px] text-[#717171]"
          )}
          style={{ left: frameX(CHART_AXIS_LEFT), top: frameY(labelTop) }}
        >
          {formatChartAxisMoney(axis.ticks[tickIndex] ?? 0)}
        </p>
      ))}
      {GRID_YS.map((y) => (
        <Image
          key={y}
          src={CHART_ASSETS.GRID}
          alt=""
          width={CHART_GRID_WIDTH}
          height={1}
          unoptimized
          className="absolute max-w-none"
          style={{
            left: frameX(CHART_GRID_LEFT),
            top: frameY(y),
            width: frameX(CHART_GRID_WIDTH),
            height: 1,
          }}
        />
      ))}
      {period === "thisYear" ? (
        <Image
          src={CHART_ASSETS.LINES}
          alt=""
          width={1471}
          height={183}
          unoptimized
          className="absolute max-w-none"
          style={{
            left: frameX(CHART_LINE_LEFT),
            top: frameY(CHART_LINE_TOP),
            width: frameX(CHART_LINE_WIDTH),
            height: frameY(CHART_LINE_HEIGHT),
          }}
        />
      ) : (
        <LastYearLines points={points} />
      )}
      <ChartDash monthX={monthX} top={dashTop} height={dashHeight} />
      <ChartTooltip selected={selected} monthX={monthX} isMay={isMay} />
      <ChartMarker x={monthX} y={revenueY} color="#10b981" />
      <ChartMarker x={monthX} y={commissionY} color="#4f46e5" />
      <div
        className="absolute flex items-center justify-between"
        style={{
          left: frameX(CHART_MONTH_LEFT),
          top: frameY(CHART_MONTH_TOP),
          width: frameX(CHART_MONTH_WIDTH),
        }}
      >
        {points.map((point, index) => (
          <button
            key={`${point.year}-${point.month}`}
            type="button"
            aria-label={formatChartMonthLabel(point)}
            aria-pressed={index === monthIndex}
            onFocus={() => onMonthSelect(index)}
            onMouseEnter={() => onMonthSelect(index)}
            onClick={() => onMonthSelect(index)}
            className={cn(
              PUBLIC_SANS_CLASSES,
              FOCUS_RING_CLASSES,
              "cursor-pointer text-[12px] leading-[14px] whitespace-nowrap text-[#616874]"
            )}
          >
            {point.month}
          </button>
        ))}
      </div>
    </div>
  );
}

export function RevenueChart({
  period,
  onPeriodChange,
  ...plot
}: RevenueChartProps) {
  const scrollRef = useChartScroll(getMonthX(period, plot.monthIndex));

  return (
    <section
      ref={scrollRef}
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "overflow-x-auto rounded-[8px] border border-[#0000001a] bg-white"
      )}
    >
      <div className="@container">
        <div
          className="relative"
          style={{
            width: `max(100cqw, ${CHART_MIN_WIDTH}px)`,
            height: `calc(${CHART_FRAME_HEIGHT}px * ${CHART_SCALE})`,
          }}
        >
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{
              width: CHART_FRAME_WIDTH,
              height: CHART_FRAME_HEIGHT,
              transform: `scale(${CHART_SCALE})`,
            }}
          >
        <div
          className="absolute inset-x-0 top-0 z-20 shadow-[inset_0_-1px_0_#e5e7e8]"
          style={{ height: frameY(CHART_HEADER_HEIGHT) }}
        />
        <div
          className="absolute z-20 flex items-center justify-between gap-3"
          style={{
            left: frameX(CHART_HEADER_PAD_X),
            top: frameY(CHART_HEADER_PAD_Y),
            width: frameX(CHART_HEADER_INNER_WIDTH),
            height: frameY(CHART_HEADER_HEIGHT - CHART_HEADER_PAD_Y * 2),
          }}
        >
            <div className="flex min-w-0 flex-col gap-1">
              <h2
                className={cn(
                  POPPINS_CLASSES,
                  "text-[24px] leading-[normal] font-medium text-[#191b1c] capitalize"
                )}
              >
                {EARNINGS_COPY.CHART_TITLE}
              </h2>
              <p
                className={cn(
                  INTER_CLASSES,
                  "text-[16px] leading-6 text-[#464646]"
                )}
              >
                {EARNINGS_COPY.CHART_SUBTITLE}
              </p>
            </div>
            <div className="relative shrink-0">
              <label htmlFor={EARNINGS_IDS.PERIOD} className="sr-only">
                {EARNINGS_COPY.PERIOD_LABEL}
              </label>
              <select
                id={EARNINGS_IDS.PERIOD}
                value={period}
                onChange={onPeriodChange}
                className={cn(EARNINGS_PERIOD_CLASSES, "w-[123px]")}
              >
                {PERIOD_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <Image
                src={CHART_ASSETS.CARET}
                alt=""
                width={CHART_CARET_SIZE}
                height={CHART_CARET_SIZE}
                unoptimized
                className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2"
              />
            </div>
        </div>
        <ChartPlot period={period} {...plot} />
          </div>
        </div>
      </div>
    </section>
  );
}
