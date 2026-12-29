"use client";

import { useCallback, useMemo, useState } from "react";
import { FAQ_SEARCH, NO_ITEMS } from "../constants";
import type { FaqItem } from "../types";
import {
  filterFaqs,
  getFirstFaqId,
  getNextOpenId,
  getOpenIdAfterSearch,
  limitSearchInput,
  normalizeSearch,
} from "../utils";

export interface UseFaqResult {
  readonly query: string;
  readonly visibleItems: readonly FaqItem[];
  readonly hasResults: boolean;
  readonly openId: string | null;
  readonly search: (value: string) => void;
  readonly clearSearch: () => void;
  readonly toggle: (id: string) => void;
}

export function useFaq(items: readonly FaqItem[]): UseFaqResult {
  const [query, setQuery] = useState<string>(FAQ_SEARCH.EMPTY_QUERY);
  const [openId, setOpenId] = useState(() => getFirstFaqId(items));

  const activeSearch = normalizeSearch(query);
  const visibleItems = useMemo(
    () => filterFaqs(items, activeSearch),
    [items, activeSearch]
  );

  /** A new search reveals its first match. */
  const search = useCallback(
    (value: string) => {
      const nextQuery = limitSearchInput(value);
      setQuery(nextQuery);
      setOpenId((current) =>
        getOpenIdAfterSearch(items, activeSearch, nextQuery, current)
      );
    },
    [items, activeSearch]
  );

  const clearSearch = useCallback(() => {
    search(FAQ_SEARCH.EMPTY_QUERY);
  }, [search]);

  const toggle = useCallback((id: string) => {
    setOpenId((current) => getNextOpenId(current, id));
  }, []);

  return {
    query,
    visibleItems,
    hasResults: visibleItems.length > NO_ITEMS,
    openId,
    search,
    clearSearch,
    toggle,
  };
}
