"use client";

import { useCallback } from "react";
import { createCatalogCartItem } from "../cart-catalog";
import { useCartStore } from "../cart-store";
import type { CartItem } from "../schemas";
import { countCartItems } from "../utils";

export interface UseCartBagResult {
  readonly bagCount: number;
  readonly addItem: (item: CartItem) => void;
  readonly addProduct: (productId: string) => void;
}

export function useCartBag(): UseCartBagResult {
  const bagCount = useCartStore((state) => countCartItems(state.items));
  const addItem = useCartStore((state) => state.addItem);

  const addProduct = useCallback(
    (productId: string) => {
      const item = createCatalogCartItem(productId);
      if (item) {
        addItem(item);
      }
    },
    [addItem]
  );

  return { bagCount, addItem, addProduct };
}
