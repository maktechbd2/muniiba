"use client";

import { useCallback, useState } from "react";
import { CHECKOUT_COPY, CHECKOUT_COUNTS } from "../constants";
import { CHECKOUT_PROMO_CODES } from "../data";
import { promoCodeInputSchema } from "../schema";
import type { PromoCodeDefinition } from "../types";
import { resolvePromoCode } from "../utils";

export interface UseCheckoutPromoResult {
  readonly draftCode: string;
  readonly appliedPromo: PromoCodeDefinition | null;
  readonly errorMessage: string | null;
  readonly setDraftCode: (nextCode: string) => void;
  readonly applyPromo: () => boolean;
  readonly removePromo: () => void;
}

export function useCheckoutPromo(): UseCheckoutPromoResult {
  const [draftCode, setDraftCodeState] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<PromoCodeDefinition | null>(
    null
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const setDraftCode = useCallback((nextCode: string) => {
    setDraftCodeState(nextCode);
    setErrorMessage(null);
  }, []);

  const applyPromo = useCallback(() => {
    const parsed = promoCodeInputSchema.safeParse(draftCode);
    if (!parsed.success) {
      setErrorMessage(
        parsed.error.issues[CHECKOUT_COUNTS.FIRST_ISSUE_INDEX]?.message ??
          CHECKOUT_COPY.PROMO_EMPTY_ERROR
      );
      return false;
    }

    const matched = resolvePromoCode(parsed.data, CHECKOUT_PROMO_CODES);
    if (!matched) {
      setErrorMessage(CHECKOUT_COPY.PROMO_INVALID_ERROR);
      return false;
    }

    setAppliedPromo(matched);
    setDraftCodeState(matched.code);
    setErrorMessage(null);
    return true;
  }, [draftCode]);

  const removePromo = useCallback(() => {
    setAppliedPromo(null);
    setDraftCodeState("");
    setErrorMessage(null);
  }, []);

  return {
    draftCode,
    appliedPromo,
    errorMessage,
    setDraftCode,
    applyPromo,
    removePromo,
  };
}
