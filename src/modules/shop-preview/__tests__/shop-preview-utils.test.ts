import { describe, expect, it } from "vitest";
import {
  SHOP_PREVIEW_COUNTS,
  SHOP_PREVIEW_DEFAULTS,
} from "../constants";
import {
  SHOP_PREVIEW_FILTER_DEFINITIONS,
  SHOP_PREVIEW_PRODUCTS,
  SHOP_PREVIEW_PROFILE,
} from "../data";
import {
  buildShopActiveChips,
  createInitialShopFilters,
  filterShopPreviewProducts,
  formatFollowerCount,
  hasActiveShopFilters,
  removeShopFilterOption,
  sanitizeShopSearchQuery,
  toggleShopFilterOption,
} from "../utils";

describe("shop-preview dataset integrity", () => {
  it("contains 20 products (4 rows x 5 columns), 6 filter dropdowns, and local .webp images", () => {
    expect(SHOP_PREVIEW_PRODUCTS).toHaveLength(
      SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL
    );
    expect(SHOP_PREVIEW_FILTER_DEFINITIONS).toHaveLength(
      SHOP_PREVIEW_COUNTS.FILTER_DROPDOWNS
    );
    expect(SHOP_PREVIEW_PROFILE.avatarSrc).toMatch(
      /^\/assets\/shop-preview\/.+\.webp$/
    );
    expect(SHOP_PREVIEW_PROFILE.avatarSrc).not.toContain("figma.com");

    for (const product of SHOP_PREVIEW_PRODUCTS) {
      expect(product.imageSrc).toMatch(/^\/assets\/.+\.webp$/);
      expect(product.imageSrc).not.toContain("figma.com");
    }
  });
});

describe("shop-preview pure utilities", () => {
  it("initializes with the default Supreme brand chip and supports toggle/remove", () => {
    const initial = createInitialShopFilters();
    expect(initial.brand).toEqual([SHOP_PREVIEW_DEFAULTS.INITIAL_BRAND_CHIP]);
    expect(hasActiveShopFilters(initial, "")).toBe(true);
    expect(buildShopActiveChips(initial)).toEqual([
      {
        filterKey: "brand",
        value: SHOP_PREVIEW_DEFAULTS.INITIAL_BRAND_CHIP,
      },
    ]);

    const added = toggleShopFilterOption(initial, "category", "Dresses");
    expect(added.category).toEqual(["Dresses"]);

    const removed = removeShopFilterOption(
      added,
      "brand",
      SHOP_PREVIEW_DEFAULTS.INITIAL_BRAND_CHIP
    );
    expect(removed.brand).toEqual([]);
  });

  it("sanitizes unsafe search input and filters products accurately", () => {
    expect(sanitizeShopSearchQuery("  <script>Handbag</script>  ")).toBe(
      "scriptHandbag/script"
    );

    const initial = createInitialShopFilters();
    expect(
      filterShopPreviewProducts(SHOP_PREVIEW_PRODUCTS, initial, "")
    ).toHaveLength(SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL);

    const handbags = filterShopPreviewProducts(
      SHOP_PREVIEW_PRODUCTS,
      initial,
      "Handbag"
    );
    expect(handbags.length).toBeGreaterThan(0);
    expect(handbags.every((p) => p.title.includes("Handbag"))).toBe(true);

    const withCategory = toggleShopFilterOption(initial, "category", "Jewelry");
    const jewelry = filterShopPreviewProducts(
      SHOP_PREVIEW_PRODUCTS,
      withCategory,
      ""
    );
    expect(jewelry.length).toBeGreaterThan(0);
    expect(jewelry.every((p) => p.title.includes("Jewelry"))).toBe(true);
  });

  it("formats follower counts cleanly", () => {
    expect(formatFollowerCount(970)).toBe("970");
    expect(formatFollowerCount(971)).toBe("971");
  });
});
