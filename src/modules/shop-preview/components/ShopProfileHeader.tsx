"use client";

import Image from "next/image";
import { MapPin, MessageCircle, Star, UserCheck, UserPlus } from "lucide-react";
import { buildStarIndices } from "@/modules/abayas-details/utils";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { SHOP_PREVIEW_COPY, SHOP_PREVIEW_COUNTS } from "../constants";
import type { ShopPreviewProfile } from "../types";
import { formatFollowerCount } from "../utils";

export interface ShopProfileHeaderProps {
  readonly profile: ShopPreviewProfile;
  readonly followerCount: number;
  readonly isFollowing: boolean;
  readonly onToggleFollow: () => void;
  readonly onOpenMessageModal: () => void;
  readonly onOpenReviewsTab: () => void;
}

interface ProfileRatingSummaryProps {
  readonly starCount: number;
  readonly reviewsCountLabel: string;
  readonly soldLabel: string;
  readonly onOpenReviewsTab: () => void;
}

function ProfileRatingSummary({
  starCount,
  reviewsCountLabel,
  soldLabel,
  onOpenReviewsTab,
}: ProfileRatingSummaryProps) {
  const starIndices = buildStarIndices(starCount);

  return (
    <div className="flex flex-wrap items-center gap-[10px]">
      <button
        type="button"
        onClick={onOpenReviewsTab}
        aria-label={`View seller reviews: ${starCount} stars ${reviewsCountLabel}`}
        className="group inline-flex cursor-pointer items-center gap-[6px] rounded-[4px] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]"
      >
        <span className="flex items-center gap-[1px]" aria-hidden="true">
          {starIndices.map((starIndex) => (
            <Star
              key={starIndex}
              className="size-[14px] shrink-0 fill-[#fa8232] text-[#fa8232] sm:size-[15px]"
            />
          ))}
        </span>
        <span className="font-[family-name:var(--font-inter)] text-[14px] font-medium leading-[14px] text-[#4b5563] group-hover:underline">
          {reviewsCountLabel}
        </span>
      </button>

      <span aria-hidden="true" className="h-[18px] w-px bg-[#d1d5db]" />

      <span className="font-[family-name:var(--font-inter)] text-[14px] font-medium leading-[18.75px] text-[#27312a] sm:text-[15px]">
        {soldLabel}
      </span>
    </div>
  );
}

interface ProfileActionsBarProps {
  readonly followerCount: number;
  readonly followingLabel: string;
  readonly isFollowing: boolean;
  readonly onToggleFollow: () => void;
  readonly onOpenMessageModal: () => void;
}

