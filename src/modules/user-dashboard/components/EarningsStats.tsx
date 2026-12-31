import { Info } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON } from "../constants";
import { EARNINGS_COPY } from "../earnings-constants";
import type { EarningsBalances } from "../earnings-data";
import {
  EARNINGS_COMMISSION_CARD_CLASSES,
  EARNINGS_INFO_BUTTON_CLASSES,
  EARNINGS_INFO_ICON_CLASSES,
  EARNINGS_STAT_CLASSES,
  EARNINGS_STAT_LABEL_CLASSES,
  EARNINGS_STAT_VALUE_CLASSES,
} from "../earnings-styles";
import {
  formatCommissionRate,
  formatEarningsMoney,
} from "../earnings-utils";

interface EarningsStatsProps {
  readonly balances: EarningsBalances;
  readonly onCommissionOpen: () => void;
}

interface StatCardProps {
  readonly label: string;
  readonly value: string;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className={EARNINGS_STAT_CLASSES}>
      <dt className={EARNINGS_STAT_LABEL_CLASSES}>{label}</dt>
      <dd className={EARNINGS_STAT_VALUE_CLASSES}>{value}</dd>
    </div>
  );
}

function CommissionCard({
  percent,
  onOpen,
}: {
  readonly percent: number;
  readonly onOpen: () => void;
}) {
  const rate = formatCommissionRate(percent);

  return (
    <div className={EARNINGS_COMMISSION_CARD_CLASSES}>
      <dt className={cn(EARNINGS_STAT_LABEL_CLASSES, "pr-8")}>
        {EARNINGS_COPY.COMMISSION_RATE}
      </dt>
      <dd className={EARNINGS_STAT_VALUE_CLASSES}>{rate}</dd>
      <span aria-hidden className={EARNINGS_INFO_ICON_CLASSES}>
        <Info
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className="size-3.5 sm:size-4"
        />
      </span>
      <button
        type="button"
        aria-label={`${EARNINGS_COPY.COMMISSION_RATE} ${rate}. ${EARNINGS_COPY.COMMISSION_DETAILS}`}
        aria-haspopup="dialog"
        onClick={onOpen}
        className={EARNINGS_INFO_BUTTON_CLASSES}
      />
    </div>
  );
}

export function EarningsStats({
  balances,
  onCommissionOpen,
}: EarningsStatsProps) {
  return (
    <dl
      aria-label={EARNINGS_COPY.STATS_LABEL}
      className="grid grid-cols-2 gap-3 sm:gap-4 @min-[900px]:grid-cols-3 @min-[1280px]:grid-cols-6 @min-[1280px]:gap-5"
    >
      <StatCard
        label={EARNINGS_COPY.TOTAL_SALES}
        value={formatEarningsMoney(balances.totalSalesMinor)}
      />
      <StatCard
        label={EARNINGS_COPY.TOTAL_COMMISSION}
        value={formatEarningsMoney(balances.totalCommissionMinor)}
      />
      <CommissionCard
        percent={balances.commissionPercent}
        onOpen={onCommissionOpen}
      />
      <StatCard
        label={EARNINGS_COPY.AVAILABLE_BALANCE}
        value={formatEarningsMoney(balances.availableMinor)}
      />
      <StatCard
        label={EARNINGS_COPY.WITHDRAW_BALANCE}
        value={formatEarningsMoney(balances.withdrawnMinor)}
      />
      <StatCard
        label={EARNINGS_COPY.PENDING_WITHDRAW}
        value={formatEarningsMoney(balances.pendingMinor)}
      />
    </dl>
  );
}
