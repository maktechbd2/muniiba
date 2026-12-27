"use client";

import { create } from "zustand";
import {
  resolveIdempotencyKey,
  type CartFingerprintInput,
  type IdempotencyRecord,
} from "./idempotency";
import type { ShippingAddress } from "./schemas";

export type CheckoutStep = "address" | "shipping" | "payment" | "review";

interface CheckoutStoreState {
  step: CheckoutStep;
  shippingAddress: Partial<ShippingAddress>;
  shippingMethodId: string | null;
  idempotency: IdempotencyRecord | null;
  setStep: (step: CheckoutStep) => void;
  setShippingAddress: (address: Partial<ShippingAddress>) => void;
  setShippingMethodId: (id: string) => void;
  /**
   * Returns the SAME Idempotency-Key for identical cart/coupon/shipping (prevents double-click charges),
   * and regenerates a NEW key whenever any item, quantity, coupon, or shipping method changes.
   */
  getIdempotencyKeyForCart: (input: CartFingerprintInput) => string;
  resetCheckout: () => void;
}

export const useCheckoutStore = create<CheckoutStoreState>((set, get) => ({
  step: "address",
  shippingAddress: {},
  shippingMethodId: null,
  idempotency: null,
  setStep: (step) => set({ step }),
  setShippingAddress: (shippingAddress) => set({ shippingAddress }),
  setShippingMethodId: (shippingMethodId) => set({ shippingMethodId }),
  getIdempotencyKeyForCart: (input) => {
    const resolved = resolveIdempotencyKey(get().idempotency, input);
    if (resolved !== get().idempotency) {
      set({ idempotency: resolved });
    }
    return resolved.key;
  },
  resetCheckout: () =>
    set({
      step: "address",
      shippingMethodId: null,
      idempotency: null,
    }),
}));
