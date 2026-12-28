import { ABAYAS_CATALOG_PRODUCTS } from "@/modules/abayas/data";
import {
  RECENTLY_VIEWED_PRODUCTS,
  SUGGESTED_PRODUCTS,
  YOU_LIKES_PRODUCTS,
} from "@/modules/landing/data";
import type { LandingProductCard } from "@/modules/landing/types";
import { SHOP_PREVIEW_PRODUCTS } from "@/modules/shop-preview/data";
import { toFavouriteCard, toLandingFavouriteCard } from "./utils";

const LANDING_FAVOURITES = [
  ...SUGGESTED_PRODUCTS,
  ...RECENTLY_VIEWED_PRODUCTS,
  ...YOU_LIKES_PRODUCTS,
].map(toLandingFavouriteCard);

const CATALOG_FAVOURITES = [
  ...ABAYAS_CATALOG_PRODUCTS,
  ...SHOP_PREVIEW_PRODUCTS,
].map(toFavouriteCard);

/** Every product that can be hearted anywhere in the storefront. */
export const FAVOURITE_PRODUCTS_BY_ID: ReadonlyMap<string, LandingProductCard> =
  new Map(
    [...LANDING_FAVOURITES, ...CATALOG_FAVOURITES].map((product) => [
      product.id,
      product,
    ])
  );
