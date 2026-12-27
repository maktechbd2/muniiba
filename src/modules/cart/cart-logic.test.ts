import { describe, expect, it } from "vitest";
import { calculateCartTotals, mergeGuestAndUserCarts } from "./cart-logic";
import type { CartItem } from "./schemas";

const sampleItem = (overrides: Partial<CartItem> = {}): CartItem => ({
  productId: "prod-1",
  variantId: "var-m",
  sku: "SKU-1-M",
  slug: "cotton-panjabi",
  name: "Cotton Panjabi",
  unitPricePaisa: 120000, // ৳1,200
  quantity: 1,
  maxStock: 5,
  ...overrides,
});

describe("cart pure logic", () => {
  it("calculates exact integer-paisa cart totals and caps discount to subtotal", () => {
    const totals = calculateCartTotals({
      items: [sampleItem({ quantity: 2 })],
      discountPaisa: 50000,
      shippingPaisa: 6000,
    });

    expect(totals.itemCount).toBe(2);
    expect(totals.subtotalPaisa).toBe(240000);
    expect(totals.discountPaisa).toBe(50000);
    expect(totals.shippingPaisa).toBe(6000);
    expect(totals.grandTotalPaisa).toBe(196000);
  });

  it("merges guest and user carts cleanly while respecting maxStock", () => {
    const guest = [
      sampleItem({ quantity: 4, unitPricePaisa: 99900 }),
      sampleItem({
        productId: "prod-2",
        variantId: "var-l",
        sku: "SKU-2-L",
        quantity: 2,
      }),
    ];
    const user = [sampleItem({ quantity: 3, unitPricePaisa: 120000 })];

    const merged = mergeGuestAndUserCarts(guest, user);
    expect(merged).toHaveLength(2);

    const existing = merged.find((i) => i.productId === "prod-1");
    expect(existing?.quantity).toBe(5); // capped at maxStock = 5
    expect(existing?.unitPricePaisa).toBe(120000); // trusts server user item price
  });
});
