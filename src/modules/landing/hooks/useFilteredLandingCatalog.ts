"use client";

import { useMemo } from "react";
import {
  NAV_CATEGORIES,
  RECENTLY_VIEWED_PRODUCTS,
  SUGGESTED_PRODUCTS,
  YOU_LIKES_PRODUCTS,
} from "../data";
import type { LandingProductCard } from "../types";
import { filterLandingProducts } from "../utils";

export interface FilteredLandingCatalog {
  readonly suggestedProducts: readonly LandingProductCard[];
  readonly recentlyViewedProducts: readonly LandingProductCard[];
  readonly youLikesProducts: readonly LandingProductCard[];
  readonly activeCategoryLabel: string | null;
}

export function useFilteredLandingCatalog(
  submittedQuery: string,
  activeCategorySlug: string | null
): FilteredLandingCatalog {
  const suggestedProducts = useMemo(
    () =>
      filterLandingProducts(
        SUGGESTED_PRODUCTS,
        submittedQuery,
        activeCategorySlug
      ),
    [submittedQuery, activeCategorySlug]
  );

  const recentlyViewedProducts = useMemo(
    () =>
      filterLandingProducts(
        RECENTLY_VIEWED_PRODUCTS,
        submittedQuery,
        activeCategorySlug
      ),
    [submittedQuery, activeCategorySlug]
  );

  const youLikesProducts = useMemo(
    () =>
      filterLandingProducts(
        YOU_LIKES_PRODUCTS,
        submittedQuery,
        activeCategorySlug
      ),
    [submittedQuery, activeCategorySlug]
  );

  const activeCategoryLabel = useMemo(() => {
    if (!activeCategorySlug) {
      return null;
    }
    return (
      NAV_CATEGORIES.find((item) => item.slug === activeCategorySlug)?.label ??
      null
    );
  }, [activeCategorySlug]);

  return {
    suggestedProducts,
    recentlyViewedProducts,
    youLikesProducts,
    activeCategoryLabel,
  };
}
