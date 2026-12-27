import { describe, expect, it } from "vitest";
import {
  getCompareAtPricePaisa,
  getDiscountPercentage,
  getEffectivePricePaisa,
  getTotalStock,
  isInStock,
  slugify,
} from "../rules";
import type { Product } from "../types";

const baseProduct: Product = {
  id: "p1",
  slug: "premium-linen-panjabi",
  name: "Premium Linen Panjabi",
  shortDescription: "",
  description: "",
  categorySlug: "panjabi",
  pricePaisa: 250000,
  compareAtPricePaisa: 300000,
  images: [],
  ratingAverage: 4.8,
  reviewCount: 12,
  createdAt: "2026-01-01T00:00:00Z",
  variants: [
    {
      id: "v-m",
      sku: "PNJ-M",
      title: "Medium",
      pricePaisa: 220000,
      compareAtPricePaisa: 280000,
      stock: 0,
      attributes: { size: "M" },
    },
    {
      id: "v-l",
      sku: "PNJ-L",
      title: "Large",
      pricePaisa: 240000,
      compareAtPricePaisa: 300000,
      stock: 4,
      attributes: { size: "L" },
    },
    {
      id: "v-xl",
      sku: "PNJ-XL",
      title: "XL",
      pricePaisa: 260000,
      compareAtPricePaisa: 320000,
      stock: 2,
      attributes: { size: "XL" },
    },
  ],
};

describe("catalog rules", () => {
  it("picks the lowest in-stock variant price when no variant is selected", () => {
    // v-m is cheaper (220000) but out of stock, so effective price is v-l (240000)
    expect(getEffectivePricePaisa(baseProduct)).toBe(240000);
  });

  it("uses the selected variant price and compare-at price when specified", () => {
    const xl = baseProduct.variants[2];
    expect(getEffectivePricePaisa(baseProduct, xl)).toBe(260000);
    expect(getCompareAtPricePaisa(baseProduct, xl)).toBe(320000);
  });

  it("computes rounded discount percentage and returns 0 when not discounted", () => {
    expect(getDiscountPercentage(240000, 300000)).toBe(20);
    expect(getDiscountPercentage(300000, 300000)).toBe(0);
    expect(getDiscountPercentage(320000, 300000)).toBe(0);
    expect(getDiscountPercentage(200000, null)).toBe(0);
  });

  it("computes stock availability accurately across product and variants", () => {
    expect(getTotalStock(baseProduct)).toBe(6);
    expect(isInStock(baseProduct)).toBe(true);
    expect(isInStock(baseProduct, baseProduct.variants[0])).toBe(false);
    expect(isInStock(baseProduct, baseProduct.variants[1])).toBe(true);
    expect(isInStock({ variants: [] })).toBe(false);
  });

  it("slugifies titles cleanly including accents, punctuation, and extra spaces", () => {
    expect(slugify("  Muniiba Eid Collection — 2026!  ")).toBe(
      "muniiba-eid-collection-2026"
    );
    expect(slugify("Café Crème_Shirt")).toBe("cafe-creme-shirt");
  });
});
