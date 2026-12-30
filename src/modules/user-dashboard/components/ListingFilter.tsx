import type { ChangeEvent } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import {
  DASHBOARD_ICON,
  DASHBOARD_IDS,
  LISTINGS_COPY,
  LISTINGS_RULES,
} from "../constants";
import { INTER_CLASSES, LISTING_FILTER_CLASSES } from "../styles";

interface ListingFilterProps {
  readonly category: string;
  readonly categories: readonly string[];
  readonly onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
}

export function ListingFilter({
  category,
  categories,
  onChange,
}: ListingFilterProps) {
  return (
    <div className={cn(INTER_CLASSES, "flex shrink-0 items-center gap-2")}>
      <label
        htmlFor={DASHBOARD_IDS.LISTINGS_FILTER}
        className="text-[14px] leading-[1.5] font-medium whitespace-nowrap text-[#2d3036] sm:text-[16px]"
      >
        {LISTINGS_COPY.FILTER_LABEL}
      </label>
      <div className="relative flex-1 sm:w-[190px] sm:flex-none">
        <select
          id={DASHBOARD_IDS.LISTINGS_FILTER}
          value={category}
          onChange={onChange}
          className={LISTING_FILTER_CLASSES}
        >
          <option value={LISTINGS_RULES.ALL_CATEGORIES}>
            {LISTINGS_COPY.ALL_CATEGORIES}
          </option>
          {categories.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-[#898e99] sm:size-[18px]"
        />
      </div>
    </div>
  );
}
