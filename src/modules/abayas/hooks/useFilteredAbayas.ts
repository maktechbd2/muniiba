"use client";

import { useMemo } from "react";
import type { AbayaCatalogProduct, AbayaFilterSelections } from "../types";
import { filterAbayasCatalog } from "../utils";

export function useFilteredAbayas(
  products: readonly AbayaCatalogProduct[],
  submittedQuery: string,
  selections: AbayaFilterSelections
): readonly AbayaCatalogProduct[] {
  return useMemo(
    () =>
      filterAbayasCatalog(products, {
        query: submittedQuery,
        selections,
      }),
    [products, submittedQuery, selections]
  );
}
