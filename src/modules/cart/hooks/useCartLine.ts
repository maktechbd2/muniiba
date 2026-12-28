"use client";

import { getCartItemHref } from "../cart-catalog";
import { calculateCartTotals } from "../cart-logic";
import { useCartStore } from "../cart-store";
import { CART_LIMITS } from "../constants";
import type { CartItem } from "../schemas";

export interface UseCartLineResult {
  readonly href: string | undefined;
  readonly lineTotal: number;
  readonly canDecrease: boolean;
  readonly canIncrease: boolean;
  readonly decrease: () => void;
  readonly increase: () => void;
  readonly remove: () => void;
}

export function useCartLine(item: CartItem): UseCartLineResult {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const maxQuantity = item.maxStock ?? CART_LIMITS.MAX_QUANTITY;

  const changeQuantityBy = (step: number) =>
    updateQuantity(item.productId, item.variantId, item.quantity + step);

  return {
    href: getCartItemHref(item.slug),
    lineTotal: calculateCartTotals({ items: [item] }).subtotalPaisa,
    canDecrease: item.quantity > CART_LIMITS.MIN_QUANTITY,
    canIncrease: item.quantity < maxQuantity,
    decrease: () => changeQuantityBy(-CART_LIMITS.QUANTITY_STEP),
    increase: () => changeQuantityBy(CART_LIMITS.QUANTITY_STEP),
    remove: () => removeItem(item.productId, item.variantId),
  };
}
