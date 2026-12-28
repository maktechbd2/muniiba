import {
  SHOP_PREVIEW_COUNTS,
  SHOP_PREVIEW_DEFAULTS,
  SHOP_PREVIEW_PRICE_RANGES,
} from "./constants";
import type {
  ShopPreviewActiveChip,
  ShopPreviewFilterKey,
  ShopPreviewFilterSelections,
  ShopPreviewProduct,
} from "./types";

const UNSAFE_QUERY_CHARS_PATTERN = /[<>'"`\\]/g;

export const SHOP_PREVIEW_FILTER_KEYS: readonly ShopPreviewFilterKey[] = [
  "category",
  "brand",
  "price",
  "size",
  "color",
  "condition",
];

export function createEmptyShopFilters(): ShopPreviewFilterSelections {
  return {
    category: [],
    brand: [],
    price: [],
    size: [],
    color: [],
    condition: [],
  };
}

export function createInitialShopFilters(): ShopPreviewFilterSelections {
  return {
    ...createEmptyShopFilters(),
    brand: [SHOP_PREVIEW_DEFAULTS.INITIAL_BRAND_CHIP],
  };
}

export function sanitizeShopSearchQuery(rawQuery: string): string {
  return rawQuery
    .replace(UNSAFE_QUERY_CHARS_PATTERN, "")
    .trim()
    .slice(
      SHOP_PREVIEW_COUNTS.EMPTY_COUNT,
      SHOP_PREVIEW_COUNTS.MAX_QUERY_LENGTH
    );
}

export function toggleShopFilterOption(
  selections: ShopPreviewFilterSelections,
  key: ShopPreviewFilterKey,
  option: string
): ShopPreviewFilterSelections {
  const current = selections[key];
  const nextValues = current.includes(option)
    ? current.filter((item) => item !== option)
    : [...current, option];

  return {
    ...selections,
    [key]: nextValues,
  };
}

export function removeShopFilterOption(
  selections: ShopPreviewFilterSelections,
  key: ShopPreviewFilterKey,
  option: string
): ShopPreviewFilterSelections {
  return {
    ...selections,
    [key]: selections[key].filter((item) => item !== option),
  };
}

export function buildShopActiveChips(
  selections: ShopPreviewFilterSelections
): readonly ShopPreviewActiveChip[] {
  const chips: ShopPreviewActiveChip[] = [];

  for (const key of SHOP_PREVIEW_FILTER_KEYS) {
    for (const value of selections[key]) {
      chips.push({ filterKey: key, value });
    }
  }

  return chips;
}

export function hasActiveShopFilters(
  selections: ShopPreviewFilterSelections,
  submittedQuery: string
): boolean {
  if (submittedQuery.length > SHOP_PREVIEW_COUNTS.EMPTY_COUNT) {
    return true;
  }

  return SHOP_PREVIEW_FILTER_KEYS.some(
    (key) => selections[key].length > SHOP_PREVIEW_COUNTS.EMPTY_COUNT
  );
}

function matchesPriceOption(price: number, option: string): boolean {
  if (option === SHOP_PREVIEW_PRICE_RANGES.UNDER_150) {
    return price < SHOP_PREVIEW_COUNTS.PRICE_LOW_MAX;
  }
  if (option === SHOP_PREVIEW_PRICE_RANGES.MID_RANGE) {
    return (
      price >= SHOP_PREVIEW_COUNTS.PRICE_LOW_MAX &&
      price <= SHOP_PREVIEW_COUNTS.PRICE_MID_MAX
    );
  }
  if (option === SHOP_PREVIEW_PRICE_RANGES.OVER_200) {
    return price > SHOP_PREVIEW_COUNTS.PRICE_MID_MAX;
  }
  return true;
}

function matchesOptionList(
  selected: readonly string[],
  candidateValue: string
): boolean {
  if (selected.length === SHOP_PREVIEW_COUNTS.EMPTY_COUNT) {
    return true;
  }
  return selected.includes(candidateValue);
}

function matchesProductQuery(
  product: ShopPreviewProduct,
  normalizedQuery: string
): boolean {
  if (normalizedQuery.length === SHOP_PREVIEW_COUNTS.EMPTY_COUNT) {
    return true;
  }
  const searchable =
    `${product.title} ${product.seller} ${product.shopCategory} ${product.attributes.color}`.toLowerCase();
  return searchable.includes(normalizedQuery);
}

function matchesProductFilters(
  product: ShopPreviewProduct,
  selections: ShopPreviewFilterSelections
): boolean {
  const priceMatch =
    selections.price.length === SHOP_PREVIEW_COUNTS.EMPTY_COUNT ||
    selections.price.some((option) =>
      matchesPriceOption(product.price, option)
    );

  const brandMatch =
    selections.brand.length === SHOP_PREVIEW_COUNTS.EMPTY_COUNT ||
    selections.brand.some((selectedBrand) =>
      product.attributes.brands.includes(selectedBrand)
    );

  return (
    priceMatch &&
    brandMatch &&
    matchesOptionList(selections.category, product.shopCategory) &&
    matchesOptionList(selections.size, product.size) &&
    matchesOptionList(selections.color, product.attributes.color) &&
    matchesOptionList(selections.condition, product.attributes.condition)
  );
}

export function filterShopPreviewProducts(
  products: readonly ShopPreviewProduct[],
  selections: ShopPreviewFilterSelections,
  submittedQuery: string
): readonly ShopPreviewProduct[] {
  const normalizedQuery = sanitizeShopSearchQuery(submittedQuery).toLowerCase();

  return products.filter(
    (product) =>
      matchesProductQuery(product, normalizedQuery) &&
      matchesProductFilters(product, selections)
  );
}

export function formatFollowerCount(count: number): string {
  return String(count);
}
