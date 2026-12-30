"use client";

import { DASHBOARD_IDS, REVIEWS_COPY } from "../constants";
import type { CustomerReview } from "../types";
import { ConfirmDialog, type ConfirmDialogHandlers } from "./ConfirmDialog";

interface DeleteReviewDialogProps extends ConfirmDialogHandlers {
  readonly review: CustomerReview | null;
}

export function DeleteReviewDialog({
  review,
  ...handlers
}: DeleteReviewDialogProps) {
  return (
    <ConfirmDialog
      {...handlers}
      isOpen={review !== null}
      fallbackFocusId={DASHBOARD_IDS.REVIEWS_HEADING}
      title={REVIEWS_COPY.DELETE_TITLE}
      description={REVIEWS_COPY.DELETE_DESCRIPTION}
      keepLabel={REVIEWS_COPY.KEEP_CTA}
      confirmLabel={REVIEWS_COPY.CONFIRM_DELETE_CTA}
    />
  );
}
