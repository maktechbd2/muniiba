import {
  DASHBOARD_FORMAT,
  DASHBOARD_RULES,
  FOLLOWING_COPY,
  FOLLOWING_RULES,
} from "./constants";
import type { FollowedSeller } from "./types";

const COMPACT_FORMATTER = new Intl.NumberFormat(DASHBOARD_FORMAT.LOCALE, {
  notation: "compact",
  maximumFractionDigits: FOLLOWING_RULES.FOLLOWER_DECIMALS,
});

function formatCount(count: number, singular: string, plural: string): string {
  const label = count === DASHBOARD_RULES.SINGULAR_COUNT ? singular : plural;
  return `${COMPACT_FORMATTER.format(count).toLowerCase()} ${label}`;
}

export function formatFollowerCount(count: number): string {
  return formatCount(count, FOLLOWING_COPY.FOLLOWER, FOLLOWING_COPY.FOLLOWERS);
}

export function formatListingCount(count: number): string {
  return formatCount(count, FOLLOWING_COPY.LISTING, FOLLOWING_COPY.LISTINGS);
}

export function formatSellerRating(rating: number): string {
  return rating.toFixed(FOLLOWING_RULES.RATING_DECIMALS);
}

export function getSellerInitials(name: string): string {
  return name
    .trim()
    .split(FOLLOWING_RULES.WORD_SEPARATOR)
    .slice(DASHBOARD_RULES.EMPTY_COUNT, FOLLOWING_RULES.MAX_INITIALS)
    .map((word) => word.charAt(DASHBOARD_RULES.EMPTY_COUNT))
    .join("")
    .toUpperCase();
}

/** The stored count includes the current user. */
export function getVisibleFollowerCount(
  followers: number,
  isFollowing: boolean
): number {
  return isFollowing
    ? followers
    : Math.max(
        DASHBOARD_RULES.EMPTY_COUNT,
        followers - FOLLOWING_RULES.FOLLOWER_DELTA
      );
}

export function getFollowCta(isFollowing: boolean): string {
  return isFollowing ? FOLLOWING_COPY.FOLLOWING_CTA : FOLLOWING_COPY.FOLLOW_CTA;
}

export function formatFollowMessage(name: string, isFollowing: boolean): string {
  const prefix = isFollowing
    ? FOLLOWING_COPY.FOLLOWED
    : FOLLOWING_COPY.UNFOLLOWED;
  return `${prefix} ${name}`;
}

export function toggleSellerId(
  ids: readonly string[],
  id: string
): readonly string[] {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

export function excludeSellers(
  sellers: readonly FollowedSeller[],
  hiddenIds: readonly string[]
): readonly FollowedSeller[] {
  return sellers.filter((seller) => !hiddenIds.includes(seller.id));
}
