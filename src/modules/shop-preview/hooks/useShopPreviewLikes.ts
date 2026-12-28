"use client";

import { useCallback, useState } from "react";
import type { ShopPreviewProduct } from "../types";

export interface UseShopPreviewLikesResult {
  readonly likedCount: number;
  readonly isLiked: (productId: string) => boolean;
  readonly toggleLike: (productId: string) => void;
}

function createInitialLikedIds(
  products: readonly ShopPreviewProduct[]
): ReadonlySet<string> {
  return new Set(products.map((product) => product.id));
}

function toggleLikedId(
  previous: ReadonlySet<string>,
  productId: string
): ReadonlySet<string> {
  const next = new Set(previous);
  if (next.has(productId)) {
    next.delete(productId);
  } else {
    next.add(productId);
  }
  return next;
}

export function useShopPreviewLikes(
  initialProducts: readonly ShopPreviewProduct[]
): UseShopPreviewLikesResult {
  const [likedIds, setLikedIds] = useState<ReadonlySet<string>>(() =>
    createInitialLikedIds(initialProducts)
  );

  const isLiked = useCallback(
    (productId: string) => likedIds.has(productId),
    [likedIds]
  );

  const toggleLike = useCallback((productId: string) => {
    setLikedIds((previous) => toggleLikedId(previous, productId));
  }, []);

  return {
    likedCount: likedIds.size,
    isLiked,
    toggleLike,
  };
}
