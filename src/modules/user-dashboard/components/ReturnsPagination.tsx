import { cn } from "@/shared/utils/cn";
import { RETURNS_COPY } from "../returns-constants";
import { INTER_CLASSES } from "../styles";
import { RETURNS_PAGE_BUTTON_CLASSES } from "../returns-styles";
import type { DisputePageResult } from "../returns-utils";

interface ReturnsPaginationProps {
  readonly result: DisputePageResult & { readonly summary: string };
  readonly onPrevious: () => void;
  readonly onNext: () => void;
}

export function ReturnsPagination({
  result,
  onPrevious,
  onNext,
}: ReturnsPaginationProps) {
  return (
    <nav
      aria-label={RETURNS_COPY.PAGINATION_LABEL}
      className="flex flex-col items-center justify-between gap-3 px-4 py-4 sm:flex-row sm:px-[26px] sm:py-6"
    >
      <p
        aria-live="polite"
        className={cn(INTER_CLASSES, "text-[16px] leading-[normal] text-[#5e7563]")}
      >
        {result.summary}
      </p>
      <div className="flex w-full gap-2 sm:w-auto">
        <button
          type="button"
          disabled={!result.hasPrevious}
          onClick={onPrevious}
          className={RETURNS_PAGE_BUTTON_CLASSES}
        >
          {RETURNS_COPY.PREVIOUS}
        </button>
        <button
          type="button"
          disabled={!result.hasNext}
          onClick={onNext}
          className={RETURNS_PAGE_BUTTON_CLASSES}
        >
          {RETURNS_COPY.NEXT}
        </button>
      </div>
    </nav>
  );
}
