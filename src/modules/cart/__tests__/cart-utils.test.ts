import { describe, expect, it } from "vitest";
import { ABAYAS_CATALOG_PRODUCTS } from "@/modules/abayas/data";
import {
  RECENTLY_VIEWED_PRODUCTS,
  SUGGESTED_PRODUCTS,
  YOU_LIKES_PRODUCTS,
} from "@/modules/landing/data";
import {
  SHOP_PREVIEW_LIKED_PRODUCTS,
  SHOP_PREVIEW_PRODUCTS,
} from "@/modules/shop-preview/data";
import { createCatalogCartItem, getCartItemHref } from "../cart-catalog";
import { DEMO_CART_ITEMS } from "../cart-seed";
import { cartItemSchema } from "../schemas";
import {
  buildSellerHandle,
  formatCartCount,
  formatCartPrice,
  formatCartQuantity,
  formatCheckoutLabel,
} from "../utils";

describe("cart utils", () => {
  it("formats prices, quantities and labels like Figma 101:19258", () => {
    expect(formatCartPrice(1200)).toBe("$12.00");
    expect(formatCartQuantity(3)).toBe("03");
    expect(formatCartQuantity(12)).toBe("12");
    expect(formatCheckoutLabel(1)).toBe("Checkout 1 Item");
    expect(formatCheckoutLabel(3)).toBe("Checkout 3 Items");
    expect(formatCartCount(1)).toBe("1 item in your cart");
    expect(buildSellerHandle("Noor Collection")).toBe("@noor_collection");
  });

  it("builds a valid cart item for every product with an Add to bag button", () => {
    const addableProducts = [
      ...SUGGESTED_PRODUCTS,
      ...RECENTLY_VIEWED_PRODUCTS,
      ...YOU_LIKES_PRODUCTS,
      ...ABAYAS_CATALOG_PRODUCTS,
      ...SHOP_PREVIEW_PRODUCTS,
      ...SHOP_PREVIEW_LIKED_PRODUCTS,
    ];

    for (const { id, title } of addableProducts) {
      const item = createCatalogCartItem(id);
      expect(cartItemSchema.safeParse(item).success).toBe(true);
      expect(item?.name).toBe(title);
    }
  });

  it("treats the same piece added from different pages as one product", () => {
    const fromCatalog = createCatalogCartItem("abaya-premium-handbag-1");

    expect(createCatalogCartItem("shop-abaya-premium-handbag-1")).toEqual(
      fromCatalog
    );
    expect(createCatalogCartItem("suggested-2")).toEqual(fromCatalog);
    expect(fromCatalog?.unitPricePaisa).toBe(18500);
  });

  it("ignores unknown product ids", () => {
    expect(createCatalogCartItem("<script>alert(1)</script>")).toBeNull();
  });

  it("links only items that have a real detail page", () => {
    expect(getCartItemHref("abaya-premium-handbag-1")).toBe(
      "/abayas/abaya-premium-handbag-1"
    );
    expect(getCartItemHref(DEMO_CART_ITEMS[0]!.slug)).toBeUndefined();
  });

  it("seeds the three demo items from Figma", () => {
    expect(DEMO_CART_ITEMS).toHaveLength(3);
    for (const item of DEMO_CART_ITEMS) {
      expect(cartItemSchema.safeParse(item).success).toBe(true);
    }
  });
});
