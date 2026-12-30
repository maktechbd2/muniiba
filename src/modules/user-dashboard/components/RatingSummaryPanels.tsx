import { cn } from "@/shared/utils/cn";
import { DASHBOARD_IDS, REVIEWS_COPY } from "../constants";
import {
  buildRatingLabel,
  formatAverageRating,
  formatRatingRow,
  formatReviewBasis,
  formatStarUnit,
  toPercentWidth,
} from "../reviews-utils";
import { INTER_CLASSES, REVIEW_PANEL_CLASSES } from "../styles";
import type { RatingRow, RatingSummary } from "../types";
import { RatingStar, RatingStars } from "./RatingStars";

interface RatingSummaryProps {
  readonly summary: RatingSummary;
}

function AverageRatingPanel({ summary }: RatingSummaryProps) {
  const average = formatAverageRating(summary.average);

  return (
    <section
      aria-labelledby={DASHBOARD_IDS.AVERAGE_RATING_HEADING}
      className={cn(
        REVIEW_PANEL_CLASSES,
        INTER_CLASSES,
        "flex flex-col items-center justify-center gap-2 text-center text-[14px] leading-[20px] text-[#525252] sm:py-8 @min-[640px]:min-h-[234px]"
      )}
    >
      <h2 id={DASHBOARD_IDS.AVERAGE_RATING_HEADING}>
        {REVIEWS_COPY.AVERAGE_LABEL}
      </h2>
      <p className="flex items-center gap-2 text-[32px] leading-[40px] text-[#171717] sm:text-[36px]">
        <RatingStar className="size-7 sm:size-8" />
        {average}
      </p>
      <p>{formatReviewBasis(summary.total)}</p>
      <RatingStars
        rating={summary.average}
        label={buildRatingLabel(average)}
        starClassName="size-[18px] sm:size-5"
      />
    </section>
  );
}

function DistributionRow({ row }: { readonly row: RatingRow }) {
  return (
    <li className="flex items-center gap-2 text-[13px] leading-[20px] sm:gap-3 sm:text-[14px]">
      <span className="flex w-9 shrink-0 items-center gap-1 text-[#171717] sm:w-16">
        {row.stars}
        <span className="sr-only"> {formatStarUnit(row.stars)}</span>
        <RatingStar className="size-3.5 sm:size-4" />
      </span>
      <span
        aria-hidden
        className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[#f5f5f5]"
      >
        <span
          style={{ width: toPercentWidth(row.percent) }}
          className="block h-full origin-left bg-[#fdc700] transition-[width,scale] duration-700 ease-out motion-safe:starting:scale-x-0"
        />
      </span>
      <span
        className={cn(
          INTER_CLASSES,
          "w-[68px] shrink-0 text-right whitespace-nowrap text-[#525252] sm:w-[72px]"
        )}
      >
        {formatRatingRow(row)}
      </span>
    </li>
  );
}

function RatingDistributionPanel({ summary }: RatingSummaryProps) {
  return (
    <section
      aria-labelledby={DASHBOARD_IDS.DISTRIBUTION_HEADING}
      className={cn(REVIEW_PANEL_CLASSES, "flex flex-col gap-4")}
    >
      <h2
        id={DASHBOARD_IDS.DISTRIBUTION_HEADING}
        className="text-[14px] leading-[20px] text-[#525252]"
      >
        {REVIEWS_COPY.DISTRIBUTION_LABEL}
      </h2>
      <ul className="flex flex-col gap-3">
        {summary.rows.map((row) => (
          <DistributionRow key={row.stars} row={row} />
        ))}
      </ul>
    </section>
  );
}

export function RatingSummaryPanels({ summary }: RatingSummaryProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-6 @min-[640px]:grid-cols-[minmax(220px,394fr)_minmax(0,1142fr)]">
      <AverageRatingPanel summary={summary} />
      <RatingDistributionPanel summary={summary} />
    </div>
  );
}
