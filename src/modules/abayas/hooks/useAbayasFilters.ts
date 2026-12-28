"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ABAYAS_COPY, ABAYAS_COUNTS, ABAYAS_KEYS } from "../constants";
import { sanitizeAbayasSearchQuery } from "../schema";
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

const INITIAL_SELECTIONS: AbayaFilterSelections = {
  brand: [ABAYAS_COPY.DEFAULT_ACTIVE_BRAND],
};

export interface AbayasFiltersState {
  readonly draftQuery: string;
  readonly submittedQuery: string;
  readonly selections: AbayaFilterSelections;
  readonly activeChips: readonly AbayaActiveFilterChip[];
  readonly openDropdownKey: AbayaFilterKey | null;
  readonly hasActiveFilters: boolean;
  readonly toolbarRef: React.RefObject<HTMLDivElement | null>;
  readonly setDraftQuery: (value: string) => void;
  readonly submitSearch: () => void;
  readonly toggleDropdown: (key: AbayaFilterKey) => void;
  readonly closeDropdown: () => void;
  readonly toggleFilterOption: (key: AbayaFilterKey, option: string) => void;
  readonly removeChip: (key: AbayaFilterKey, value: string) => void;
  readonly clearAllFilters: () => void;
}

export function useAbayasFilters(): AbayasFiltersState {
  const [draftQuery, setDraftQueryState] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [selections, setSelections] =
    useState<AbayaFilterSelections>(INITIAL_SELECTIONS);
  const [openDropdownKey, setOpenDropdownKey] =
    useState<AbayaFilterKey | null>(null);
  const toolbarRef = useRef<HTMLDivElement | null>(null);

  const activeChips = useMemo(
    () => flattenActiveFilterChips(selections),
    [selections]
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
      setOpenDropdownKey(null);
    },
    []
  );

  const removeChip = useCallback((key: AbayaFilterKey, value: string) => {
    setSelections((current) => removeSelectionValue(current, key, value));
  }, []);

  const clearAllFilters = useCallback(() => {
    setSelections({});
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
    activeChips,
    openDropdownKey,
    hasActiveFilters,
    toolbarRef,
    setDraftQuery,
    submitSearch,
    toggleDropdown,
    closeDropdown,
    toggleFilterOption,
    removeChip,
    clearAllFilters,
  };
}
