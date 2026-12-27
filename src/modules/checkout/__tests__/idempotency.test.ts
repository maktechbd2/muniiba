import { describe, expect, it } from "vitest";
import { computeCartFingerprint, resolveIdempotencyKey } from "../idempotency";

describe("checkout cart-fingerprint Idempotency-Key", () => {
  it("produces identical fingerprint regardless of item order", () => {
    const a = computeCartFingerprint({
      items: [
        { productId: "p2", variantId: "v1", quantity: 1 },
        { productId: "p1", variantId: "v2", quantity: 3 },
      ],
      couponCode: "eid20",
      shippingMethodId: "dhaka-std",
    });

    const b = computeCartFingerprint({
      items: [
        { productId: "p1", variantId: "v2", quantity: 3 },
        { productId: "p2", variantId: "v1", quantity: 1 },
      ],
      couponCode: "EID20",
      shippingMethodId: "dhaka-std",
    });

    expect(a).toBe(b);
  });

  it("reuses the same key on double-click and rotates key when cart/coupon/shipping changes", () => {
    let counter = 0;
    const gen = () => `key-${++counter}`;

    const initialInput = {
      items: [{ productId: "p1", variantId: "v1", quantity: 1 }],
      couponCode: null,
      shippingMethodId: "std",
    };

    const first = resolveIdempotencyKey(null, initialInput, gen);
    const secondClick = resolveIdempotencyKey(first, initialInput, gen);
    expect(secondClick.key).toBe("key-1");

    // User adds coupon -> MUST generate a brand-new Stripe Idempotency-Key
    const afterCoupon = resolveIdempotencyKey(
      secondClick,
      { ...initialInput, couponCode: "SAVE10" },
      gen
    );
    expect(afterCoupon.key).toBe("key-2");

    // User changes quantity -> MUST generate another fresh Idempotency-Key
    const afterQtyChange = resolveIdempotencyKey(
      afterCoupon,
      {
        ...initialInput,
        couponCode: "SAVE10",
        items: [{ productId: "p1", variantId: "v1", quantity: 2 }],
      },
      gen
    );
    expect(afterQtyChange.key).toBe("key-3");
  });
});
