import { formatMoney, type MinorUnitAmount } from "@/shared/utils/money";
import {
  CART_COPY,
  CART_CURRENCY,
  CART_LIMITS,
  CART_QUANTITY_PAD_CHAR,
} from "./constants";
import type { CartItem } from "./schemas";

export function formatCartPrice(minorAmount: MinorUnitAmount): string {
  return formatMoney(minorAmount, {
    currency: CART_CURRENCY,
    showDecimals: true,
  });
}

export function formatCartQuantity(quantity: number): string {
  return String(quantity).padStart(
    CART_LIMITS.QUANTITY_PAD_LENGTH,
    CART_QUANTITY_PAD_CHAR
  );
}

export function formatCheckoutLabel(quantity: number): string {
  const unit =
    quantity === CART_LIMITS.SINGULAR_COUNT
      ? CART_COPY.SINGULAR_ITEM
      : CART_COPY.PLURAL_ITEMS;
  return `${CART_COPY.CHECKOUT_PREFIX} ${quantity} ${unit}`;
}

export function formatCartCount(count: number): string {
  const label =
    count === CART_LIMITS.SINGULAR_COUNT
      ? CART_COPY.COUNT_SINGULAR
      : CART_COPY.COUNT_PLURAL;
  return `${count} ${label}`;
}

export function buildSellerHandle(sellerName: string): string {
  return `@${sellerName.trim().toLowerCase().replace(/\s+/g, "_")}`;
}

export function getCartLineKey({ productId, variantId }: CartItem): string {
  return `${productId}::${variantId}`;
}

export function countCartItems(items: readonly CartItem[]): number {
  return items.reduce<number>(
    (total, item) => total + item.quantity,
    CART_LIMITS.EMPTY_COUNT
  );
}
