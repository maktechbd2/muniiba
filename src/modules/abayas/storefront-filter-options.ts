import { ABAYAS_COUNTS, ABAYAS_PRICE_TIERS } from "./constants";
import type {
  AbayaCatalogProduct,
  AbayaFilterDefinition,
  AbayaFilterKey,
} from "./types";

export const STOREFRONT_SIZE_OPTIONS = [
  "One Size",
  "0",
  "2",
  "4",
  "6",
  "8",
  "10",
  "12",
  "14",
  "16",
  "18",
  "20",
  "XXL",
  "XL",
  "L",
  "M",
  "S",
  "XS",
] as const;

export const STOREFRONT_CONDITION_OPTIONS = [
  "Fair",
  "Good",
  "Like New",
  "New with Tags",
] as const;

export const STOREFRONT_PRICE_TIER_OPTIONS = [
  ABAYAS_PRICE_TIERS.OVER_200,
  ABAYAS_PRICE_TIERS.BETWEEN_100_200,
  ABAYAS_PRICE_TIERS.BETWEEN_50_100,
  ABAYAS_PRICE_TIERS.BETWEEN_25_50,
  ABAYAS_PRICE_TIERS.UNDER_25,
] as const;

export const STOREFRONT_SLEEVE_LENGTH_OPTIONS = [
  "Long Sleeve",
  "3/4 Sleeve",
  "Short Sleeve",
  "Sleeveless",
] as const;

export const STOREFRONT_SHEERNESS_OPTIONS = [
  "Sheer",
  "Slightly Sheer",
  "Lined",
  "Opaque",
] as const;

export const STOREFRONT_LENGTH_OPTIONS = [
  "Floor Length",
  "Ankle Length",
  "Midi",
  "Knee Length",
  "Above Knee",
] as const;

export const STOREFRONT_FIT_OPTIONS = ["Fitted", "Relaxed", "Loose"] as const;

export const STOREFRONT_OCCASION_OPTIONS = [
  "Party",
  "Nikah",
  "Wedding",
  "Eid",
  "Work",
  "Everyday",
] as const;

export const STOREFRONT_COLOR_OPTIONS = [
  "Black",
  "White",
  "Cream",
  "Beige",
  "Brown",
  "Grey",
  "Navy",
  "Blue",
  "Green",
  "Pink",
  "Red",
  "Purple",
  "Yellow",
  "Orange",
  "Other",
] as const;

export const STOREFRONT_FABRIC_OPTIONS = [
  "Other",
  "Knit",
  "Denim",
  "Wool",
  "Viscose",
  "Polyester",
  "Jersey",
  "Crepe",
  "Satin",
  "Silk",
  "Georgette",
  "Chiffon",
  "Linen",
  "Cotton",
] as const;

export const STOREFRONT_FILTER_LABELS: Readonly<Record<AbayaFilterKey, string>> =
  {
    size: "Size",
    condition: "Condition",
    price: "Price",
    sleeveLength: "Sleeve Length",
    sheerness: "Sheerness",
    length: "Length",
    fit: "Fit",
    occasion: "Occasion",
    color: "Color",
    brand: "Brand",
    fabric: "Fabric",
  };

