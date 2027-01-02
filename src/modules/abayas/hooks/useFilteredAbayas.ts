"use client";

import { useMemo } from "react";
import { parsePriceBound } from "../storefront-filter-options";
import type { AbayaCatalogProduct, AbayaFilterSelections } from "../types";
import { filterAbayasCatalog } from "../utils";

export function useFilteredAbayas(
  products: readonly AbayaCatalogProduct[],
  submittedQuery: string,
  selections: AbayaFilterSelections,
  minPrice: string,
  maxPrice: string
): readonly AbayaCatalogProduct[] {
  return useMemo(
    () =>
      filterAbayasCatalog(products, {
        query: submittedQuery,
        selections,
        minPrice: parsePriceBound(minPrice),
        maxPrice: parsePriceBound(maxPrice),
      }),
    [maxPrice, minPrice, products, selections, submittedQuery]
  );
}
