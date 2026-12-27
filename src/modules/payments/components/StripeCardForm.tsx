"use client";

import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/shared/ui";
import { getStripeClient } from "../stripe-client";

export interface StripeCardFormProps {
  clientSecret: string;
  returnUrl: string;
  disabled?: boolean;
  onError?: (message: string) => void;
}

/**
 * Optional Embedded Stripe Elements container.
 * Keeps Stripe.js strictly inside `modules/payments/` so switching from Hosted Checkout
 * to Embedded PaymentElement never touches Cart, Checkout, or Order modules.
 */
export function StripeCardForm({
  clientSecret,
  returnUrl,
  disabled = false,
  onError,
}: StripeCardFormProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    void getStripeClient().then((stripe) => {
      if (!active) return;
      if (!stripe) {
        onError?.("Stripe publishable key is not configured.");
        return;
      }
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, [onError]);

  return (
    <div
      data-client-secret-present={Boolean(clientSecret)}
      data-return-url={returnUrl}
      className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5"
    >
      <div className="text-sm font-medium">Card / Wallet Payment</div>
      <div className="rounded-lg border border-dashed border-border bg-muted/30 p-4 text-xs text-muted-foreground">
        {ready
          ? "Stripe PaymentElement mounts here when Embedded Elements mode is enabled."
          : "Initializing secure Stripe payment container..."}
      </div>
      <Button type="button" size="lg" disabled={disabled || !ready}>
        <Lock className="size-4" />
        Confirm Payment
      </Button>
    </div>
  );
}
