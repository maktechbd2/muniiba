import { toPaisa, fromPaisa } from "@/shared/utils/money";
import type { CatalogFilter, CatalogSortOption } from "./types";

const VALID_SORTS: readonly CatalogSortOption[] = [
  "featured",
  "newest",
  "price_asc",
  "price_desc",
  "rating",
];

export const DEFAULT_CATALOG_FILTER: Readonly<CatalogFilter> = {
  sort: "featured",
  page: 1,
  limit: 24,
};

type SearchParamsInput =
  | URLSearchParams
  | Record<string, string | string[] | undefined>;

function readParam(input: SearchParamsInput, key: string): string | undefined {
  if (input instanceof URLSearchParams) {
    const val = input.get(key);
    return val ?? undefined;
  }
  const raw = input[key];
  return Array.isArray(raw) ? raw[0] : raw;
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const num = Number.parseInt(raw, 10);
  return Number.isFinite(num) && num >= 1 ? num : fallback;
}

function parsePriceToPaisa(raw: string | undefined): number | undefined {
  if (!raw) return undefined;
  const num = Number(raw);
  if (!Number.isFinite(num) || num < 0) return undefined;
  return toPaisa(num);
}

/**
 * Pure URL searchParams -> CatalogFilter parser.
 * URL exposes human-readable BDT (`minPrice=500`), while domain filter uses integer paisa (`50000`).
 */
export function parseCatalogFilter(input: SearchParamsInput): CatalogFilter {
  const q = readParam(input, "q")?.trim() || undefined;
  const category = readParam(input, "category")?.trim() || undefined;
  const minPricePaisa = parsePriceToPaisa(readParam(input, "minPrice"));
  const maxPricePaisa = parsePriceToPaisa(readParam(input, "maxPrice"));
  const inStockRaw = readParam(input, "inStock");
  const inStockOnly = inStockRaw === "true" || inStockRaw === "1" || undefined;

  const sortRaw = readParam(input, "sort");
  const sort: CatalogSortOption =
    sortRaw && (VALID_SORTS as readonly string[]).includes(sortRaw)
      ? (sortRaw as CatalogSortOption)
      : DEFAULT_CATALOG_FILTER.sort;

  const page = parsePositiveInt(readParam(input, "page"), DEFAULT_CATALOG_FILTER.page);
  const limit = Math.min(
    60,
    parsePositiveInt(readParam(input, "limit"), DEFAULT_CATALOG_FILTER.limit)
  );

  // Swap if user entered min > max
  const normalizedMin =
    minPricePaisa !== undefined &&
    maxPricePaisa !== undefined &&
    minPricePaisa > maxPricePaisa
      ? maxPricePaisa
      : minPricePaisa;

  const normalizedMax =
    minPricePaisa !== undefined &&
    maxPricePaisa !== undefined &&
    minPricePaisa > maxPricePaisa
      ? minPricePaisa
      : maxPricePaisa;

  return {
    ...(q ? { q } : {}),
    ...(category ? { category } : {}),
    ...(normalizedMin !== undefined ? { minPricePaisa: normalizedMin } : {}),
    ...(normalizedMax !== undefined ? { maxPricePaisa: normalizedMax } : {}),
    ...(inStockOnly ? { inStockOnly } : {}),
    sort,
    page,
    limit,
  };
}

/**
 * Pure CatalogFilter -> URLSearchParams serializer (omits default values to keep URLs clean).
 */
export function serializeCatalogFilter(
  filter: Partial<CatalogFilter>
): URLSearchParams {
  const params = new URLSearchParams();

  if (filter.q?.trim()) params.set("q", filter.q.trim());
  if (filter.category?.trim()) params.set("category", filter.category.trim());
  if (filter.minPricePaisa !== undefined) {
    params.set("minPrice", String(fromPaisa(filter.minPricePaisa)));
  }
  if (filter.maxPricePaisa !== undefined) {
    params.set("maxPrice", String(fromPaisa(filter.maxPricePaisa)));
  }
  if (filter.inStockOnly) params.set("inStock", "1");
  if (filter.sort && filter.sort !== DEFAULT_CATALOG_FILTER.sort) {
    params.set("sort", filter.sort);
  }
  if (filter.page && filter.page > 1) {
    params.set("page", String(filter.page));
  }
  if (filter.limit && filter.limit !== DEFAULT_CATALOG_FILTER.limit) {
    params.set("limit", String(filter.limit));
  }

  return params;
}

/**
 * Converts a UI CatalogFilter into backend API query parameters (snake_case + paisa).
 */
export function toCatalogApiQuery(
  filter: Partial<CatalogFilter>
): URLSearchParams {
  const params = new URLSearchParams();

  if (filter.q?.trim()) params.set("q", filter.q.trim());
  if (filter.category?.trim()) params.set("category", filter.category.trim());
  if (filter.minPricePaisa !== undefined) {
    params.set("min_price_paisa", String(filter.minPricePaisa));
  }
  if (filter.maxPricePaisa !== undefined) {
    params.set("max_price_paisa", String(filter.maxPricePaisa));
  }
  if (filter.inStockOnly) params.set("in_stock", "true");
  params.set("sort", filter.sort ?? DEFAULT_CATALOG_FILTER.sort);
  params.set("page", String(filter.page ?? DEFAULT_CATALOG_FILTER.page));
  params.set("limit", String(filter.limit ?? DEFAULT_CATALOG_FILTER.limit));

  return params;
}
