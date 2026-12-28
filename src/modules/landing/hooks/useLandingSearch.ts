"use client";

import { useCallback, useState } from "react";
import { sanitizeSearchQuery } from "../schema";

export interface UseLandingSearchResult {
  readonly draftQuery: string;
  readonly submittedQuery: string;
  readonly activeCategorySlug: string | null;
  readonly hasActiveFilter: boolean;
  readonly setDraftQuery: (value: string) => void;
  readonly submitSearch: () => void;
  readonly toggleCategory: (slug: string) => void;
  readonly clearFilters: () => void;
}

export function useLandingSearch(): UseLandingSearchResult {
  const [draftQuery, setDraftQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [activeCategorySlug, setActiveCategorySlug] = useState<string | null>(
    null
  );

  const submitSearch = useCallback(() => {
    setSubmittedQuery(sanitizeSearchQuery(draftQuery));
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
    submittedQuery.length > 0 || activeCategorySlug !== null;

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
