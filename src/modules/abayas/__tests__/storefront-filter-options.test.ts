import { describe, expect, it } from "vitest";
import { ABAYAS_PRICE_TIERS } from "../constants";
import { ABAYAS_CATALOG_PRODUCTS } from "../data";
import {
  collectStorefrontBrands,
  getPriceRangeForAmount,
  getStorefrontFilterDefinitions,
  parsePriceBound,
  STOREFRONT_COLOR_OPTIONS,
  STOREFRONT_CONDITION_OPTIONS,
  STOREFRONT_FABRIC_OPTIONS,
  STOREFRONT_SIZE_OPTIONS,
} from "../storefront-filter-options";

describe("storefront filter options", () => {
  it("uses the client option lists", () => {
    expect(STOREFRONT_SIZE_OPTIONS[0]).toBe("One Size");
    expect(STOREFRONT_SIZE_OPTIONS).toContain("0");
    expect(STOREFRONT_SIZE_OPTIONS).toContain("20");
    expect(STOREFRONT_CONDITION_OPTIONS).toEqual([
      "Fair",
      "Good",
      "Like New",
      "New with Tags",
    ]);
    expect(STOREFRONT_COLOR_OPTIONS).toContain("Navy");
    expect(STOREFRONT_FABRIC_OPTIONS).toContain("Georgette");
  });

  it("shows only the client filter groups for each category", () => {
    expect(
      getStorefrontFilterDefinitions("hijabs", []).map((group) => group.label)
    ).toEqual([
      "Size",
      "Condition",
      "Price",
      "Sheerness",
      "Color",
      "Brand",
      "Fabric",
    ]);
    expect(
      getStorefrontFilterDefinitions("accessories", []).map((group) => group.key)
    ).toEqual(["condition", "price", "color", "brand", "fabric"]);
    expect(
      getStorefrontFilterDefinitions("trousers", []).map((group) => group.label)
    ).toEqual([
      "Size",
      "Condition",
      "Price",
      "Length",
      "Fit",
      "Color",
      "Brand",
      "Fabric",
    ]);
  });

  it("builds brand options from seller listings and maps price tiers", () => {
    expect(collectStorefrontBrands(ABAYAS_CATALOG_PRODUCTS)).toEqual([
      "Haya Studio",
      "Modest Loom",
      "Noor Collection",
      "Supreme",
    ]);
    expect(getPriceRangeForAmount(20)).toBe(ABAYAS_PRICE_TIERS.UNDER_25);
    expect(getPriceRangeForAmount(185)).toBe(ABAYAS_PRICE_TIERS.BETWEEN_100_200);
    expect(getPriceRangeForAmount(250)).toBe(ABAYAS_PRICE_TIERS.OVER_200);
    expect(parsePriceBound("")).toBeNull();
    expect(parsePriceBound("40")).toBe(40);
  });
});
