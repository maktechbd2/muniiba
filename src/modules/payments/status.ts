import type { PaymentStatus } from "./types";

/**
 * Pure payment status & confirmation-polling rules.
 *
 * CRITICAL INVARIANT: Landing on `/checkout/success` NEVER means paid.
 * Only webhook-confirmed `paid` status marks an order complete and clears the cart.
 */

export const PAYMENT_POLL_INTERVAL_MS = 1_500;
export const PAYMENT_POLL_MAX_ATTEMPTS = 10;

const TERMINAL_PAYMENT_STATUSES: ReadonlySet<PaymentStatus> = new Set([
  "paid",
  "failed",
  "expired",
  "refunded",
  "partially_refunded",
]);

export function isTerminalPaymentStatus(status: PaymentStatus): boolean {
  return TERMINAL_PAYMENT_STATUSES.has(status);
}

export function shouldContinuePolling(
  status: PaymentStatus | undefined,
  attempts: number,
  maxAttempts = PAYMENT_POLL_MAX_ATTEMPTS
): boolean {
  if (attempts >= maxAttempts) return false;
  if (!status) return true;
  return status === "pending";
}

export function shouldClearCartForPaymentStatus(
  status: PaymentStatus | undefined
): boolean {
  return status === "paid";
}

export function getPaymentStatusLabel(status: PaymentStatus): string {
  switch (status) {
    case "pending":
      return "Confirming your payment...";
    case "paid":
      return "Payment confirmed";
    case "failed":
      return "Payment failed";
    case "expired":
      return "Payment session expired";
    case "refunded":
      return "Refunded";
    case "partially_refunded":
      return "Partially refunded";
  }
}
