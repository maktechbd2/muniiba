"use client";

import { DASHBOARD_IDS, REVIEWS_COPY } from "../constants";
import { DEMO_RATING_COUNTS, DEMO_REVIEWS } from "../data";
import { useCustomerReviews } from "../hooks/useCustomerReviews";
import type { CustomerReview, RatingCounts } from "../types";
import { DashboardPageHeader } from "./DashboardPageHeader";
import { DeleteReviewDialog } from "./DeleteReviewDialog";
import { RatingSummaryPanels } from "./RatingSummaryPanels";
import { ReviewCard, type ReviewAction } from "./ReviewCard";
import { ReviewsEmptyState } from "./ReviewsEmptyState";

function ReviewList({
  reviews,
  onDelete,
}: {
  readonly reviews: readonly CustomerReview[];
  readonly onDelete: ReviewAction;
}) {
  return (
    <div className="flex flex-col gap-4">
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} onDelete={onDelete} />
      ))}
    </div>
  );
}

interface CustomerReviewsPageProps {
  readonly reviews?: readonly CustomerReview[];
  readonly counts?: RatingCounts;
}

export function CustomerReviewsPage({
  reviews = DEMO_REVIEWS,
  counts = DEMO_RATING_COUNTS,
}: CustomerReviewsPageProps) {
  const customerReviews = useCustomerReviews(reviews, counts);

  return (
    <>
      <DashboardPageHeader
        headingId={DASHBOARD_IDS.REVIEWS_HEADING}
        title={REVIEWS_COPY.HEADING}
        subtitle={REVIEWS_COPY.SUBTITLE}
      />
      <div className="@container mt-5 flex flex-col gap-4 sm:mt-[30px] sm:gap-6">
        <RatingSummaryPanels summary={customerReviews.summary} />
        {customerReviews.hasReviews ? (
          <ReviewList
            reviews={customerReviews.visibleReviews}
            onDelete={customerReviews.requestDelete}
          />
        ) : (
          <ReviewsEmptyState />
        )}
      </div>
      <p role="status" className="sr-only">
        {customerReviews.announcement}
      </p>
      <DeleteReviewDialog
        review={customerReviews.deleteTarget}
        onConfirm={customerReviews.confirmDelete}
        onClose={customerReviews.closeDialog}
        onOpenChange={customerReviews.handleDialogOpenChange}
      />
    </>
  );
}
