"use client";

import { Lock } from "lucide-react";
import { Button } from "@/shared/ui";
import { useCreateStripeSession } from "../api";
import type { CreateCheckoutSessionPayload, PaymentSession } from "../types";

export interface PayWithStripeButtonProps {
  payload: CreateCheckoutSessionPayload;
  /**
   * Fingerprint-bound Idempotency-Key (reused on double-click, regenerated when cart/coupon/shipping changes).
   */
  idempotencyKey: string;
  disabled?: boolean;
  label?: string;
  onSessionCreated?: (session: PaymentSession) => void;
  onError?: (error: Error) => void;
  className?: string;
}

export function PayWithStripeButton({
  payload,
  idempotencyKey,
  disabled = false,
  label = "Pay Securely with Stripe",
  onSessionCreated,
  onError,
  className,
}: PayWithStripeButtonProps) {
  const mutation = useCreateStripeSession();

  async function handlePayClick() {
    try {
      const session = await mutation.mutateAsync({ payload, idempotencyKey });
      onSessionCreated?.(session);

      if (session.redirectUrl) {
        window.location.assign(session.redirectUrl);
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Payment initiation failed");
      onError?.(error);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        size="lg"
        disabled={disabled || mutation.isPending}
        onClick={handlePayClick}
        className={className}
      >
        <Lock className="size-4" />
        {mutation.isPending ? "Redirecting to Stripe..." : label}
      </Button>
      {mutation.isError ? (
        <p role="alert" className="text-xs text-destructive">
          {mutation.error instanceof Error
            ? mutation.error.message
            : "Could not start Stripe checkout. Please try again."}
        </p>
      ) : null}
    </div>
  );
}
