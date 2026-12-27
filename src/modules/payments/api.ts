"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { requestWithSchema } from "@/core/http/client-http";
import { API_PATHS } from "@/core/http/paths";
import { queryKeys } from "@/core/http/query-keys";
import {
  PAYMENT_POLL_INTERVAL_MS,
  PAYMENT_POLL_MAX_ATTEMPTS,
  shouldContinuePolling,
} from "./status";
import {
  orderPaymentStatusSchema,
  paymentSessionSchema,
  type CreateCheckoutSessionPayload,
  type OrderPaymentStatus,
  type PaymentProviderAdapter,
  type PaymentSession,
} from "./types";

/**
 * Creates a Stripe Checkout Session on the backend.
 * The backend MUST recalculate amounts in integer minor units from live catalog/inventory data.
 * Never send client-calculated totals as trusted prices.
 */
export async function createCheckoutSession(
  payload: CreateCheckoutSessionPayload,
  idempotencyKey: string
): Promise<PaymentSession> {
  return requestWithSchema(
    {
      method: "POST",
      url: API_PATHS.payments.stripeCheckoutSession,
      data: payload,
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    },
    paymentSessionSchema
  );
}

/**
 * Polls the authoritative backend order payment status (updated solely by Stripe Webhooks).
 */
export async function getPaymentStatus(
  orderId: string
): Promise<OrderPaymentStatus> {
  return requestWithSchema(
    {
      method: "GET",
      url: API_PATHS.payments.statusByOrderId(orderId),
    },
    orderPaymentStatusSchema
  );
}

/**
 * Decoupled PaymentProviderAdapter implementation for Stripe.
 * Swapping Hosted Checkout <-> Embedded Elements only touches `modules/payments/`.
 */
export const stripePaymentAdapter: PaymentProviderAdapter = {
  code: "STRIPE",
  label: "Card / Apple Pay / Google Pay (Stripe)",
  async initiate(orderId: string, idempotencyKey?: string) {
    const session = await createCheckoutSession(
      { orderId, items: [] },
      idempotencyKey ?? crypto.randomUUID()
    );

    if (session.redirectUrl) {
      return {
        redirectUrl: session.redirectUrl,
        nextStep: "redirect",
      };
    }

    return {
      nextStep: "confirmed",
    };
  },
};

export function useCreateStripeSession() {
  return useMutation({
    mutationFn: ({
      payload,
      idempotencyKey,
    }: {
      payload: CreateCheckoutSessionPayload;
      idempotencyKey: string;
    }) => createCheckoutSession(payload, idempotencyKey),
  });
}

export function usePaymentStatusPolling(orderId: string, enabled = true) {
  const [attempts, setAttempts] = useState(0);

  const query = useQuery({
    queryKey: queryKeys.payments.status(orderId),
    queryFn: async () => {
      try {
        return await getPaymentStatus(orderId);
      } finally {
        setAttempts((count) => count + 1);
      }
    },
    enabled: enabled && Boolean(orderId),
    refetchInterval: (q) => {
      const currentAttempts = q.state.dataUpdateCount;
      const status = q.state.data?.paymentStatus;
      return shouldContinuePolling(
        status,
        currentAttempts,
        PAYMENT_POLL_MAX_ATTEMPTS
      )
        ? PAYMENT_POLL_INTERVAL_MS
        : false;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const timedOutWaiting =
    attempts >= PAYMENT_POLL_MAX_ATTEMPTS &&
    query.data?.paymentStatus === "pending";

  return {
    ...query,
    attempts,
    timedOutWaiting,
  };
}
