import { describe, expect, it } from "vitest";
import { CHECKOUT_PRICING } from "../constants";
import { CHECKOUT_PROMO_CODES, CHECKOUT_REGIONS } from "../data";
import { billingFormSchema } from "../schema";
import {
  calculateOrderTotals,
  createOrderReference,
  extractBillingFieldErrors,
  findRegionCities,
  formatCheckoutCurrency,
  formatOrderTotalUsd,
  resolvePromoCode,
} from "../utils";

describe("buy-now-checkout utils", () => {
  it("formats USD currency amounts and total label consistently", () => {
    expect(formatCheckoutCurrency(320)).toBe("$320.00");
    expect(formatCheckoutCurrency(20)).toBe("$20.00");
    expect(formatCheckoutCurrency(357.99)).toBe("$357.99");
    expect(formatOrderTotalUsd(357.99)).toBe("$357.99 USD");
  });

  it("calculates exact Figma default totals without promo code", () => {
    const totals = calculateOrderTotals(
      CHECKOUT_PRICING.DEFAULT_SUBTOTAL,
      CHECKOUT_PRICING.DEFAULT_SHIPPING,
      CHECKOUT_PRICING.DEFAULT_TAX_AND_FEES,
      null
    );

    expect(totals).toEqual({
      subtotal: 320,
      shipping: 20,
      taxAndFees: 17.99,
      discount: 0,
      total: 357.99,
    });
  });

  it("applies percentage and fixed promo discounts safely without negative totals", () => {
    const percentPromo = resolvePromoCode("labiso10", CHECKOUT_PROMO_CODES);
    expect(percentPromo).not.toBeNull();

    const percentTotals = calculateOrderTotals(320, 20, 17.99, percentPromo);
    expect(percentTotals.discount).toBe(32);
    expect(percentTotals.total).toBe(325.99);

    const fixedPromo = resolvePromoCode(" SAVE20 ", CHECKOUT_PROMO_CODES);
    expect(fixedPromo).not.toBeNull();

    const fixedTotals = calculateOrderTotals(320, 20, 17.99, fixedPromo);
    expect(fixedTotals.discount).toBe(20);
    expect(fixedTotals.total).toBe(337.99);

    const clampedTotals = calculateOrderTotals(10, 0, 0, fixedPromo);
    expect(clampedTotals.discount).toBe(10);
    expect(clampedTotals.total).toBe(0);
  });

  it("returns null for unknown or empty promo codes", () => {
    expect(resolvePromoCode("", CHECKOUT_PROMO_CODES)).toBeNull();
    expect(resolvePromoCode("INVALID99", CHECKOUT_PROMO_CODES)).toBeNull();
  });

  it("resolves cities for a selected region and returns empty for unknown regions", () => {
    const waCities = findRegionCities("Washington", CHECKOUT_REGIONS);
    expect(waCities).toContain("Seattle");
    expect(findRegionCities("UnknownState", CHECKOUT_REGIONS)).toEqual([]);
  });

  it("extracts field-level errors from Zod billing validation failure", () => {
    const result = billingFormSchema.safeParse({
      firstName: "",
      lastName: "",
      email: "bad-email",
      phone: "12",
      region: "",
      city: "",
      zipCode: "1",
      address: "",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = extractBillingFieldErrors(result.error);
      expect(errors.firstName).toBeDefined();
      expect(errors.lastName).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.phone).toBeDefined();
      expect(errors.region).toBeDefined();
      expect(errors.city).toBeDefined();
      expect(errors.zipCode).toBeDefined();
      expect(errors.address).toBeDefined();
    }
  });

  it("generates a deterministic-format order reference", () => {
    const reference = createOrderReference(1700000123456);
    expect(reference).toMatch(/^LBS-\d{6}$/);
  });
});