function ProfileActionsBar({
  followerCount,
  followingLabel,
  isFollowing,
  onToggleFollow,
  onOpenMessageModal,
}: ProfileActionsBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-[24px] gap-y-[14px]">
      <div className="flex flex-wrap items-center gap-[24px] sm:gap-[28px]">
        <div className="flex items-baseline gap-[6px]">
          <span className="font-[family-name:var(--font-inter)] text-[17px] font-bold leading-[22.5px] text-[#111827] sm:text-[18px]">
            {formatFollowerCount(followerCount)}
          </span>
          <span className="font-[family-name:var(--font-inter)] text-[14px] font-normal leading-[24px] text-[#1f2937] sm:text-[15px]">
            {SHOP_PREVIEW_COPY.FOLLOWERS_LABEL}
          </span>
        </div>

        <div className="flex items-baseline gap-[6px]">
          <span className="font-[family-name:var(--font-inter)] text-[17px] font-bold leading-[22.5px] text-[#111827] sm:text-[18px]">
            {followingLabel}
          </span>
          <span className="font-[family-name:var(--font-inter)] text-[14px] font-normal leading-[24px] text-[#1f2937] sm:text-[15px]">
            {SHOP_PREVIEW_COPY.FOLLOWING_STAT_LABEL}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-[12px]">
        <button
          type="button"
          onClick={onToggleFollow}
          aria-pressed={isFollowing}
          className={`inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[2px] px-[20px] py-[6px] font-[family-name:var(--font-inter)] text-[14px] font-semibold leading-[22.5px] shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:px-[24px] sm:text-[15px] ${
            isFollowing
              ? "bg-[#2f3d33] text-white hover:bg-[#1e2621]"
              : "bg-[#5e7563] text-white hover:bg-[#4c6151]"
          }`}
        >
          {isFollowing ? (
            <UserCheck
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-[17px] shrink-0 sm:size-[20px]"
            />
          ) : (
            <UserPlus
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-[17px] shrink-0 sm:size-[20px]"
            />
          )}
          <span>
            {isFollowing
              ? SHOP_PREVIEW_COPY.FOLLOWING_CTA
              : SHOP_PREVIEW_COPY.FOLLOW_CTA}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenMessageModal}
          className="inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[2px] border border-[#686e6a] bg-[#eff1ef] px-[20px] py-[6px] font-[family-name:var(--font-inter)] text-[14px] font-semibold leading-[22.5px] text-[#1e2621] shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#e1e6e2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:px-[24px] sm:text-[15px]"
        >
          <MessageCircle
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-[17px] shrink-0 sm:size-[20px]"
          />
          <span>{SHOP_PREVIEW_COPY.MESSAGE_CTA}</span>
        </button>
      </div>
    </div>
  );
}

export function ShopProfileHeader({
  profile,
  followerCount,
  isFollowing,
  onToggleFollow,
  onOpenMessageModal,
  onOpenReviewsTab,
}: ShopProfileHeaderProps) {
  return (
    <div className="flex flex-col gap-[24px] sm:gap-[28px]">
      <div className="flex flex-col items-start gap-[18px] min-[425px]:flex-row min-[425px]:items-center sm:gap-[24px]">
        <div className="relative size-[84px] shrink-0 overflow-hidden rounded-full bg-[#f4f5f6] sm:size-[112px]">
          <Image
            src={profile.avatarSrc}
            alt={profile.avatarAlt}
            width={SHOP_PREVIEW_COUNTS.AVATAR_SIZE}
            height={SHOP_PREVIEW_COUNTS.AVATAR_SIZE}
            unoptimized
            priority
            className="size-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-[8px]">
          <h1
            className="pb-[4px] font-[family-name:var(--font-fraunces)] text-[22px] font-semibold leading-[1.15] text-[#111827] sm:text-[24px]"
            style={FRAUNCES_VARIATION_STYLE}
          >
            {profile.name}
          </h1>

          <ProfileRatingSummary
            starCount={profile.starCount}
            reviewsCountLabel={profile.reviewsCountLabel}
            soldLabel={profile.soldLabel}
            onOpenReviewsTab={onOpenReviewsTab}
          />

          <div className="flex items-start gap-[8px] sm:items-center">
            <MapPin
              aria-hidden="true"
              strokeWidth={1.75}
              className="mt-0.5 size-[17px] shrink-0 text-[#27312a] sm:mt-0 sm:size-[20px]"
            />
            <p className="font-[family-name:var(--font-inter)] text-[14px] font-normal leading-[18.75px] text-[#27312a] sm:text-[15px]">
              {profile.location}
            </p>
          </div>
        </div>
      </div>

      <div className="flex w-full max-w-[610px] flex-col gap-[18px] sm:gap-[20px]">
        <ProfileActionsBar
          followerCount={followerCount}
          followingLabel={profile.followingLabel}
          isFollowing={isFollowing}
          onToggleFollow={onToggleFollow}
          onOpenMessageModal={onOpenMessageModal}
        />

        <p className="font-[family-name:var(--font-inter)] text-[15px] font-normal leading-[25px] text-[#1a202c] sm:text-[16px] sm:leading-[27px]">
          {profile.bio}
        </p>
      </div>
    </div>
  );
}
