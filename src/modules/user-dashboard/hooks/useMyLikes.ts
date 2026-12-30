"use client";

import { useCallback } from "react";
import { useWishlist } from "@/modules/customers/use-wishlist";
import { FAVOURITE_PRODUCTS_BY_ID } from "@/modules/favourites/data";
import { resolveFavouriteProducts } from "@/modules/favourites/utils";
import { useLandingBag } from "@/modules/landing/hooks/useLandingBag";
import type { LandingProductCard } from "@/modules/landing/types";
import { DASHBOARD_RULES } from "../constants";
import { findFocusIdAfterRemoval, formatLikesCount } from "../utils";

function focusElementById(id: string) {
  document.getElementById(id)?.focus({ preventScroll: true });
}

/** Shares its data with the storefront wishlist and cart. */
export function useMyLikes() {
  const { productIds, toggleWishlist } = useWishlist();
  const bag = useLandingBag();
  const likes = resolveFavouriteProducts(productIds, FAVOURITE_PRODUCTS_BY_ID);

  const removeLike = useCallback(
    ({ id }: LandingProductCard) => {
      const ids = likes.map((like) => like.id);
      focusElementById(findFocusIdAfterRemoval(ids, id));
      toggleWishlist(id);
    },
    [likes, toggleWishlist]
  );

  const { addToBag } = bag;
  const addLikeToBag = useCallback(
    ({ id, title }: LandingProductCard) => addToBag(id, title),
    [addToBag]
  );

  return {
    likes,
    hasLikes: likes.length > DASHBOARD_RULES.EMPTY_COUNT,
    countLabel: formatLikesCount(likes.length),
    removeLike,
    addLikeToBag,
    addedTitle: bag.lastAddedItemTitle,
    dismissAdded: bag.dismissNotification,
  };
}
