import {
  CATEGORY_SECTION_COPY,
  LANDING_BREAKPOINTS,
  LANDING_CAROUSEL,
  LANDING_COUNTS,
  LANDING_CURRENCY,
  SELLERS_SECTION_COPY,
} from "./constants";
import type { CarouselDirection, LandingProductCard } from "./types";

export function formatLandingPrice(amountDollars: number): string {
  return `${LANDING_CURRENCY.SYMBOL}${amountDollars}`;
}

export function formatCategoryPieceCount(count: number): string {
  const unit =
    count === LANDING_COUNTS.SINGULAR_COUNT
      ? CATEGORY_SECTION_COPY.SINGULAR_PIECE_LABEL
      : CATEGORY_SECTION_COPY.PLURAL_PIECE_LABEL;
  return `${count} ${unit}`;
}

export function formatSellerMeta(pieceCount: number, city: string): string {
  const unit =
    pieceCount === LANDING_COUNTS.SINGULAR_COUNT
      ? SELLERS_SECTION_COPY.SINGULAR_PIECE_LABEL
      : SELLERS_SECTION_COPY.PLURAL_PIECE_LABEL;
  return `${pieceCount} ${unit} ${SELLERS_SECTION_COPY.META_SEPARATOR} ${city}`;
}

function matchesSearchQuery(
  product: LandingProductCard,
  normalizedQuery: string
): boolean {
  if (!normalizedQuery) {
    return true;
  }
  const searchable =
    `${product.title} ${product.meta} ${product.categorySlug}`.toLowerCase();
  return searchable.includes(normalizedQuery);
}

function matchesCategorySlug(
  product: LandingProductCard,
  categorySlug: string | null
): boolean {
  if (!categorySlug) {
    return true;
  }
  return product.categorySlug === categorySlug;
}

export function filterLandingProducts(
  products: readonly LandingProductCard[],
  query: string,
  categorySlug: string | null
): readonly LandingProductCard[] {
  const normalizedQuery = query.trim().toLowerCase();
  return products.filter(
    (product) =>
      matchesCategorySlug(product, categorySlug) &&
      matchesSearchQuery(product, normalizedQuery)
  );
}

export function computeMaxCarouselIndex(
  totalItems: number,
  visibleCount: number
): number {
  return Math.max(LANDING_CAROUSEL.INITIAL_INDEX, totalItems - visibleCount);
}

export function computeNextCarouselIndex(
  currentIndex: number,
  direction: CarouselDirection,
  totalItems: number,
  visibleCount: number
): number {
  const maxIndex = computeMaxCarouselIndex(totalItems, visibleCount);
  const delta =
    direction === "next" ? LANDING_CAROUSEL.STEP : -LANDING_CAROUSEL.STEP;
  return Math.min(
    maxIndex,
    Math.max(LANDING_CAROUSEL.INITIAL_INDEX, currentIndex + delta)
  );
}

export function resolveVisibleCarouselCount(viewportWidth: number): number {
  if (viewportWidth >= LANDING_BREAKPOINTS.DESKTOP_MIN_PX) {
    return LANDING_CAROUSEL.DESKTOP_VISIBLE_COUNT;
  }
  if (viewportWidth >= LANDING_BREAKPOINTS.LAPTOP_MIN_PX) {
    return LANDING_CAROUSEL.LAPTOP_VISIBLE_COUNT;
  }
  if (viewportWidth >= LANDING_BREAKPOINTS.TABLET_MIN_PX) {
    return LANDING_CAROUSEL.TABLET_VISIBLE_COUNT;
  }
  if (viewportWidth >= LANDING_BREAKPOINTS.MOBILE_LARGE_MIN_PX) {
    return LANDING_CAROUSEL.MOBILE_LARGE_VISIBLE_COUNT;
  }
  return LANDING_CAROUSEL.MOBILE_SMALL_VISIBLE_COUNT;
}

export function toggleIdInSet(
  ids: ReadonlySet<string>,
  id: string
): ReadonlySet<string> {
  const next = new Set(ids);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

export function formatBadgeCounter(count: number): string {
  if (count > LANDING_COUNTS.MAX_BADGE_DISPLAY) {
    return `${LANDING_COUNTS.MAX_BADGE_DISPLAY}+`;
  }
  return String(count);
}
