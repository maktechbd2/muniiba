"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import { SHOP_PREVIEW_KEYS } from "../constants";
import { SHOP_PREVIEW_PRODUCTS } from "../data";
import type {
  ShopPreviewActiveChip,
  ShopPreviewFilterKey,
  ShopPreviewFilterSelections,
  ShopPreviewProduct,
} from "../types";
import {
  buildShopActiveChips,
  createEmptyShopFilters,
  createInitialShopFilters,
  filterShopPreviewProducts,
  hasActiveShopFilters,
  removeShopFilterOption,
  sanitizeShopSearchQuery,
  toggleShopFilterOption,
} from "../utils";

export interface UseShopPreviewFiltersResult {
  readonly draftQuery: string;
  readonly submittedQuery: string;
  readonly selections: ShopPreviewFilterSelections;
  readonly openDropdownKey: ShopPreviewFilterKey | null;
  readonly activeChips: readonly ShopPreviewActiveChip[];
  readonly hasActiveFilters: boolean;
  readonly filteredProducts: readonly ShopPreviewProduct[];
  readonly toolbarRef: RefObject<HTMLDivElement | null>;
  readonly setDraftQuery: (query: string) => void;
  readonly submitSearch: () => void;
  readonly toggleDropdown: (key: ShopPreviewFilterKey) => void;
  readonly toggleOption: (key: ShopPreviewFilterKey, option: string) => void;
  readonly removeChip: (key: ShopPreviewFilterKey, value: string) => void;
  readonly clearAllFilters: () => void;
}

export function useShopPreviewFilters(
  sourceProducts: readonly ShopPreviewProduct[] = SHOP_PREVIEW_PRODUCTS
): UseShopPreviewFiltersResult {
  const [draftQuery, setDraftQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [selections, setSelections] = useState<ShopPreviewFilterSelections>(
    createInitialShopFilters
  );
  const [openDropdownKey, setOpenDropdownKey] =
    useState<ShopPreviewFilterKey | null>(null);
  const toolbarRef = useRef<HTMLDivElement | null>(null);

  const submitSearch = useCallback(() => {
    setSubmittedQuery(sanitizeShopSearchQuery(draftQuery));
  }, [draftQuery]);

  const toggleDropdown = useCallback((key: ShopPreviewFilterKey) => {
    setOpenDropdownKey((current) => (current === key ? null : key));
  }, []);

  const toggleOption = useCallback(
    (key: ShopPreviewFilterKey, option: string) => {
      setSelections((previous) =>
        toggleShopFilterOption(previous, key, option)
      );
    },
    []
  );

  const removeChip = useCallback(
    (key: ShopPreviewFilterKey, value: string) => {
      setSelections((previous) => removeShopFilterOption(previous, key, value));
    },
    []
  );

  const clearAllFilters = useCallback(() => {
    setSelections(createEmptyShopFilters());
    setDraftQuery("");
    setSubmittedQuery("");
    setOpenDropdownKey(null);
  }, []);

  useEffect(() => {
    if (!openDropdownKey) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === SHOP_PREVIEW_KEYS.ESCAPE) {
        setOpenDropdownKey(null);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        toolbarRef.current &&
        event.target instanceof Node &&
        !toolbarRef.current.contains(event.target)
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

  const activeChips = useMemo(
    () => buildShopActiveChips(selections),
    [selections]
  );

  const hasActiveFilters = useMemo(
    () => hasActiveShopFilters(selections, submittedQuery),
    [selections, submittedQuery]
  );

  const filteredProducts = useMemo(
    () => filterShopPreviewProducts(sourceProducts, selections, submittedQuery),
    [sourceProducts, selections, submittedQuery]
  );

  return {
    draftQuery,
    submittedQuery,
    selections,
    openDropdownKey,
    activeChips,
    hasActiveFilters,
    filteredProducts,
    toolbarRef,
    setDraftQuery,
    submitSearch,
    toggleDropdown,
    toggleOption,
    removeChip,
    clearAllFilters,
  };
}
