import {
  addMoney,
  clampNonNegative,
  multiplyMoney,
  subtractMoney,
  type Paisa,
} from "@/shared/utils/money";
import type { CartItem, CartTotals } from "./schemas";

export interface CartTotalsInput {
  items: readonly CartItem[];
  discountPaisa?: Paisa;
  shippingPaisa?: Paisa;
  taxPaisa?: Paisa;
}

export function calculateCartTotals({
  items,
  discountPaisa = 0,
  shippingPaisa = 0,
  taxPaisa = 0,
}: CartTotalsInput): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalPaisa = items.reduce(
    (sum, item) => addMoney(sum, multiplyMoney(item.unitPricePaisa, item.quantity)),
    0
  );
  const safeDiscount = Math.min(clampNonNegative(discountPaisa), subtotalPaisa);
  const discountedSubtotal = subtractMoney(subtotalPaisa, safeDiscount);
  const grandTotalPaisa = addMoney(
    discountedSubtotal,
    clampNonNegative(shippingPaisa),
    clampNonNegative(taxPaisa)
  );

  return {
    itemCount,
    subtotalPaisa,
    discountPaisa: safeDiscount,
    shippingPaisa: clampNonNegative(shippingPaisa),
    taxPaisa: clampNonNegative(taxPaisa),
    grandTotalPaisa,
  };
}

/**
 * Pure Guest-to-User Cart Merge.
 * Combines quantities for matching (productId + variantId), respects maxStock ceiling,
 * and trusts server item pricing when the same variant exists on both sides.
 */
export function mergeGuestAndUserCarts(
  guestItems: readonly CartItem[],
  userItems: readonly CartItem[]
): CartItem[] {
  const merged = new Map<string, CartItem>();

  const makeKey = (item: CartItem) => `${item.productId}::${item.variantId}`;

  for (const item of userItems) {
    merged.set(makeKey(item), { ...item });
  }

  for (const guestItem of guestItems) {
    const key = makeKey(guestItem);
    const existing = merged.get(key);
    if (!existing) {
      const cappedQty =
        guestItem.maxStock !== undefined
          ? Math.min(guestItem.quantity, guestItem.maxStock)
          : guestItem.quantity;
      if (cappedQty > 0) {
        merged.set(key, { ...guestItem, quantity: cappedQty });
      }
      continue;
    }

    const combinedQty = existing.quantity + guestItem.quantity;
    const stockCap = existing.maxStock ?? guestItem.maxStock;
    const finalQty =
      stockCap !== undefined ? Math.min(combinedQty, stockCap) : combinedQty;

    merged.set(key, {
      ...existing,
      quantity: Math.max(1, finalQty),
    });
  }

  return Array.from(merged.values());
}
