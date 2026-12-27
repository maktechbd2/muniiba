import { z } from "zod";

export const stockItemSchema = z.object({
  sku: z.string().min(1),
  productId: z.string().min(1),
  variantId: z.string().min(1),
  onHand: z.number().int().nonnegative(),
  reserved: z.number().int().nonnegative(),
  lowStockThreshold: z.number().int().nonnegative().default(5),
});

export const stockReservationSchema = z.object({
  reservationId: z.string().min(1),
  sku: z.string().min(1),
  quantity: z.number().int().positive(),
  expiresAt: z.string(),
});

export type StockItem = z.infer<typeof stockItemSchema>;
export type StockReservation = z.infer<typeof stockReservationSchema>;

export function getAvailableStock(item: Pick<StockItem, "onHand" | "reserved">): number {
  return Math.max(0, item.onHand - item.reserved);
}

export function isLowStock(item: StockItem): boolean {
  const available = getAvailableStock(item);
  return available > 0 && available <= item.lowStockThreshold;
}

export function canFulfillQuantity(
  item: Pick<StockItem, "onHand" | "reserved">,
  requestedQty: number
): boolean {
  return requestedQty > 0 && getAvailableStock(item) >= requestedQty;
}
