"use client";

import { useCallback, useState } from "react";
import { DASHBOARD_RULES } from "../constants";
import { useReviewsStore } from "../reviews-store";
import {
  buildRatingSummary,
  findReviewById,
  formatReviewDeletedMessage,
  removeReviewsFromCounts,
} from "../reviews-utils";
import type { CustomerReview, RatingCounts } from "../types";

export function useCustomerReviews(
  reviews: readonly CustomerReview[],
  counts: RatingCounts
) {
  const deletedIds = useReviewsStore((state) => state.deletedIds);
  const markDeleted = useReviewsStore((state) => state.markDeleted);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const isDeleted = (review: CustomerReview) => deletedIds.includes(review.id);
  const visibleReviews = reviews.filter((review) => !isDeleted(review));
  const summary = buildRatingSummary(
    removeReviewsFromCounts(counts, reviews.filter(isDeleted))
  );
  const deleteTarget = findReviewById(visibleReviews, deleteId);

  const closeDialog = useCallback(() => setDeleteId(null), []);

  const confirmDelete = useCallback(() => {
    if (!deleteTarget) {
      return;
    }
    markDeleted(deleteTarget.id);
    setAnnouncement(formatReviewDeletedMessage(deleteTarget.author));
    setDeleteId(null);
  }, [deleteTarget, markDeleted]);

  const handleDialogOpenChange = useCallback((isOpen: boolean) => {
    if (!isOpen) {
      setDeleteId(null);
    }
  }, []);

  return {
    visibleReviews,
    hasReviews: visibleReviews.length > DASHBOARD_RULES.EMPTY_COUNT,
    summary,
    deleteTarget,
    announcement,
    requestDelete: setDeleteId,
    confirmDelete,
    closeDialog,
    handleDialogOpenChange,
  };
}
