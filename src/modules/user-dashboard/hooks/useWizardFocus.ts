"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ADD_LISTING_RULES } from "../add-listing-constants";

type FocusTarget = "heading" | "invalid";

/** Moves focus only after a user action, so revisiting the page keeps it. */
export function useWizardFocus() {
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pendingRef = useRef<FocusTarget | null>(null);
  const [request, setRequest] = useState<number>(ADD_LISTING_RULES.FIRST_STEP);

  const requestFocus = useCallback((target: FocusTarget) => {
    pendingRef.current = target;
    setRequest((count) => count + ADD_LISTING_RULES.STEP_OFFSET);
  }, []);

  useEffect(() => {
    const target = pendingRef.current;
    if (!target) {
      return;
    }
    pendingRef.current = null;
    const invalid =
      target === "invalid"
        ? formRef.current?.querySelector<HTMLElement>(
            ADD_LISTING_RULES.INVALID_SELECTOR
          )
        : null;
    (invalid ?? headingRef.current)?.focus();
  }, [request]);

  return { formRef, headingRef, requestFocus };
}
