"use client";

import { useCallback, useState } from "react";
import { SELLERS_PAGE_COUNTS } from "../constants";
import { sanitizeSellerSearchQuery } from "../schema";

export interface UseSellerDirectorySearchResult {
  readonly draftQuery: string;
  readonly submittedQuery: string;
  readonly activeCategorySlug: string | null;
  readonly hasActiveFilter: boolean;
  readonly setDraftQuery: (value: string) => void;
  readonly submitSearch: () => void;
  readonly toggleCategory: (slug: string) => void;
  readonly clearFilters: () => void;
}

export function useSellerDirectorySearch(): UseSellerDirectorySearchResult {
  const [draftQuery, setDraftQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [activeCategorySlug, setActiveCategorySlug] = useState<string | null>(
    null
  );

  const submitSearch = useCallback(() => {
    const cleaned = sanitizeSellerSearchQuery(draftQuery);
    setDraftQuery(cleaned);
    setSubmittedQuery(cleaned);
  }, [draftQuery]);

  const toggleCategory = useCallback((slug: string) => {
    setActiveCategorySlug((current) => (current === slug ? null : slug));
  }, []);

  const clearFilters = useCallback(() => {
    setDraftQuery("");
    setSubmittedQuery("");
    setActiveCategorySlug(null);
  }, []);

  const hasActiveFilter =
    submittedQuery.length > SELLERS_PAGE_COUNTS.EMPTY_COUNT ||
    activeCategorySlug !== null;

  return {
    draftQuery,
    submittedQuery,
    activeCategorySlug,
    hasActiveFilter,
    setDraftQuery,
    submitSearch,
    toggleCategory,
    clearFilters,
  };
}
