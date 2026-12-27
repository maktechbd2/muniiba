/**
 * Public API (Barrel) for the decoupled Stripe Payments module.
 * All Stripe SDK / PaymentElement / Checkout Session logic lives strictly here.
 */

export * from "./types";
export * from "./status";
export { getStripeClient } from "./stripe-client";
export {
  createCheckoutSession,
  getPaymentStatus,
  stripePaymentAdapter,
  useCreateStripeSession,
  usePaymentStatusPolling,
} from "./api";

export {
  PayWithStripeButton,
  type PayWithStripeButtonProps,
} from "./components/PayWithStripeButton";
export {
  StripeCardForm,
  type StripeCardFormProps,
} from "./components/StripeCardForm";
export {
  PaymentConfirmationPoller,
  type PaymentConfirmationPollerProps,
} from "./components/PaymentConfirmationPoller";
