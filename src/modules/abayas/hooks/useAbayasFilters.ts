"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ABAYAS_COUNTS, ABAYAS_KEYS } from "../constants";
import { sanitizeAbayasSearchQuery } from "../schema";
import {
  parsePriceBound,
  STOREFRONT_PRICE_BOUNDS,
} from "../storefront-filter-options";
import type {
  AbayaActiveFilterChip,
  AbayaFilterKey,
  AbayaFilterSelections,
} from "../types";
import {
  flattenActiveFilterChips,
  removeSelectionValue,
  toggleSelectionValue,
} from "../utils";

const INITIAL_SELECTIONS: AbayaFilterSelections = {};
const KEEP_OPEN_FILTER_KEYS: readonly AbayaFilterKey[] = ["brand"];

export interface AbayasFiltersState {
  readonly draftQuery: string;
  readonly submittedQuery: string;
  readonly selections: AbayaFilterSelections;
  readonly minPrice: string;
  readonly maxPrice: string;
  readonly activeChips: readonly AbayaActiveFilterChip[];
  readonly openDropdownKey: AbayaFilterKey | null;
  readonly hasActiveFilters: boolean;
  readonly toolbarRef: React.RefObject<HTMLDivElement | null>;
  readonly setDraftQuery: (value: string) => void;
  readonly submitSearch: () => void;
  readonly toggleDropdown: (key: AbayaFilterKey) => void;
  readonly closeDropdown: () => void;
  readonly toggleFilterOption: (key: AbayaFilterKey, option: string) => void;
  readonly setMinPrice: (value: string) => void;
  readonly setMaxPrice: (value: string) => void;
  readonly removeChip: (key: AbayaFilterKey, value: string) => void;
  readonly clearAllFilters: () => void;
}

function buildPriceBoundChips(
  minPrice: string,
  maxPrice: string
): readonly AbayaActiveFilterChip[] {
  const chips: AbayaActiveFilterChip[] = [];
  if (parsePriceBound(minPrice) != null) {
    chips.push({
      filterKey: "price",
      value: `${STOREFRONT_PRICE_BOUNDS.MIN_CHIP_PREFIX}${minPrice.trim()}`,
    });
  }
  if (parsePriceBound(maxPrice) != null) {
    chips.push({
      filterKey: "price",
      value: `${STOREFRONT_PRICE_BOUNDS.MAX_CHIP_PREFIX}${maxPrice.trim()}`,
    });
  }
  return chips;
}

export function useAbayasFilters(): AbayasFiltersState {
  const [draftQuery, setDraftQueryState] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [selections, setSelections] =
    useState<AbayaFilterSelections>(INITIAL_SELECTIONS);
  const [minPrice, setMinPriceState] = useState("");
  const [maxPrice, setMaxPriceState] = useState("");
  const [openDropdownKey, setOpenDropdownKey] =
    useState<AbayaFilterKey | null>(null);
  const toolbarRef = useRef<HTMLDivElement | null>(null);

  const activeChips = useMemo(
    () => [
      ...flattenActiveFilterChips(selections),
      ...buildPriceBoundChips(minPrice, maxPrice),
    ],
    [maxPrice, minPrice, selections]
  );

  const hasActiveFilters =
    activeChips.length > ABAYAS_COUNTS.EMPTY_COUNT ||
    submittedQuery.length > ABAYAS_COUNTS.EMPTY_COUNT;

  const closeDropdown = useCallback(() => {
    setOpenDropdownKey(null);
  }, []);

  const toggleDropdown = useCallback((key: AbayaFilterKey) => {
    setOpenDropdownKey((current) => (current === key ? null : key));
  }, []);

  const setDraftQuery = useCallback((value: string) => {
    setDraftQueryState(value);
  }, []);

  const submitSearch = useCallback(() => {
    setSubmittedQuery(sanitizeAbayasSearchQuery(draftQuery));
  }, [draftQuery]);

  const toggleFilterOption = useCallback(
    (key: AbayaFilterKey, option: string) => {
      setSelections((current) => toggleSelectionValue(current, key, option));
      if (!KEEP_OPEN_FILTER_KEYS.includes(key)) {
        setOpenDropdownKey(null);
      }
    },
    []
  );

  const setMinPrice = useCallback((value: string) => {
    setMinPriceState(value);
  }, []);

  const setMaxPrice = useCallback((value: string) => {
    setMaxPriceState(value);
  }, []);

  const removeChip = useCallback((key: AbayaFilterKey, value: string) => {
    if (value.startsWith(STOREFRONT_PRICE_BOUNDS.MIN_CHIP_PREFIX)) {
      setMinPriceState("");
      return;
    }
    if (value.startsWith(STOREFRONT_PRICE_BOUNDS.MAX_CHIP_PREFIX)) {
      setMaxPriceState("");
      return;
    }
    setSelections((current) => removeSelectionValue(current, key, value));
  }, []);

  const clearAllFilters = useCallback(() => {
    setSelections(INITIAL_SELECTIONS);
    setMinPriceState("");
    setMaxPriceState("");
    setDraftQueryState("");
    setSubmittedQuery("");
    setOpenDropdownKey(null);
  }, []);

  useEffect(() => {
    if (!openDropdownKey) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === ABAYAS_KEYS.ESCAPE) {
        setOpenDropdownKey(null);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target;
      if (
        toolbarRef.current &&
        target instanceof Node &&
        !toolbarRef.current.contains(target)
      ) {
        setOpenDropdownKey(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [openDropdownKey]);

  return {
    draftQuery,
    submittedQuery,
    selections,
    minPrice,
    maxPrice,
    activeChips,
    openDropdownKey,
    hasActiveFilters,
    toolbarRef,
    setDraftQuery,
    submitSearch,
    toggleDropdown,
    closeDropdown,
    toggleFilterOption,
    setMinPrice,
    setMaxPrice,
    removeChip,
    clearAllFilters,
  };
}
