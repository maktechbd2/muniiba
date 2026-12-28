import { ABAYAS_CATALOG_PRODUCTS } from "@/modules/abayas/data";
import { LANDING_COUNTS } from "@/modules/landing/constants";
import { DEFAULT_WISHLISTED_IDS } from "@/modules/landing/data";

const LAST_CATALOG_ROW_IDS = ABAYAS_CATALOG_PRODUCTS.slice(
  -LANDING_COUNTS.PRODUCTS_PER_ROW
).map(({ id }) => id);

/** Demo favourites for a first visit: the 4 rows x 5 cards in Figma 99:18478. */
export const DEFAULT_WISHLIST_IDS: readonly string[] = [
  ...DEFAULT_WISHLISTED_IDS,
  ...LAST_CATALOG_ROW_IDS,
];
