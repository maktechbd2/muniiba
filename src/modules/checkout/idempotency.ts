/**
 * Cart-fingerprint-bound Idempotency Key logic (Stripe Gotcha #2).
 *
 * Double-clicking "Pay Now" with an unchanged cart MUST reuse the SAME Idempotency-Key.
 * Changing ANY item, quantity, coupon, or shipping option MUST produce a NEW fingerprint
 * so checkout generates a fresh Idempotency-Key and avoids Stripe 400 IdempotencyError.
 */

export interface CartFingerprintInput {
  items: ReadonlyArray<{
    productId: string;
    variantId: string;
    quantity: number;
  }>;
  couponCode?: string | null;
  shippingMethodId?: string | null;
}

function fnv1aHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

export function computeCartFingerprint(input: CartFingerprintInput): string {
  const canonicalItems = [...input.items]
    .sort((a, b) => {
      const p = a.productId.localeCompare(b.productId);
      return p !== 0 ? p : a.variantId.localeCompare(b.variantId);
    })
    .map((item) => `${item.productId}:${item.variantId}:${item.quantity}`)
    .join("|");

  const coupon = (input.couponCode ?? "").trim().toUpperCase();
  const shipping = (input.shippingMethodId ?? "").trim();
  const canonical = `items=${canonicalItems};coupon=${coupon};shipping=${shipping}`;

  return `fp_${fnv1aHash(canonical)}`;
}

export interface IdempotencyRecord {
  fingerprint: string;
  key: string;
}

export function resolveIdempotencyKey(
  current: IdempotencyRecord | null,
  input: CartFingerprintInput,
  generateKey: () => string = () => crypto.randomUUID()
): IdempotencyRecord {
  const nextFingerprint = computeCartFingerprint(input);
  if (current && current.fingerprint === nextFingerprint) {
    return current;
  }
  return {
    fingerprint: nextFingerprint,
    key: generateKey(),
  };
}
