import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/utils/cn";
import {
  DASHBOARD_ROUTES,
  DASHBOARD_SIZES,
  LISTING_CONDITION_LABELS,
  LISTINGS_COPY,
  LISTINGS_RULES,
} from "../constants";
import {
  formatDiscount,
  formatListingMeta,
  formatListingPrice,
  getDiscountPercent,
} from "../listings-utils";
import {
  ENTER_ANIMATION_CLASSES,
  FRAUNCES_CLASSES,
  INTER_CLASSES,
  LISTING_CONDITION_CLASSES,
  LISTING_DELETE_BUTTON_CLASSES,
  LISTING_EDIT_BUTTON_CLASSES,
} from "../styles";
import type { Listing, ListingCondition } from "../types";
import { buildActionLabel } from "../utils";

type ListingAction = (listingId: string) => void;

export interface ListingActions {
  readonly onEdit: ListingAction;
  readonly onDelete: ListingAction;
}

interface ListingProps {
  readonly listing: Listing;
}

interface ListingCardProps extends ListingProps, ListingActions {
  readonly imageLoading: "eager" | "lazy";
}

function ConditionBadge({
  condition,
}: {
  readonly condition: ListingCondition;
}) {
  return (
    <span
      className={cn(
        INTER_CLASSES,
        "absolute top-0 left-0 px-3 py-1 text-[13px] leading-[20px] whitespace-nowrap text-white sm:px-4 sm:py-[5px] sm:text-[14px]",
        LISTING_CONDITION_CLASSES[condition]
      )}
    >
      {LISTING_CONDITION_LABELS[condition]}
    </span>
  );
}

function ListingMedia({
  listing,
  imageLoading,
}: Pick<ListingCardProps, "listing" | "imageLoading">) {
  return (
    <div className="relative aspect-[343/197] w-full overflow-hidden rounded-[4px] bg-[#f3efe4]">
      <Image
        src={listing.imageSrc}
        alt={listing.title}
        fill
        loading={imageLoading}
        sizes={DASHBOARD_SIZES.LISTING_IMAGE_SIZES}
        className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
      />
      <ConditionBadge condition={listing.condition} />
    </div>
  );
}

function ListingInfo({ listing }: ListingProps) {
  return (
    <div className="mt-3 flex flex-1 flex-col gap-1">
      <h2 className="text-[18px] leading-[26px] font-medium break-words text-[#0d1115] @min-[300px]:text-[20px] @min-[300px]:leading-[32px]">
        {listing.title}
      </h2>
      <p className="text-[14px] leading-[normal] text-[#6b6b6b] @min-[300px]:text-[16px]">
        {formatListingMeta(listing)}
      </p>
    </div>
  );
}

function ListingDiscount({
  compareAtMinor,
  percent,
}: {
  readonly compareAtMinor: number;
  readonly percent: number;
}) {
  return (
    <>
      <del className={cn("text-[#8a8a8a]", FRAUNCES_CLASSES)}>
        <span className="sr-only">{LISTINGS_COPY.ORIGINAL_PRICE} </span>
        {formatListingPrice(compareAtMinor)}
      </del>
      <span className="rounded-[4px] bg-[#2f3d33] px-2 py-1 text-[12px] leading-[1.5] font-medium text-white @min-[300px]:px-[10px] @min-[300px]:py-[5px] @min-[300px]:text-[14px]">
        {formatDiscount(percent)}
      </span>
    </>
  );
}

function ListingPrice({ listing }: ListingProps) {
  const percent = getDiscountPercent(listing);

  return (
    <p className="flex min-h-[31px] flex-wrap items-center gap-x-[10px] gap-y-1 text-[22px] whitespace-nowrap @min-[300px]:text-[24px]">
      <span className={cn("text-[#11171c]", FRAUNCES_CLASSES)}>
        {formatListingPrice(listing.priceMinor)}
      </span>
      {listing.compareAtMinor !== null &&
        percent > LISTINGS_RULES.NO_DISCOUNT && (
          <ListingDiscount
            compareAtMinor={listing.compareAtMinor}
            percent={percent}
          />
        )}
    </p>
  );
}

function ListingButtons({
  listing,
  onEdit,
  onDelete,
}: ListingProps & ListingActions) {
  return (
    <div className="flex gap-3 @min-[300px]:gap-5">
      <button
        type="button"
        aria-label={buildActionLabel(LISTINGS_COPY.EDIT_CTA, listing.title)}
        onClick={() => onEdit(listing.id)}
        className={LISTING_EDIT_BUTTON_CLASSES}
      >
        {LISTINGS_COPY.EDIT_CTA}
      </button>
      <button
        type="button"
        aria-label={buildActionLabel(LISTINGS_COPY.DELETE_CTA, listing.title)}
        onClick={() => onDelete(listing.id)}
        className={LISTING_DELETE_BUTTON_CLASSES}
      >
        {LISTINGS_COPY.DELETE_CTA}
      </button>
    </div>
  );
}

export function ListingCard({
  listing,
  imageLoading,
  ...actions
}: ListingCardProps) {
  return (
    <article
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "group @container flex min-w-0 flex-col gap-[9px] rounded-[12px] border border-[#00000014] bg-white p-3 transition-shadow duration-200 hover:shadow-[0_6px_20px_rgba(30,38,33,0.08)] sm:p-[15px]"
      )}
    >
      <div className="flex flex-1 flex-col">
        <ListingMedia listing={listing} imageLoading={imageLoading} />
        <ListingInfo listing={listing} />
      </div>
      <ListingPrice listing={listing} />
      <Link
        href={DASHBOARD_ROUTES.SHOP}
        aria-label={`${LISTINGS_COPY.VIEW_SHOP_CTA} ${listing.title}`}
        className="cursor-pointer font-[family-name:var(--font-manrope)] text-[14px] font-medium text-[#5e7563] underline-offset-4 hover:underline"
      >
        {LISTINGS_COPY.VIEW_SHOP_CTA}
      </Link>
      <ListingButtons listing={listing} {...actions} />
    </article>
  );
}
