import { ABAYAS_COUNTS, ABAYAS_CURRENCY } from "./constants";
import type {
  AbayaActiveFilterChip,
  AbayaCatalogCriteria,
  AbayaCatalogProduct,
  AbayaFilterKey,
  AbayaFilterSelections,
} from "./types";

const FILTER_KEY_ORDER: readonly AbayaFilterKey[] = [
  "size",
  "condition",
  "price",
  "sleeveLength",
  "sheerness",
  "length",
  "fit",
  "occasion",
  "color",
  "brand",
  "fabric",
];

export function formatAbayaPrice(amount: number): string {
  return `${ABAYAS_CURRENCY.SYMBOL}${amount}`;
}

export function toggleAbayaIdInSet(
  current: ReadonlySet<string>,
  id: string
): Set<string> {
  const next = new Set(current);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

function getAttributeValuesForKey(
  product: AbayaCatalogProduct,
  key: AbayaFilterKey
): readonly string[] {
  switch (key) {
    case "size":
      return [product.attributes.size];
    case "condition":
      return [product.attributes.condition];
    case "price":
      return [product.attributes.priceRange];
    case "sleeveLength":
      return [product.attributes.sleeveLength];
    case "sheerness":
      return [product.attributes.sheerness];
    case "length":
      return [product.attributes.length];
    case "fit":
      return [product.attributes.fit];
    case "occasion":
      return [product.attributes.occasion];
    case "color":
      return [product.attributes.color];
    case "brand":
      return product.attributes.brands;
    case "fabric":
      return [product.attributes.fabric];
  }
}

function matchesSearchQuery(
  product: AbayaCatalogProduct,
  normalizedQuery: string
): boolean {
  if (!normalizedQuery) {
    return true;
  }

  const searchableText = [
    product.title,
    product.seller,
    product.attributes.color,
    product.attributes.fabric,
    product.attributes.occasion,
    ...product.attributes.brands,
  ]
    .join(" ")
    .toLowerCase();

  return searchableText.includes(normalizedQuery);
}

function matchesFilterSelections(
  product: AbayaCatalogProduct,
  selections: AbayaFilterSelections
): boolean {
  for (const key of FILTER_KEY_ORDER) {
    const selectedValues = selections[key];
    if (!selectedValues || selectedValues.length === ABAYAS_COUNTS.EMPTY_COUNT) {
      continue;
    }

    const productValues = getAttributeValuesForKey(product, key);
    const hasMatch = selectedValues.some((value) =>
      productValues.includes(value)
    );
    if (!hasMatch) {
      return false;
    }
  }
  return true;
}

function matchesPriceBounds(
  product: AbayaCatalogProduct,
  minPrice: number | null | undefined,
  maxPrice: number | null | undefined
): boolean {
  if (minPrice != null && product.price < minPrice) {
    return false;
  }
  if (maxPrice != null && product.price > maxPrice) {
    return false;
  }
  return true;
}

export function filterAbayasCatalog(
  products: readonly AbayaCatalogProduct[],
  criteria: AbayaCatalogCriteria
): readonly AbayaCatalogProduct[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();
  return products.filter(
    (product) =>
      matchesSearchQuery(product, normalizedQuery) &&
      matchesFilterSelections(product, criteria.selections) &&
      matchesPriceBounds(product, criteria.minPrice, criteria.maxPrice)
  );
}

export function flattenActiveFilterChips(
  selections: AbayaFilterSelections
): readonly AbayaActiveFilterChip[] {
  const chips: AbayaActiveFilterChip[] = [];
  for (const filterKey of FILTER_KEY_ORDER) {
    const values = selections[filterKey];
    if (!values) {
      continue;
    }
    for (const value of values) {
      chips.push({ filterKey, value });
    }
  }
  return chips;
}

export function toggleSelectionValue(
  selections: AbayaFilterSelections,
  filterKey: AbayaFilterKey,
  value: string
): AbayaFilterSelections {
  const existing = selections[filterKey] ?? [];
  const nextValues = existing.includes(value)
    ? existing.filter((entry) => entry !== value)
    : [...existing, value];

  return {
    ...selections,
    [filterKey]: nextValues,
  };
}

export function removeSelectionValue(
  selections: AbayaFilterSelections,
  filterKey: AbayaFilterKey,
  value: string
): AbayaFilterSelections {
  const existing = selections[filterKey];
  if (!existing) {
    return selections;
  }

  return {
    ...selections,
    [filterKey]: existing.filter((entry) => entry !== value),
  };
}
