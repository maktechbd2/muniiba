import { describe, expect, it } from "vitest";
import {
  LANDING_ASSETS,
  LANDING_CAROUSEL,
  LANDING_COUNTS,
  LANDING_CURRENCY,
} from "../constants";
import {
  CATEGORY_CAROUSEL_ITEMS,
  DISCOVER_SELLERS,
  HERO_HIGHLIGHTS,
  NAV_CATEGORIES,
  RECENTLY_VIEWED_PRODUCTS,
  SUGGESTED_PRODUCTS,
  YOU_LIKES_PRODUCTS,
} from "../data";
import {
  computeNextCarouselIndex,
  filterLandingProducts,
  getProductSlug,
  getUniqueCategoryProducts,
  toCategoryFilterProduct,
  formatCategoryPieceCount,
  formatLandingPrice,
  formatSellerMeta,
  toggleIdInSet,
} from "../utils";

describe("landing pure utilities", () => {
  it("formats dollar prices using the landing currency symbol", () => {
    expect(formatLandingPrice(185)).toBe(`${LANDING_CURRENCY.SYMBOL}185`);
    expect(formatLandingPrice(80)).toBe(`${LANDING_CURRENCY.SYMBOL}80`);
    expect(formatLandingPrice(0)).toBe(`${LANDING_CURRENCY.SYMBOL}0`);
  });

  it("formats category curated piece counts accurately", () => {
    expect(formatCategoryPieceCount(142)).toBe("142 curated pieces");
    expect(formatCategoryPieceCount(1)).toBe("1 curated piece");
  });

  it("formats seller piece count and city metadata", () => {
    expect(formatSellerMeta(38, "London")).toBe("38 pieces · London");
    expect(formatSellerMeta(1, "Seattle")).toBe("1 piece · Seattle");
  });

  it("filters products by search query across title, seller, and category", () => {
    const byTitle = filterLandingProducts(SUGGESTED_PRODUCTS, "handbag", null);
    expect(byTitle.length).toBeGreaterThan(0);
    expect(
      byTitle.every((item) => item.title.toLowerCase().includes("handbag"))
    ).toBe(true);

    const byTrimmedUpper = filterLandingProducts(
      SUGGESTED_PRODUCTS,
      "  JEWELRY  ",
      null
    );
    expect(byTrimmedUpper.length).toBeGreaterThan(0);
    expect(
      byTrimmedUpper.every((item) =>
        item.title.toLowerCase().includes("jewelry")
      )
    ).toBe(true);
  });

  it("filters products by category slug and combines with search query", () => {
    const dressesOnly = filterLandingProducts(
      SUGGESTED_PRODUCTS,
      "",
      "dresses"
    );
    expect(dressesOnly.length).toBeGreaterThan(0);
    expect(dressesOnly.every((item) => item.categorySlug === "dresses")).toBe(
      true
    );

    const noMatch = filterLandingProducts(
      SUGGESTED_PRODUCTS,
      "nonexistent-xyz",
      "dresses"
    );
    expect(noMatch).toHaveLength(0);
  });

  it("clamps carousel index safely within valid bounds", () => {
    const total = 8;
    const visible = LANDING_CAROUSEL.DESKTOP_VISIBLE_COUNT;
    const maxIndex = total - visible;

    expect(computeNextCarouselIndex(0, "prev", total, visible)).toBe(0);
    expect(computeNextCarouselIndex(0, "next", total, visible)).toBe(1);
    expect(computeNextCarouselIndex(maxIndex, "next", total, visible)).toBe(
      maxIndex
    );
    expect(computeNextCarouselIndex(maxIndex, "prev", total, visible)).toBe(
      maxIndex - 1
    );
    expect(computeNextCarouselIndex(0, "next", 3, 5)).toBe(0);
  });

  it("toggles an identifier in a ReadonlySet immutably", () => {
    const initial = new Set<string>(["a", "b"]);
    const added = toggleIdInSet(initial, "c");
    expect(added.has("c")).toBe(true);
    expect(initial.has("c")).toBe(false);

    const removed = toggleIdInSet(added, "b");
    expect(removed.has("b")).toBe(false);
    expect(removed.size).toBe(2);
  });
});

describe("landing data & asset integrity", () => {
  it("matches Figma item counts across navigation, hero, grids, carousel, and sellers", () => {
    expect(NAV_CATEGORIES).toHaveLength(LANDING_COUNTS.NAV_CATEGORIES);
    expect(HERO_HIGHLIGHTS).toHaveLength(LANDING_COUNTS.HERO_HIGHLIGHTS);
    expect(SUGGESTED_PRODUCTS).toHaveLength(LANDING_COUNTS.PRODUCTS_PER_SECTION);
    expect(RECENTLY_VIEWED_PRODUCTS).toHaveLength(
      LANDING_COUNTS.PRODUCTS_PER_SECTION
    );
    expect(YOU_LIKES_PRODUCTS).toHaveLength(LANDING_COUNTS.PRODUCTS_PER_SECTION);
    expect(CATEGORY_CAROUSEL_ITEMS.length).toBeGreaterThanOrEqual(
      LANDING_CAROUSEL.DESKTOP_VISIBLE_COUNT
    );
    expect(DISCOVER_SELLERS).toHaveLength(LANDING_COUNTS.DISCOVER_SELLERS);
  });

  it("keeps one product card per unique piece inside a category page", () => {
    const dresses = getUniqueCategoryProducts(SUGGESTED_PRODUCTS, "dresses");
    expect(dresses.length).toBeGreaterThan(0);
    expect(dresses.every((product) => product.categorySlug === "dresses")).toBe(
      true
    );
    expect(new Set(dresses.map((product) => product.title)).size).toBe(
      dresses.length
    );
  });

  it("maps a category product onto the shared catalog filter attributes", () => {
    const dress = getUniqueCategoryProducts(SUGGESTED_PRODUCTS, "dresses")[0];
    expect(dress).toBeDefined();
    if (!dress) {
      throw new Error("Expected a dresses product.");
    }

    expect(dress.href).toBe("/abayas/abaya-elegant-womens-dress-1");
    expect(getProductSlug(dress.href)).toBe("elegant-womens-dress");

    const filterProduct = toCategoryFilterProduct(dress);
    expect(filterProduct.attributes.size).toBe("M");
    expect(filterProduct.attributes.brands).toContain("Supreme");
    expect(filterProduct.attributes.color).toBe("Terracotta");
  });

  it("stores every asset as a local /assets/ path with zero temporary Figma URLs", () => {
    const assetValues = Object.values(LANDING_ASSETS);
    expect(assetValues.length).toBeGreaterThan(0);
    for (const assetPath of assetValues) {
      expect(assetPath.startsWith("/assets/")).toBe(true);
      expect(assetPath.includes("figma.com")).toBe(false);
    }
    expect(LANDING_ASSETS.LOGO).toBe("/assets/logo2.webp");
  });
});
