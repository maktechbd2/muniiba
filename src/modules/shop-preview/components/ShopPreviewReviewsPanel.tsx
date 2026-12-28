"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import type { AbayaCustomerReview } from "@/modules/abayas-details/types";
import { buildStarIndices } from "@/modules/abayas-details/utils";
import {
  SHOP_PREVIEW_COPY,
  SHOP_PREVIEW_COUNTS,
  SHOP_PREVIEW_IDS,
} from "../constants";

export interface ShopPreviewReviewsPanelProps {
  readonly reviews: readonly AbayaCustomerReview[];
}

function ShopReviewStarRow({ rating }: { readonly rating: number }) {
  const starIndices = buildStarIndices(rating);

  return (
    <div
      className="flex items-center gap-[2px]"
      aria-label={`Rated ${rating} out of ${SHOP_PREVIEW_COUNTS.STAR_COUNT}`}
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

function ShopReviewCard({ review }: { readonly review: AbayaCustomerReview }) {
  return (
    <article className="flex w-full max-w-[720px] flex-col gap-[12px] border-b border-[#e4e7e9] pb-[20px]">
      <div className="flex items-center gap-[12px]">
        <div className="relative size-[40px] shrink-0 overflow-hidden rounded-full bg-[#f4f5f6] sm:size-[48px]">
          <Image
            src={review.avatarSrc}
            alt={review.avatarAlt}
            width={SHOP_PREVIEW_COUNTS.REVIEW_AVATAR_SIZE}
            height={SHOP_PREVIEW_COUNTS.REVIEW_AVATAR_SIZE}
            unoptimized
            className="size-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-[6px]">
          <div className="flex flex-wrap items-center gap-[6px] font-[family-name:var(--font-inter)] text-[14px] leading-[20px]">
            <p className="font-medium text-[#191c1f]">{review.author}</p>
            <span aria-hidden="true" className="text-[#5f6c72]">
              {SHOP_PREVIEW_COPY.REVIEW_TIMESTAMP_SEPARATOR}
            </span>
            <p className="text-[#5f6c72]">{review.timestampLabel}</p>
          </div>
          <ShopReviewStarRow rating={review.rating} />
        </div>
      </div>

      <p className="font-[family-name:var(--font-inter)] text-[14px] font-normal leading-[20px] text-[#475156]">
        {review.comment}
      </p>
    </article>
  );
}

export function ShopPreviewReviewsPanel({
  reviews,
}: ShopPreviewReviewsPanelProps) {
  return (
    <div
      id={SHOP_PREVIEW_IDS.REVIEWS_PANEL}
      role="tabpanel"
      className="flex flex-col gap-[20px] rounded-[4px] border border-[#e4e7e9] bg-white p-5 sm:p-[40px]"
    >
      <h2 className="font-[family-name:var(--font-inter)] text-[16px] font-semibold leading-[24px] text-[#191c1f]">
        {SHOP_PREVIEW_COPY.REVIEWS_HEADING}
      </h2>

      <div className="flex flex-col gap-[20px]">
        {reviews.map((review) => (
          <ShopReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}
