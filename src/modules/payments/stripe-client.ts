"use client";

import { loadStripe, type Stripe } from "@stripe/stripe-js";
import { publicEnv } from "@/core/config/env";

let stripePromise: Promise<Stripe | null> | null = null;

/**
 * Lazy singleton loader for Stripe.js (browser-only).
 * Uses ONLY NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY (pk_test_... / pk_live_...).
 * Never import Stripe secret keys anywhere in client code.
 */
export function getStripeClient(): Promise<Stripe | null> {
  if (typeof window === "undefined") {
    return Promise.resolve(null);
  }

  if (!stripePromise) {
    const publishableKey = publicEnv.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (!publishableKey) {
      return Promise.resolve(null);
    }
    stripePromise = loadStripe(publishableKey);
  }

  return stripePromise;
}

export function resetStripeClientForTesting(): void {
  stripePromise = null;
}
