"use client";

import { useMemo } from "react";
import { useWishlist } from "@/modules/customers/use-wishlist";
import type { LandingProductCard } from "@/modules/landing/types";
import { filterLandingProducts } from "@/modules/landing/utils";
import { FAVOURITES_COUNTS } from "../constants";
import { FAVOURITE_PRODUCTS_BY_ID } from "../data";
import { resolveFavouriteProducts } from "../utils";

export interface UseFavouritesResult {
  readonly visibleFavourites: readonly LandingProductCard[];
  readonly hasFavourites: boolean;
  readonly wishlistCount: number;
  readonly isFavourite: (productId: string) => boolean;
  readonly toggleFavourite: (productId: string) => void;
}

export function useFavourites(
  query: string,
  categorySlug: string | null
): UseFavouritesResult {
  const { productIds, wishlistCount, isWishlisted, toggleWishlist } =
    useWishlist();

  const favourites = useMemo(
    () => resolveFavouriteProducts(productIds, FAVOURITE_PRODUCTS_BY_ID),
    [productIds]
  );
  const visibleFavourites = useMemo(
    () => filterLandingProducts(favourites, query, categorySlug),
    [favourites, query, categorySlug]
  );

  return {
    visibleFavourites,
    hasFavourites: favourites.length > FAVOURITES_COUNTS.EMPTY,
    wishlistCount,
    isFavourite: isWishlisted,
    toggleFavourite: toggleWishlist,
  };
}
