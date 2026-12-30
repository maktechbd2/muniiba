"use client";

import { DEMO_ORDERS } from "../data";
import { calculateOrderTotals } from "../order-details-utils";
import { useOrdersStore } from "../orders-store";
import { applyCancellations, findOrderById } from "../utils";

export function useOrderDetails(orderId: string) {
  const cancelledIds = useOrdersStore((state) => state.cancelledIds);
  const order = findOrderById(
    applyCancellations(DEMO_ORDERS, cancelledIds),
    orderId
  );

  return order ? { order, totals: calculateOrderTotals(order) } : null;
}
