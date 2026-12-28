import {
  SELLERS_PAGE_ASSETS,
  SELLERS_PAGE_COPY,
  SELLERS_PAGE_COUNTS,
  SELLERS_PAGE_ROUTES,
} from "./constants";
import type { SellerDirectoryEntry } from "./types";

const SELLER_CATEGORY_GROUPS: readonly (readonly string[])[] = [
  ["abayas", "dresses", "occasion-wear", "hijabs"],
  ["abayas", "hijabs", "outerwear", "workwear"],
  ["dresses", "diracs", "occasion-wear", "accessories"],
  ["tops", "skirts", "trousers", "workwear"],
  ["abayas", "dresses", "outerwear", "accessories"],
  ["diracs", "hijabs", "occasion-wear", "dresses"],
  ["workwear", "trousers", "tops", "outerwear"],
  ["skirts", "tops", "hijabs", "accessories"],
  ["abayas", "occasion-wear", "dresses", "accessories"],
  ["diracs", "dresses", "hijabs", "outerwear"],
  ["trousers", "skirts", "workwear", "tops"],
  ["abayas", "hijabs", "outerwear", "accessories"],
];

function createSellerDirectoryEntry(
  categorySlugs: readonly string[],
  index: number
): SellerDirectoryEntry {
  const sequenceNumber = index + SELLERS_PAGE_COUNTS.SINGULAR_PIECE_COUNT;
  const id = `seller-directory-${sequenceNumber}`;

  return {
    id,
    name: SELLERS_PAGE_COPY.DEFAULT_SELLER_NAME,
    specialty: SELLERS_PAGE_COPY.DEFAULT_SPECIALTY,
    pieceCount: SELLERS_PAGE_COUNTS.DEFAULT_PIECE_COUNT,
    city: SELLERS_PAGE_COPY.DEFAULT_CITY,
    imageSrc: SELLERS_PAGE_ASSETS.CLOSET_IMAGE,
    href: `${SELLERS_PAGE_ROUTES.SELLER_DETAIL_PREFIX}${id}`,
    categorySlugs,
  };
}

export const SELLER_DIRECTORY_LIST: readonly SellerDirectoryEntry[] =
  SELLER_CATEGORY_GROUPS.map(createSellerDirectoryEntry);
