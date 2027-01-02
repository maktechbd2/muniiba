"use client";

import {
  useCallback,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";
import { DASHBOARD_ROUTES } from "../constants";
import { PROMO_COPY } from "../promo-constants";
import type { PromoDiscountType } from "../promo-data";
import { usePromoStore } from "../promo-store";
import {
  draftFromPromo,
  emptyPromoDraft,
  findPromoById,
  nextPromoId,
  promoFromDraft,
  validatePromoDraft,
  type PromoDraft,
} from "../promo-utils";

export function usePromoForm(promoId?: string) {
  const router = useRouter();
  const codes = usePromoStore((state) => state.codes);
  const addCode = usePromoStore((state) => state.addCode);
  const updateCode = usePromoStore((state) => state.updateCode);
  const current = promoId ? findPromoById(codes, promoId) : null;
  const [draft, setDraft] = useState<PromoDraft>(() =>
    current ? draftFromPromo(current) : emptyPromoDraft()
  );
  const [error, setError] = useState<string | null>(null);

  const changeField = useCallback(
    (field: keyof PromoDraft) =>
      (event: ChangeEvent<HTMLInputElement>) => {
        const value =
          event.target instanceof HTMLInputElement &&
          event.target.type === "checkbox"
            ? event.target.checked
            : event.target.value;
        setDraft((state) => ({ ...state, [field]: value }));
        setError(null);
      },
    []
  );

  const setDiscountType = useCallback((discountType: PromoDiscountType) => {
    setDraft((state) => ({ ...state, discountType }));
    setError(null);
  }, []);

  const setFieldValue = useCallback(
    (field: keyof PromoDraft, value: string) => {
      setDraft((state) => ({ ...state, [field]: value }));
      setError(null);
    },
    []
  );

  const addListing = useCallback((listing: string) => {
    if (!listing) {
      return;
    }
    setDraft((state) =>
      state.listings.includes(listing)
        ? state
        : { ...state, listings: [...state.listings, listing] }
    );
  }, []);

  const removeListing = useCallback((listing: string) => {
    setDraft((state) => ({
      ...state,
      listings: state.listings.filter((item) => item !== listing),
    }));
  }, []);

  const submit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const nextError = validatePromoDraft(draft);
      if (nextError) {
        setError(nextError);
        return;
      }
      if (promoId && !current) {
        return;
      }
      const record = promoFromDraft(
        draft,
        current,
        current?.id ?? nextPromoId(codes)
      );
      if (current) {
        updateCode(record);
      } else {
        addCode(record);
      }
      router.push(DASHBOARD_ROUTES.PROMO);
    },
    [addCode, codes, current, draft, promoId, router, updateCode]
  );

  return {
    current,
    isMissing: Boolean(promoId) && current === null,
    isCreate: !promoId,
    draft,
    error,
    heading: promoId ? PROMO_COPY.EDIT_HEADING : PROMO_COPY.CREATE_HEADING,
    changeField,
    setFieldValue,
    setDiscountType,
    addListing,
    removeListing,
    submit,
  };
}
