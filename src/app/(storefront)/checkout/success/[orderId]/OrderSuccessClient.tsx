"use client";

import { useCallback } from "react";
import { useCartStore } from "@/modules/cart";
import { PaymentConfirmationPoller } from "@/modules/payments";

export function OrderSuccessClient({ orderId }: { orderId: string }) {
  const clearCart = useCartStore((state) => state.clearCart);

  const handlePaymentConfirmed = useCallback(() => {
    clearCart();
  }, [clearCart]);

  return (
    <PaymentConfirmationPoller
      orderId={orderId}
      onPaymentConfirmed={handlePaymentConfirmed}
    />
  );
}
