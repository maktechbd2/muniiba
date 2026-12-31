import { Package } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON } from "../constants";
import { SALES_COPY } from "../sales-constants";
import { SALES_STAT_BADGE_CLASSES, SALES_STAT_CLASSES } from "../sales-styles";
import { ICON_CLASSES } from "../styles";
import type { SalesStat } from "../types";

function StatMarker({ stat }: { readonly stat: SalesStat }) {
  if (stat.key === "all") {
    return (
      <Package
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className={cn(ICON_CLASSES, "text-[#2b7fff]")}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={cn(
        "flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full px-1 text-[12px] leading-5 min-[375px]:h-7 min-[375px]:min-w-7 min-[375px]:text-[13px] sm:h-8 sm:min-w-8 sm:text-[14px]",
        SALES_STAT_BADGE_CLASSES[stat.key]
      )}
    >
      {stat.count}
    </span>
  );
}

function StatCard({ stat }: { readonly stat: SalesStat }) {
  const isTotal = stat.key === "all";

  return (
    <div
      className={cn(
        SALES_STAT_CLASSES,
        isTotal && "col-span-2 @min-[640px]:col-span-1 @min-[1000px]:gap-3.5"
      )}
    >
      <dt
        className={cn(
          "flex flex-wrap items-center justify-between gap-1 text-[13px] leading-5 min-[375px]:gap-2 min-[375px]:text-[14px] text-[#525252] sm:text-[16px]",
          isTotal ? "min-h-5" : "min-h-7 sm:min-h-8"
        )}
      >
        {stat.label}
        <StatMarker stat={stat} />
      </dt>
      <dd className="text-[26px] leading-8 font-semibold text-[#171717] tabular-nums sm:text-[32px]">
        {stat.count}
      </dd>
    </div>
  );
}

export function SalesStats({ stats }: { readonly stats: readonly SalesStat[] }) {
  return (
    <dl
      aria-label={SALES_COPY.STATS_LABEL}
      className="grid grid-cols-2 gap-3 @min-[640px]:grid-cols-3 @min-[640px]:gap-4 @min-[1000px]:grid-cols-5 @min-[1300px]:gap-5"
    >
      {stats.map((stat) => (
        <StatCard key={stat.key} stat={stat} />
      ))}
    </dl>
  );
}