const FULL_APPAREL_FILTER_KEYS: readonly AbayaFilterKey[] = [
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

export const CATEGORY_FILTER_KEYS: Readonly<
  Record<string, readonly AbayaFilterKey[]>
> = {
  abayas: FULL_APPAREL_FILTER_KEYS,
  dresses: FULL_APPAREL_FILTER_KEYS,
  jilbabs: FULL_APPAREL_FILTER_KEYS,
  diracs: FULL_APPAREL_FILTER_KEYS,
  hijabs: ["size", "condition", "price", "sheerness", "color", "brand", "fabric"],
  tops: [
    "size",
    "condition",
    "price",
    "sleeveLength",
    "sheerness",
    "fit",
    "color",
    "brand",
    "fabric",
  ],
  skirts: [
    "size",
    "condition",
    "price",
    "length",
    "fit",
    "occasion",
    "color",
    "brand",
    "fabric",
  ],
  trousers: [
    "size",
    "condition",
    "price",
    "length",
    "fit",
    "color",
    "brand",
    "fabric",
  ],
  workwear: [
    "size",
    "condition",
    "price",
    "sleeveLength",
    "sheerness",
    "length",
    "fit",
    "color",
    "brand",
    "fabric",
  ],
  activewear: [
    "size",
    "condition",
    "price",
    "sleeveLength",
    "length",
    "fit",
    "color",
    "brand",
    "fabric",
  ],
  swimwear: [
    "size",
    "condition",
    "price",
    "sleeveLength",
    "fit",
    "color",
    "brand",
    "fabric",
  ],
  "occasion-wear": FULL_APPAREL_FILTER_KEYS,
  outerwear: [
    "size",
    "condition",
    "price",
    "sleeveLength",
    "length",
    "fit",
    "color",
    "brand",
    "fabric",
  ],
  accessories: ["condition", "price", "color", "brand", "fabric"],
};

const STOREFRONT_OPTIONS_BY_KEY: Readonly<
  Record<Exclude<AbayaFilterKey, "brand">, readonly string[]>
> = {
  size: STOREFRONT_SIZE_OPTIONS,
  condition: STOREFRONT_CONDITION_OPTIONS,
  price: STOREFRONT_PRICE_TIER_OPTIONS,
  sleeveLength: STOREFRONT_SLEEVE_LENGTH_OPTIONS,
  sheerness: STOREFRONT_SHEERNESS_OPTIONS,
  length: STOREFRONT_LENGTH_OPTIONS,
  fit: STOREFRONT_FIT_OPTIONS,
  occasion: STOREFRONT_OCCASION_OPTIONS,
  color: STOREFRONT_COLOR_OPTIONS,
  fabric: STOREFRONT_FABRIC_OPTIONS,
};

export const STOREFRONT_PRICE_BOUNDS = {
  MIN_LABEL: "Minimum Price",
  MAX_LABEL: "Maximum Price",
  MIN_CHIP_PREFIX: "Min ",
  MAX_CHIP_PREFIX: "Max ",
} as const;

export function listingCategoryToSlug(category: string): string {
  return category.trim().toLowerCase().replaceAll(" ", "-");
}

export function getCategoryFilterKeys(
  categorySlug: string
): readonly AbayaFilterKey[] {
  return CATEGORY_FILTER_KEYS[categorySlug] ?? FULL_APPAREL_FILTER_KEYS;
}

export function collectStorefrontBrands(
  products: readonly AbayaCatalogProduct[]
): readonly string[] {
  const brands = new Set<string>();
  for (const product of products) {
    for (const brand of product.attributes.brands) {
      const trimmed = brand.trim();
      if (trimmed) {
        brands.add(trimmed);
      }
    }
  }
  return [...brands].sort((left, right) => left.localeCompare(right));
}

export function getStorefrontFilterDefinitions(
  categorySlug: string,
  brandOptions: readonly string[]
): readonly AbayaFilterDefinition[] {
  return getCategoryFilterKeys(categorySlug).map((key) => ({
    key,
    label: STOREFRONT_FILTER_LABELS[key],
    options: key === "brand" ? brandOptions : STOREFRONT_OPTIONS_BY_KEY[key],
  }));
}

export function getPriceRangeForAmount(price: number): string {
  if (price < ABAYAS_COUNTS.PRICE_UNDER_25_MAX) {
    return ABAYAS_PRICE_TIERS.UNDER_25;
  }
  if (price < ABAYAS_COUNTS.PRICE_UNDER_50_MAX) {
    return ABAYAS_PRICE_TIERS.BETWEEN_25_50;
  }
  if (price < ABAYAS_COUNTS.PRICE_UNDER_100_MAX) {
    return ABAYAS_PRICE_TIERS.BETWEEN_50_100;
  }
  if (price <= ABAYAS_COUNTS.PRICE_UNDER_200_MAX) {
    return ABAYAS_PRICE_TIERS.BETWEEN_100_200;
  }
  return ABAYAS_PRICE_TIERS.OVER_200;
}

export function parsePriceBound(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed < ABAYAS_COUNTS.EMPTY_COUNT) {
    return null;
  }
  return parsed;
}

export const ABAYAS_FILTER_DEFINITIONS: readonly AbayaFilterDefinition[] =
  getStorefrontFilterDefinitions("abayas", []);
