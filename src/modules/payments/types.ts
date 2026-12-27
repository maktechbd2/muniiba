import { z } from "zod";

export const PAYMENT_STATUSES = [
  "pending",
  "paid",
  "failed",
  "expired",
  "refunded",
  "partially_refunded",
] as const;

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export interface PaymentProviderAdapter {
  code: "STRIPE";
  label: string;
  initiate(
    orderId: string,
    idempotencyKey?: string
  ): Promise<{ redirectUrl?: string; nextStep: "redirect" | "confirmed" }>;
}

export const paymentSessionSchema = z.object({
  orderId: z.string().min(1),
  sessionId: z.string().min(1),
  redirectUrl: z.string().url().optional(),
  clientSecret: z.string().optional(),
  expiresAt: z.string().optional(),
  status: z.enum(PAYMENT_STATUSES).default("pending"),
});

export const orderPaymentStatusSchema = z.object({
  orderId: z.string().min(1),
  orderNumber: z.string().optional(),
  paymentStatus: z.enum(PAYMENT_STATUSES),
  amountMinor: z.number().int().nonnegative().optional(),
  currency: z.string().default("USD"),
  receiptUrl: z.string().url().nullable().optional(),
  updatedAt: z.string().optional(),
});

export interface CreateCheckoutSessionPayload {
  orderId?: string;
  items: ReadonlyArray<{
    productId: string;
    variantId: string;
    quantity: number;
  }>;
  couponCode?: string | null;
  shippingMethodId?: string | null;
  shippingAddressId?: string;
  customerEmail?: string;
  successUrl?: string;
  cancelUrl?: string;
}

export type PaymentSession = z.infer<typeof paymentSessionSchema>;
export type OrderPaymentStatus = z.infer<typeof orderPaymentStatusSchema>;
