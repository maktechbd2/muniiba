"use client";

import { useCallback, useState, type ChangeEvent, type FormEvent } from "react";
import { parseListingForm, toListingFormValues } from "../listings-utils";
import type {
  Listing,
  ListingFormErrors,
  ListingFormField,
  ListingFormValues,
} from "../types";

export type ListingFieldChange = (
  event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => void;

export function useListingForm(
  listing: Listing,
  onSave: (listing: Listing) => void
) {
  const [values, setValues] = useState<ListingFormValues>(() =>
    toListingFormValues(listing)
  );
  const [errors, setErrors] = useState<ListingFormErrors>({});

  const handleChange = useCallback<ListingFieldChange>((event) => {
    const field = event.target.name as ListingFormField;
    const { value } = event.target;
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }, []);

  const setFieldValue = useCallback((field: ListingFormField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }, []);

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const result = parseListingForm(listing, values);
      if ("errors" in result) {
        setErrors(result.errors);
        return;
      }
      onSave(result.listing);
    },
    [listing, values, onSave]
  );

  return { values, errors, handleChange, setFieldValue, handleSubmit };
}
