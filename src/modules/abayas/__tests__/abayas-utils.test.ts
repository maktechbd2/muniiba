import { describe, expect, it } from "vitest";
import { ABAYAS_COUNTS } from "../constants";
import {
  ABAYAS_CATALOG_PRODUCTS,
  ABAYAS_FILTER_DEFINITIONS,
  getAbayaFilterAttributes,
} from "../data";
import { abayasSearchSchema, sanitizeAbayasSearchQuery } from "../schema";
import {
  filterAbayasCatalog,
  flattenActiveFilterChips,
  formatAbayaPrice,
  toggleAbayaIdInSet,
} from "../utils";

describe("abayas search sanitization & schema validation", () => {
  it("strips HTML tags, control characters, and collapses whitespace", () => {
    expect(
      sanitizeAbayasSearchQuery(
        "<script>alert(1)</script>   Elegant\u0000 Dress  "
      )
    ).toBe("alert(1) Elegant Dress");
  });

  it("caps search queries to MAX_QUERY_LENGTH", () => {
    const oversized = "a".repeat(ABAYAS_COUNTS.MAX_QUERY_LENGTH + 35);
    expect(sanitizeAbayasSearchQuery(oversized)).toHaveLength(
      ABAYAS_COUNTS.MAX_QUERY_LENGTH
    );
    expect(abayasSearchSchema.safeParse({ query: oversized }).success).toBe(
      false
    );
  });
});

describe("abayas catalog data integrity & filter utilities", () => {
  it("defines the exact 11 Figma filter dropdowns in visual order", () => {
    expect(ABAYAS_FILTER_DEFINITIONS).toHaveLength(ABAYAS_COUNTS.FILTER_GROUPS);
    expect(ABAYAS_FILTER_DEFINITIONS.map((group) => group.label)).toEqual([
      "Size",
      "Condition",
      "Price",
      "Sleeve Length",
      "Sheerness",
      "Length",
      "Fit",
      "Occasion",
      "Color",
      "Brand",
      "Fabric",
    ]);
  });

  it("returns filter attributes for a catalog product slug", () => {
    const attributes = getAbayaFilterAttributes("elegant-womens-dress");
    expect(attributes?.size).toBe("M");
    expect(attributes?.brands).toContain("Supreme");
    expect(attributes?.color).toBe("Brown");
    expect(attributes?.priceRange).toBe("$100 – $200");
    expect(getAbayaFilterAttributes("missing-slug")).toBeNull();
  });

  it("contains exactly 55 products matching the 11x5 Figma 81:7539 grid", () => {
    expect(ABAYAS_CATALOG_PRODUCTS).toHaveLength(ABAYAS_COUNTS.TOTAL_PRODUCTS);
    expect(
      new Set(ABAYAS_CATALOG_PRODUCTS.map((product) => product.id)).size
    ).toBe(ABAYAS_COUNTS.TOTAL_PRODUCTS);
  });

  it("formats prices and toggles wishlist IDs immutably", () => {
    expect(formatAbayaPrice(185)).toBe("$185");

    const empty = new Set<string>();
    const added = toggleAbayaIdInSet(empty, "abaya-1");
    expect(empty.size).toBe(0);
    expect(added.has("abaya-1")).toBe(true);

    const removed = toggleAbayaIdInSet(added, "abaya-1");
    expect(added.has("abaya-1")).toBe(true);
    expect(removed.has("abaya-1")).toBe(false);
  });

  it("filters products by brand, attributes, price range, and search query", () => {
    const withDefaultBrand = filterAbayasCatalog(ABAYAS_CATALOG_PRODUCTS, {
      query: "",
      selections: { brand: ["Supreme"] },
    });
    expect(withDefaultBrand).toHaveLength(ABAYAS_COUNTS.TOTAL_PRODUCTS);

    const byColor = filterAbayasCatalog(ABAYAS_CATALOG_PRODUCTS, {
      query: "",
      selections: { color: ["Brown"] },
    });
    expect(byColor.length).toBeGreaterThan(0);
    expect(byColor.every((item) => item.attributes.color === "Brown")).toBe(
      true
    );

    const byMinPrice = filterAbayasCatalog(ABAYAS_CATALOG_PRODUCTS, {
      query: "",
      selections: {},
      minPrice: 200,
    });
    expect(byMinPrice).toHaveLength(0);

    const byMaxPrice = filterAbayasCatalog(ABAYAS_CATALOG_PRODUCTS, {
      query: "",
      selections: {},
      maxPrice: 200,
    });
    expect(byMaxPrice).toHaveLength(ABAYAS_COUNTS.TOTAL_PRODUCTS);

    const byQuery = filterAbayasCatalog(ABAYAS_CATALOG_PRODUCTS, {
      query: "Handbag",
      selections: {},
    });
    expect(byQuery).toHaveLength(ABAYAS_COUNTS.ROWS);

    const none = filterAbayasCatalog(ABAYAS_CATALOG_PRODUCTS, {
      query: "nonexistent-abaya-xyz",
      selections: {},
    });
    expect(none).toHaveLength(0);
  });

  it("flattens active filter selections into ordered chips", () => {
    const chips = flattenActiveFilterChips({
      brand: ["Supreme"],
      size: ["M", "L"],
    });
    expect(chips).toEqual([
      { filterKey: "size", value: "M" },
      { filterKey: "size", value: "L" },
      { filterKey: "brand", value: "Supreme" },
    ]);
  });
});
