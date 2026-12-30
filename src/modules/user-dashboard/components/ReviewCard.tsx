import { cn } from "@/shared/utils/cn";
import { REVIEWS_COPY } from "../constants";
import {
  buildDeleteReviewLabel,
  formatReviewQuote,
  getReviewerInitial,
} from "../reviews-utils";
import {
  INTER_CLASSES,
  REVIEW_DELETE_BUTTON_CLASSES,
  REVIEW_PANEL_CLASSES,
  REVIEW_STATUS_CLASSES,
} from "../styles";
import type { CustomerReview } from "../types";
import { RatingStars } from "./RatingStars";

export type ReviewAction = (reviewId: string) => void;

interface ReviewCardProps {
  readonly review: CustomerReview;
  readonly onDelete: ReviewAction;
}

function ReviewAuthor({ review }: { readonly review: CustomerReview }) {
  return (
    <div
      className={cn(
        "flex min-w-0 gap-3 sm:gap-4",
        review.product ? "items-start" : "items-center"
      )}
    >
      <span
        aria-hidden
        className={cn(
          INTER_CLASSES,
          "flex size-10 shrink-0 items-center justify-center rounded-full bg-[#2b7f88] text-[15px] leading-[24px] text-white sm:size-12 sm:text-[16px]"
        )}
      >
        {getReviewerInitial(review.author)}
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-[14px] leading-[20px] font-medium break-words text-[#171717]">
          {review.author}
        </h2>
        {review.product && (
          <p className="text-[12px] leading-[16px] break-words text-[#525252]">
            {review.product}
          </p>
        )}
      </div>
    </div>
  );
}

function ReviewHeader({ review }: { readonly review: CustomerReview }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <ReviewAuthor review={review} />
      <time
        dateTime={review.createdAt}
        className={cn(
          INTER_CLASSES,
          "shrink-0 text-[12px] leading-[16px] whitespace-nowrap text-[#737373]"
        )}
      >
        {review.createdAt}
      </time>
    </div>
  );
}

function ReviewActions({ review, onDelete }: ReviewCardProps) {
  return (
    <div className="flex flex-wrap items-start gap-2 sm:gap-3">
      <span className={REVIEW_STATUS_CLASSES}>{REVIEWS_COPY.PUBLISHED}</span>
      <button
        type="button"
        aria-label={buildDeleteReviewLabel(review.author)}
        onClick={() => onDelete(review.id)}
        className={REVIEW_DELETE_BUTTON_CLASSES}
      >
        {REVIEWS_COPY.DELETE_CTA}
      </button>
    </div>
  );
}

export function ReviewCard({ review, onDelete }: ReviewCardProps) {
  return (
    <article
      className={cn(
        REVIEW_PANEL_CLASSES,
        "flex flex-col gap-3 p-4 transition-shadow duration-200 hover:shadow-[0_6px_20px_rgba(30,38,33,0.08)] sm:p-[23px]"
      )}
    >
      <ReviewHeader review={review} />
      <RatingStars rating={review.rating} starClassName="size-4" />
      <p className="text-[14px] leading-[20px] break-words text-[#404040]">
        {formatReviewQuote(review.comment)}
      </p>
      <ReviewActions review={review} onDelete={onDelete} />
    </article>
  );
}
