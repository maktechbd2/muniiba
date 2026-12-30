import Link from "next/link";
import { Star } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, DASHBOARD_ROUTES, FOLLOWING_COPY } from "../constants";
import {
  formatFollowerCount,
  formatListingCount,
  formatSellerRating,
  getFollowCta,
  getSellerInitials,
  getVisibleFollowerCount,
} from "../following-utils";
import {
  ENTER_ANIMATION_CLASSES,
  FRAUNCES_CLASSES,
  SELLER_FOLLOW_BUTTON_CLASSES,
  SELLER_FOLLOWING_BUTTON_CLASSES,
  SELLER_NAME_CLASSES,
  SELLER_SHOP_LINK_CLASSES,
} from "../styles";
import type { FollowedSeller } from "../types";
import { buildActionLabel } from "../utils";

export type FollowAction = (seller: FollowedSeller) => void;

interface FollowedSellerCardProps {
  readonly seller: FollowedSeller;
  readonly isFollowing: boolean;
  readonly onToggleFollow: FollowAction;
}

function SellerIntro({ seller }: { readonly seller: FollowedSeller }) {
  return (
    <div className="flex flex-1 flex-col items-center pb-6 text-center">
      <span
        aria-hidden
        className={cn(
          "flex size-16 shrink-0 items-center justify-center rounded-full bg-[#d8ded5] text-[18px] text-[#4f6353] sm:size-[72px] sm:text-[20px]",
          FRAUNCES_CLASSES
        )}
      >
        {getSellerInitials(seller.name)}
      </span>
      <h2
        className={cn(
          SELLER_NAME_CLASSES,
          "mt-[13px] text-[15px] leading-[21px] text-[#1e2621] xl:text-[14px]"
        )}
      >
        {seller.name}
      </h2>
      <p className="mt-2 max-w-[256px] @min-[1400px]:-mx-1 text-[13px] leading-[18px] text-[#6f776f] xl:text-[12px]">
        {seller.description}
      </p>
    </div>
  );
}

function SellerRating({ rating }: { readonly rating: number }) {
  return (
    <span className="flex items-center gap-[3px] font-bold">
      <Star
        aria-hidden
        fill="currentColor"
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className="size-3 shrink-0 text-[#ff6200] xl:size-2.5"
      />
      <span className="sr-only">{FOLLOWING_COPY.RATING_LABEL} </span>
      {formatSellerRating(rating)}
    </span>
  );
}

function SellerStats({
  seller,
  isFollowing,
}: Omit<FollowedSellerCardProps, "onToggleFollow">) {
  return (
    <div className="flex min-h-[39.5px] items-center justify-between gap-2 border-y border-[#e2e5df] text-[12px] leading-[16px] whitespace-nowrap text-[#6f776f] xl:text-[11px]">
      <SellerRating rating={seller.rating} />
      <span>
        {formatFollowerCount(
          getVisibleFollowerCount(seller.followers, isFollowing)
        )}
      </span>
      <span>{formatListingCount(seller.listings)}</span>
    </div>
  );
}

function SellerActions({
  seller,
  isFollowing,
  onToggleFollow,
}: FollowedSellerCardProps) {
  const cta = getFollowCta(isFollowing);

  return (
    <div className="mt-[17px] flex gap-1.5">
      <button
        type="button"
        onClick={() => onToggleFollow(seller)}
        aria-label={buildActionLabel(cta, seller.name)}
        className={
          isFollowing
            ? SELLER_FOLLOWING_BUTTON_CLASSES
            : SELLER_FOLLOW_BUTTON_CLASSES
        }
      >
        {cta}
      </button>
      <Link
        href={DASHBOARD_ROUTES.SHOP}
        aria-label={buildActionLabel(FOLLOWING_COPY.VIEW_SHOP_CTA, seller.name)}
        className={SELLER_SHOP_LINK_CLASSES}
      >
        {FOLLOWING_COPY.VIEW_SHOP_CTA}
      </Link>
    </div>
  );
}

export function FollowedSellerCard(props: FollowedSellerCardProps) {
  return (
    <article
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "flex min-h-[323px] min-w-0 flex-col rounded-[13px] border border-[#e2e5df] bg-white p-5 transition-shadow duration-300 hover:shadow-[0px_8px_24px_-8px_#2f3d3329] @min-[1400px]:p-[25px]"
      )}
    >
      <SellerIntro seller={props.seller} />
      <SellerStats seller={props.seller} isFollowing={props.isFollowing} />
      <SellerActions {...props} />
    </article>
  );
}
