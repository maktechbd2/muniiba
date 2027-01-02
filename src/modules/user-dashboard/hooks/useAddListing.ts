"use client";

import { useCallback, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ADD_LISTING_RULES,
  ADD_LISTING_STEP_COPY,
} from "../add-listing-constants";
import {
  buildListingFromDraft,
  formatStepProgress,
  getNextLabel,
  getStep,
  hasErrors,
  isFirstStep,
  isLastStep,
  validateStep,
} from "../add-listing-utils";
import { DASHBOARD_ROUTES } from "../constants";
import { useListingsStore } from "../listings-store";
import { useListingDraft } from "./useListingDraft";
import { useWizardFocus } from "./useWizardFocus";

const { FIRST_STEP, STEP_OFFSET } = ADD_LISTING_RULES;

export function useAddListing() {
  const router = useRouter();
  const addListing = useListingsStore((state) => state.add);
  const {
    draft,
    errors,
    setErrors,
    handleChange,
    setFieldValue,
    setPhotos,
    resetDraft,
  } =
    useListingDraft();
  const { formRef, headingRef, requestFocus } = useWizardFocus();
  const [stepIndex, setStepIndex] = useState<number>(FIRST_STEP);
  const step = getStep(stepIndex);

  const goToStep = useCallback(
    (index: number) => {
      setStepIndex(index);
      setErrors({});
      requestFocus("heading");
    },
    [setErrors, requestFocus]
  );

  const goBack = useCallback(
    () => goToStep(stepIndex - STEP_OFFSET),
    [goToStep, stepIndex]
  );

  const publish = useCallback(() => {
    const listing = buildListingFromDraft(draft, crypto.randomUUID());
    if (!listing) {
      return;
    }
    addListing(listing);
    resetDraft();
    setStepIndex(FIRST_STEP);
    router.push(DASHBOARD_ROUTES.LISTINGS);
  }, [draft, addListing, resetDraft, router]);

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const stepErrors = validateStep(step, draft);
      if (hasErrors(stepErrors)) {
        setErrors(stepErrors);
        requestFocus("invalid");
        return;
      }
      if (isLastStep(stepIndex)) {
        publish();
        return;
      }
      goToStep(stepIndex + STEP_OFFSET);
    },
    [step, stepIndex, draft, setErrors, requestFocus, publish, goToStep]
  );

  const wizard = {
    form: { draft, errors, handleChange, setFieldValue, setPhotos },
    step,
    copy: ADD_LISTING_STEP_COPY[step],
    progress: formatStepProgress(stepIndex),
    canGoBack: !isFirstStep(stepIndex),
    nextLabel: getNextLabel(stepIndex),
    goBack,
    handleSubmit,
  };

  return { wizard, formRef, headingRef };
}

export type AddListingForm = ReturnType<typeof useAddListing>["wizard"]["form"];
