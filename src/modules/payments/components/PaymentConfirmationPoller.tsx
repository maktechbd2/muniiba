"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";
import { Button } from "@/shared/ui";
import { formatMoney } from "@/shared/utils/money";
import { usePaymentStatusPolling } from "../api";
import {
  getPaymentStatusLabel,
  shouldClearCartForPaymentStatus,
} from "../status";

export interface PaymentConfirmationPollerProps {
  orderId: string;
  /**
   * Called ONCE only when backend webhook confirms paymentStatus === "paid".
   * Wire your cart clear action here — NEVER clear cart simply on page mount.
   */
  onPaymentConfirmed?: () => void;
}

export function PaymentConfirmationPoller({
  orderId,
  onPaymentConfirmed,
}: PaymentConfirmationPollerProps) {
  const confirmedRef = useRef(false);
  const query = usePaymentStatusPolling(orderId);
  const status = query.data?.paymentStatus ?? "pending";
  const { timedOutWaiting } = query;

  useEffect(() => {
    if (!confirmedRef.current && shouldClearCartForPaymentStatus(query.data?.paymentStatus)) {
      confirmedRef.current = true;
      onPaymentConfirmed?.();
    }
  }, [query.data?.paymentStatus, onPaymentConfirmed]);

  if (status === "paid") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="size-12 text-emerald-600" />
        <h1 className="text-2xl font-semibold tracking-tight">
          {getPaymentStatusLabel("paid")}
        </h1>
        <p className="text-sm text-muted-foreground">
          Order <span className="font-mono font-medium">{query.data?.orderNumber ?? orderId}</span>{" "}
          has been verified via Stripe.
          {query.data?.amountMinor !== undefined
            ? ` Total paid: ${formatMoney(query.data.amountMinor, {
                currency: query.data.currency,
              })}.`
            : ""}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {query.data?.receiptUrl ? (
            <Button asChild variant="outline">
              <a
                href={query.data.receiptUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Stripe Receipt
              </a>
            </Button>
          ) : null}
          <Button asChild>
            <Link href="/account/orders">View My Orders</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (status === "failed" || status === "expired") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-8 text-center">
        <XCircle className="size-12 text-destructive" />
        <h1 className="text-2xl font-semibold tracking-tight">
          {getPaymentStatusLabel(status)}
        </h1>
        <p className="max-w-md text-sm text-muted-foreground">
          {status === "expired"
            ? "Your checkout session expired and reserved stock was released. Your cart is still intact."
            : "Your payment could not be completed. No charge was captured."}
        </p>
        <Button asChild>
          <Link href="/checkout">Return to Checkout</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-8 text-center">
      {timedOutWaiting ? (
        <Clock className="size-10 text-amber-500" />
      ) : (
        <Loader2 className="size-10 animate-spin text-primary" />
      )}
      <h1 className="text-2xl font-semibold tracking-tight">
        {timedOutWaiting
          ? "Payment Verification In Progress"
          : getPaymentStatusLabel("pending")}
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        {timedOutWaiting
          ? "Stripe confirmation is taking slightly longer than usual. You will receive an email confirmation as soon as the webhook completes."
          : `Waiting for Stripe webhook confirmation for order ${orderId}...`}
      </p>
      <Button asChild variant="outline" size="sm">
        <Link href="/track-order">Track Order Status</Link>
      </Button>
    </div>
  );
}
