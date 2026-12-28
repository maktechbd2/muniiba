import { SELLERS_PAGE_COPY, SELLERS_PAGE_COUNTS } from "./constants";
import type {
  SellerDirectoryEntry,
  SellerFilterCriteria,
  SellerFollowAnnouncement,
} from "./types";

export function formatSellerPiecesMeta(
  pieceCount: number,
  city: string
): string {
  const unit =
    pieceCount === SELLERS_PAGE_COUNTS.SINGULAR_PIECE_COUNT
      ? SELLERS_PAGE_COPY.SINGULAR_PIECE_LABEL
      : SELLERS_PAGE_COPY.PLURAL_PIECE_LABEL;
  return `${pieceCount} ${unit} ${SELLERS_PAGE_COPY.META_SEPARATOR} ${city}`;
}

export function toggleSellerIdInSet(
  current: ReadonlySet<string>,
  sellerId: string
): ReadonlySet<string> {
  const next = new Set(current);
  if (next.has(sellerId)) {
    next.delete(sellerId);
  } else {
    next.add(sellerId);
  }
  return next;
}

function matchesSearchText(
  seller: SellerDirectoryEntry,
  normalizedQuery: string
): boolean {
  if (!normalizedQuery) {
    return true;
  }

  const searchableText = [
    seller.name,
    seller.specialty,
    seller.city,
    ...seller.categorySlugs,
  ]
    .join(" ")
    .toLowerCase();

  return searchableText.includes(normalizedQuery);
}

function matchesCategory(
  seller: SellerDirectoryEntry,
  categorySlug: string | null
): boolean {
  if (!categorySlug) {
    return true;
  }

  return seller.categorySlugs.includes(categorySlug);
}

export function matchesSellerCriteria(
  seller: SellerDirectoryEntry,
  criteria: SellerFilterCriteria
): boolean {
  const normalizedQuery = criteria.query.trim().toLowerCase();
  return (
    matchesCategory(seller, criteria.categorySlug) &&
    matchesSearchText(seller, normalizedQuery)
  );
}

export function filterSellerDirectory(
  sellers: readonly SellerDirectoryEntry[],
  criteria: SellerFilterCriteria
): readonly SellerDirectoryEntry[] {
  return sellers.filter((seller) => matchesSellerCriteria(seller, criteria));
}

export function buildActiveSellerFilterSummary(
  query: string,
  categoryLabel: string | null
): string {
  const segments: string[] = [];
  if (query) {
    segments.push(`"${query}"`);
  }
  if (categoryLabel) {
    segments.push(categoryLabel);
  }
  return segments.join(SELLERS_PAGE_COPY.FILTER_SUMMARY_SEPARATOR);
}

export function formatFollowAnnouncement(
  announcement: SellerFollowAnnouncement | null
): string {
  if (!announcement) {
    return "";
  }

  const prefix = announcement.isNowFollowing
    ? SELLERS_PAGE_COPY.FOLLOW_ANNOUNCEMENT_FOLLOWED
    : SELLERS_PAGE_COPY.FOLLOW_ANNOUNCEMENT_UNFOLLOWED;
  return `${prefix} ${announcement.sellerName}`;
}
