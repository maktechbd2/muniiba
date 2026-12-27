export const ORDER_STATUSES = [
  "PENDING_PAYMENT",
  "EXPIRED",
  "PLACED",
  "CONFIRMED",
  "PACKING",
  "SHIPPED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
  "RETURN_REQUESTED",
  "RETURNED",
  "PARTIALLY_REFUNDED",
  "REFUNDED",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ALLOWED_ORDER_TRANSITIONS: Readonly<
  Record<OrderStatus, readonly OrderStatus[]>
> = {
  // checkout.session.expired -> EXPIRED (releases reserved stock)
  // checkout.session.completed -> CONFIRMED
  PENDING_PAYMENT: ["PLACED", "CONFIRMED", "EXPIRED", "CANCELLED"],
  EXPIRED: [],
  PLACED: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PACKING", "CANCELLED", "PARTIALLY_REFUNDED", "REFUNDED"],
  PACKING: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["OUT_FOR_DELIVERY", "DELIVERED", "RETURN_REQUESTED"],
  OUT_FOR_DELIVERY: ["DELIVERED", "RETURN_REQUESTED"],
  DELIVERED: ["RETURN_REQUESTED", "PARTIALLY_REFUNDED", "REFUNDED"],
  CANCELLED: ["PARTIALLY_REFUNDED", "REFUNDED"],
  RETURN_REQUESTED: ["RETURNED", "DELIVERED"],
  RETURNED: ["PARTIALLY_REFUNDED", "REFUNDED"],
  PARTIALLY_REFUNDED: ["REFUNDED"],
  REFUNDED: [],
};

export function canTransitionOrder(
  from: OrderStatus,
  to: OrderStatus
): boolean {
  return ALLOWED_ORDER_TRANSITIONS[from].includes(to);
}

export function assertOrderTransition(
  from: OrderStatus,
  to: OrderStatus
): OrderStatus {
  if (!canTransitionOrder(from, to)) {
    throw new Error(`Invalid order transition from "${from}" to "${to}".`);
  }
  return to;
}

export function isTerminalOrderStatus(status: OrderStatus): boolean {
  return ALLOWED_ORDER_TRANSITIONS[status].length === 0;
}
