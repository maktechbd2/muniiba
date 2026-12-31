import { cn } from "@/shared/utils/cn";
import { SALES_COPY } from "../sales-constants";
import { SALES_PAGE_BUTTON_CLASSES } from "../sales-styles";
import { INTER_CLASSES } from "../styles";
import type { SalesPageResult } from "../types";

interface SalesPaginationProps {
  readonly result: SalesPageResult;
  readonly onPrevious: () => void;
  readonly onNext: () => void;
}

export function SalesPagination({
  result,
  onPrevious,
  onNext,
}: SalesPaginationProps) {
  return (
    <nav
      aria-label={SALES_COPY.PAGINATION_LABEL}
      className="flex flex-col items-center justify-between gap-3 p-4 sm:flex-row sm:py-[15px] sm:pl-[26px]"
    >
      <p
        aria-live="polite"
        className={cn(
          INTER_CLASSES,
          "text-[14px] leading-[normal] text-[#a35a00] sm:text-[16px]"
        )}
      >
        {result.summary}
      </p>
      <div className="flex w-full gap-2 sm:w-auto">
        <button
          type="button"
          disabled={!result.hasPrevious}
          onClick={onPrevious}
          className={SALES_PAGE_BUTTON_CLASSES}
        >
          {SALES_COPY.PREVIOUS}
        </button>
        <button
          type="button"
          disabled={!result.hasNext}
          onClick={onNext}
          className={SALES_PAGE_BUTTON_CLASSES}
        >
          {SALES_COPY.NEXT}
        </button>
      </div>
    </nav>
  );
}
