"use client";

import { useCallback, useState, type ChangeEvent } from "react";
import { EMPTY_LISTING_DRAFT } from "../add-listing-data";
import type {
  DraftErrors,
  DraftTextField,
  ListingDraft,
  ListingPhoto,
} from "../types";

export type DraftFieldChange = (
  event: ChangeEvent<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >
) => void;

export function useListingDraft() {
  const [draft, setDraft] = useState<ListingDraft>(EMPTY_LISTING_DRAFT);
  const [errors, setErrors] = useState<DraftErrors>({});

  const handleChange = useCallback<DraftFieldChange>((event) => {
    const field = event.target.name as DraftTextField;
    const { value } = event.target;
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }, []);

  const setFieldValue = useCallback((field: DraftTextField, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }, []);

  const setPhotos = useCallback(
    (photos: readonly ListingPhoto[], error: string | null = null) => {
      setDraft((current) => ({ ...current, photos }));
      setErrors((current) => ({ ...current, photos: error ?? undefined }));
    },
    []
  );

  const resetDraft = useCallback(() => {
    setDraft(EMPTY_LISTING_DRAFT);
    setErrors({});
  }, []);

  return {
    draft,
    errors,
    setErrors,
    handleChange,
    setFieldValue,
    setPhotos,
    resetDraft,
  };
}
