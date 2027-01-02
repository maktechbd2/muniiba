import { ABAYAS_ROUTES } from "@/modules/abayas/constants";
import { getAbayaFilterAttributes } from "@/modules/abayas/data";
import { getPriceRangeForAmount } from "@/modules/abayas/storefront-filter-options";
import type {
  AbayaCatalogProduct,
  AbayaProductAttributes,
} from "@/modules/abayas/types";
import {
  CATEGORY_SECTION_COPY,
  LANDING_BREAKPOINTS,
  LANDING_CAROUSEL,
  LANDING_COUNTS,
  LANDING_CURRENCY,
  LANDING_ROUTES,
  SELLERS_SECTION_COPY,
} from "./constants";
import type { CarouselDirection, LandingProductCard } from "./types";

const DEFAULT_CATEGORY_SELLER = "Noor Collection";
const DEFAULT_CATEGORY_SIZE = "M";

const DEFAULT_CATEGORY_PRICE = 185;

const DEFAULT_CATEGORY_ATTRIBUTES: AbayaProductAttributes = {
  size: DEFAULT_CATEGORY_SIZE,
  condition: "New with Tags",
  priceRange: getPriceRangeForAmount(DEFAULT_CATEGORY_PRICE),
  sleeveLength: "Long Sleeve",
  sheerness: "Opaque",
  length: "Ankle Length",
  fit: "Relaxed",
  occasion: "Everyday",
  color: "Black",
  brands: ["Supreme", DEFAULT_CATEGORY_SELLER],
  fabric: "Crepe",
};

const CATALOG_DETAIL_SLUG_PATTERN = /^abaya-(.+)-\d+$/;

export function getProductSlug(href: string): string {
  let slug = href;
  if (slug.startsWith(LANDING_ROUTES.PRODUCT_PREFIX)) {
    slug = slug.slice(LANDING_ROUTES.PRODUCT_PREFIX.length);
  } else if (slug.startsWith(ABAYAS_ROUTES.PRODUCT_PREFIX)) {
    slug = slug.slice(ABAYAS_ROUTES.PRODUCT_PREFIX.length);
  }

  const catalogMatch = slug.match(CATALOG_DETAIL_SLUG_PATTERN);
  return catalogMatch?.[1] ?? slug;
}

export function toCategoryFilterProduct(
  product: LandingProductCard
): AbayaCatalogProduct {
  const slug = getProductSlug(product.href);
  const attributes = {
    ...(getAbayaFilterAttributes(slug) ?? DEFAULT_CATEGORY_ATTRIBUTES),
    priceRange: getPriceRangeForAmount(product.priceDollars),
  };

  return {
    id: product.id,
    slug,
    title: product.title,
    size: attributes.size,
    seller: DEFAULT_CATEGORY_SELLER,
    price: product.priceDollars,
    compareAtPrice: product.compareAtDollars,
    badge: product.badge,
    imageSrc: product.imageSrc,
    imageAlt: product.title,
    attributes,
  };
}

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

export function getUniqueCategoryProducts(
  products: readonly LandingProductCard[],
  categorySlug: string
): readonly LandingProductCard[] {
  const seen = new Set<string>();
  const uniqueProducts: LandingProductCard[] = [];

  for (const product of products) {
    if (product.categorySlug !== categorySlug) {
      continue;
    }

    const key = `${product.title}|${product.imageSrc}|${product.categorySlug}`;
    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    uniqueProducts.push(product);
  }

  return uniqueProducts;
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
