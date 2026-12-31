import type { ChangeEvent } from "react";
import { ChevronDown, Funnel } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, DASHBOARD_RULES, ORDERS_COPY } from "../constants";
import { SALES_COPY, SALES_IDS } from "../sales-constants";
import { SALES_FILTERS } from "../sales-data";
import { SALES_FILTER_CLASSES } from "../sales-styles";
import {
  ENTER_ANIMATION_CLASSES,
  INTER_CLASSES,
  POPPINS_CLASSES,
} from "../styles";
import type { OrderFilterValue } from "../types";

interface SalesHeaderProps {
  readonly filter: OrderFilterValue;
  readonly onFilterChange: (event: ChangeEvent<HTMLSelectElement>) => void;
}

const FILTER_ICON_CLASSES =
  "pointer-events-none absolute top-1/2 size-[15px] -translate-y-1/2 sm:size-4";

function SalesFilter({ filter, onFilterChange }: SalesHeaderProps) {
  return (
    <div className="relative shrink-0">
      <Funnel
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className={cn(FILTER_ICON_CLASSES, "left-3 text-[#99a1af]")}
      />
      <select
        id={SALES_IDS.FILTER}
        aria-label={ORDERS_COPY.FILTERS_ARIA}
        value={filter}
        onChange={onFilterChange}
        className={SALES_FILTER_CLASSES}
      >
        {SALES_FILTERS.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className={cn(FILTER_ICON_CLASSES, "right-3 text-[#262626]")}
      />
    </div>
  );
}

export function SalesHeader(props: SalesHeaderProps) {
  return (
    <header
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      )}
    >
      <div className="flex flex-col gap-1.5 sm:gap-2">
        <h1
          id={SALES_IDS.HEADING}
          tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
          className={cn(
            POPPINS_CLASSES,
            "text-[24px] leading-[normal] font-semibold text-[#050609] outline-none sm:text-[30px] xl:text-[36px]"
          )}
        >
          {SALES_COPY.HEADING}
        </h1>
        <p
          className={cn(
            INTER_CLASSES,
            "text-[14px] leading-6 text-[#525252] sm:text-[16px]"
          )}
        >
          {SALES_COPY.SUBTITLE}
        </p>
      </div>
      <SalesFilter {...props} />
    </header>
  );
}
