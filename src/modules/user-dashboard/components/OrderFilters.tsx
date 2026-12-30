import { cn } from "@/shared/utils/cn";
import { ORDERS_COPY } from "../constants";
import { ORDER_FILTERS } from "../data";
import { FOCUS_RING_CLASSES } from "../styles";
import type { OrderFilterOption, OrderFilterValue } from "../types";

interface OrderFilterButtonProps {
  readonly filter: OrderFilterOption;
  readonly isActive: boolean;
  readonly onSelect: (filter: OrderFilterValue) => void;
}

function OrderFilterButton({
  filter,
  isActive,
  onSelect,
}: OrderFilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => onSelect(filter.value)}
      className={cn(
        FOCUS_RING_CLASSES,
        "inline-flex h-[34.5px] cursor-pointer items-center justify-center px-2.5 text-[14px] font-medium leading-[1.5] whitespace-nowrap transition-colors duration-200 sm:px-[13px] sm:text-[16px]",
        isActive
          ? "rounded-[4px] bg-[#2f3d33] text-white"
          : "rounded-[8px] text-[#6a726a] hover:bg-[#e9ece6] hover:text-[#2f3d33]"
      )}
    >
      {filter.label}
    </button>
  );
}

interface OrderFiltersProps {
  readonly activeFilter: OrderFilterValue;
  readonly onSelect: (filter: OrderFilterValue) => void;
}

export function OrderFilters({ activeFilter, onSelect }: OrderFiltersProps) {
  return (
    <div
      role="group"
      aria-label={ORDERS_COPY.FILTERS_ARIA}
      className="flex flex-wrap items-start gap-1.5 sm:gap-2"
    >
      {ORDER_FILTERS.map((filter) => (
        <OrderFilterButton
          key={filter.value}
          filter={filter}
          isActive={filter.value === activeFilter}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
