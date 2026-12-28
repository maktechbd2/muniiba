"use client";

import { useCallback, useMemo, useState } from "react";
import { CHECKOUT_REGIONS, INITIAL_BILLING_FORM_VALUES } from "../data";
import { billingFormSchema } from "../schema";
import type {
  BillingFieldErrors,
  BillingFieldName,
  BillingFormValues,
} from "../types";
import { extractBillingFieldErrors, findRegionCities } from "../utils";

export interface UseBillingFormResult {
  readonly values: BillingFormValues;
  readonly errors: BillingFieldErrors;
  readonly availableCities: readonly string[];
  readonly updateField: (field: BillingFieldName, nextValue: string) => void;
  readonly submit: () => boolean;
}

function buildNextBillingValues(
  current: BillingFormValues,
  field: BillingFieldName,
  nextValue: string
): BillingFormValues {
  if (field !== "region") {
    return { ...current, [field]: nextValue };
  }

  const nextCities = findRegionCities(nextValue, CHECKOUT_REGIONS);
  const keepCity = nextCities.includes(current.city) ? current.city : "";
  return { ...current, region: nextValue, city: keepCity };
}

function clearFieldError(
  current: BillingFieldErrors,
  field: BillingFieldName
): BillingFieldErrors {
  if (!current[field]) {
    return current;
  }

  const updated = { ...current };
  delete updated[field];
  return updated;
}

export function useBillingForm(
  onValidSubmit: (values: BillingFormValues) => void
): UseBillingFormResult {
  const [values, setValues] = useState<BillingFormValues>(
    INITIAL_BILLING_FORM_VALUES
  );
  const [errors, setErrors] = useState<BillingFieldErrors>({});

  const availableCities = useMemo(() => {
    if (!values.region) {
      return CHECKOUT_REGIONS.flatMap((region) => region.cities);
    }
    return findRegionCities(values.region, CHECKOUT_REGIONS);
  }, [values.region]);

  const updateField = useCallback(
    (field: BillingFieldName, nextValue: string) => {
      setValues((current) => buildNextBillingValues(current, field, nextValue));
      setErrors((current) => clearFieldError(current, field));
    },
    []
  );

  const submit = useCallback(() => {
    const parsed = billingFormSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(extractBillingFieldErrors(parsed.error));
      return false;
    }

    setErrors({});
    onValidSubmit(parsed.data);
    return true;
  }, [onValidSubmit, values]);

  return {
    values,
    errors,
    availableCities,
    updateField,
    submit,
  };
}
