"use client";

import { useMemo } from "react";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { SELLER_DIRECTORY_LIST } from "../data";
import type { SellerDirectoryEntry } from "../types";
import { filterSellerDirectory } from "../utils";

export interface UseFilteredSellersResult {
  readonly sellers: readonly SellerDirectoryEntry[];
  readonly activeCategoryLabel: string | null;
}

export function useFilteredSellers(
  submittedQuery: string,
  activeCategorySlug: string | null
): UseFilteredSellersResult {
  const sellers = useMemo(
    () =>
      filterSellerDirectory(SELLER_DIRECTORY_LIST, {
        query: submittedQuery,
        categorySlug: activeCategorySlug,
      }),
    [submittedQuery, activeCategorySlug]
  );

  const activeCategoryLabel = useMemo(() => {
    if (!activeCategorySlug) {
      return null;
    }
    const matched = NAV_CATEGORIES.find(
      (category) => category.slug === activeCategorySlug
    );
    return matched ? matched.label : null;
  }, [activeCategorySlug]);

  return {
    sellers,
    activeCategoryLabel,
  };
}
