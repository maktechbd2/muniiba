"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import { Star, X } from "lucide-react";
import {
  ABAYA_DETAILS_COPY,
  ABAYA_DETAILS_COUNTS,
  ABAYA_DETAILS_IDS,
} from "../constants";
import type { AbayaCustomerReview } from "../types";
import { buildStarIndices } from "../utils";

export interface AbayaReviewModalProps {
  readonly isOpen: boolean;
  readonly reviews: readonly AbayaCustomerReview[];
  readonly onClose: () => void;
}

function isBackdropClick(event: MouseEvent<HTMLDivElement>): boolean {
  return event.target === event.currentTarget;
}

interface ReviewStarRowProps {
  readonly rating: number;
}

function ReviewStarRow({ rating }: ReviewStarRowProps) {
  const starIndices = buildStarIndices(rating);

  return (
    <div
      className="flex items-center gap-[2px]"
      aria-label={`Rated ${rating} out of ${ABAYA_DETAILS_COUNTS.STAR_COUNT}`}
    >
      {starIndices.map((starIndex) => (
        <Star
          key={starIndex}
          aria-hidden="true"
          className="size-[15px] shrink-0 fill-[#fa8232] text-[#fa8232] sm:size-[18px]"
        />
      ))}
    </div>
  );
}

interface CustomerReviewItemProps {
  readonly review: AbayaCustomerReview;
}

function CustomerReviewItem({ review }: CustomerReviewItemProps) {
  return (
    <article className="flex w-full max-w-[720px] flex-col gap-[12px] border-b border-[#e4e7e9] pb-[20px]">
      <div className="flex items-center gap-[12px]">
        <div className="relative size-[40px] shrink-0 overflow-hidden rounded-full bg-[#f4f5f6] sm:size-[48px]">
          <Image
            src={review.avatarSrc}
            alt={review.avatarAlt}
            width={ABAYA_DETAILS_COUNTS.REVIEW_AVATAR_SIZE}
            height={ABAYA_DETAILS_COUNTS.REVIEW_AVATAR_SIZE}
            unoptimized
            className="size-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-[6px]">
          <div className="flex flex-wrap items-center gap-[6px] font-[family-name:var(--font-inter)] text-[14px] leading-[20px]">
            <p className="font-medium text-[#191c1f]">{review.author}</p>
            <span aria-hidden="true" className="font-normal text-[#5f6c72]">
              {ABAYA_DETAILS_COPY.REVIEW_TIMESTAMP_SEPARATOR}
            </span>
            <p className="font-normal text-[#5f6c72]">
              {review.timestampLabel}
            </p>
          </div>
          <ReviewStarRow rating={review.rating} />
        </div>
      </div>

      <p className="font-[family-name:var(--font-inter)] text-[14px] font-normal leading-[20px] break-words text-[#475156]">
        {review.comment}
      </p>
    </article>
  );
}

interface ReviewModalHeaderProps {
  readonly onClose: () => void;
}

function ReviewModalHeader({ onClose }: ReviewModalHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 pt-6 pb-4 sm:px-[40px] sm:pt-[40px] sm:pb-[20px]">
      <h2
        id={ABAYA_DETAILS_IDS.REVIEW_MODAL_HEADING}
        className="font-[family-name:var(--font-inter)] text-[16px] font-semibold leading-[24px] text-[#191c1f]"
      >
        {ABAYA_DETAILS_COPY.REVIEW_MODAL_HEADING}
      </h2>
      <button
        type="button"
        onClick={onClose}
        aria-label={ABAYA_DETAILS_COPY.REVIEW_MODAL_CLOSE_ARIA}
        className="flex size-[32px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[#5f6c72] transition-colors hover:bg-[#eff1ef] hover:text-[#191c1f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f3d33]"
      >
        <X aria-hidden="true" className="size-[18px] sm:size-[20px]" />
      </button>
    </div>
  );
}

export function AbayaReviewModal({
  isOpen,
  reviews,
  onClose,
}: AbayaReviewModalProps) {
  if (!isOpen) {
    return null;
  }

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (isBackdropClick(event)) {
      onClose();
    }
  };

  return (
    <div
      data-testid={ABAYA_DETAILS_IDS.REVIEW_MODAL_BACKDROP}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040404cc] p-3 backdrop-blur-[1px] animate-in fade-in duration-200 sm:p-6 lg:p-10"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={ABAYA_DETAILS_IDS.REVIEW_MODAL_HEADING}
        className="flex max-h-[86vh] w-full max-w-[1200px] flex-col overflow-hidden rounded-[4px] border border-[#e4e7e9] bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        <ReviewModalHeader onClose={onClose} />

        <div className="flex-1 overflow-y-auto px-5 pb-6 sm:px-[40px] sm:pb-[40px]">
          <div className="flex flex-col gap-[20px]">
            {reviews.map((review) => (
              <CustomerReviewItem key={review.id} review={review} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
