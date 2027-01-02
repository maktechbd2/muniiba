import { ChevronDown } from "lucide-react";
import { Select } from "@/shared/ui";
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
  readonly onChange: (value: string) => void;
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
      <div className="flex-1 sm:w-[190px] sm:flex-none">
        <Select
          id={DASHBOARD_IDS.LISTINGS_FILTER}
          value={category}
          options={[
            {
              value: LISTINGS_RULES.ALL_CATEGORIES,
              label: LISTINGS_COPY.ALL_CATEGORIES,
            },
            ...categories.map((option) => ({ value: option, label: option })),
          ]}
          placeholder={LISTINGS_COPY.ALL_CATEGORIES}
          onValueChange={onChange}
          className={LISTING_FILTER_CLASSES}
          icon={
            <ChevronDown
              aria-hidden
              strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
              className="size-4 shrink-0 text-[#898e99] sm:size-[18px]"
            />
          }
        />
      </div>
    </div>
  );
}
