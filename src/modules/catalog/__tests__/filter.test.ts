import { describe, expect, it } from "vitest";
import {
  DEFAULT_CATALOG_FILTER,
  parseCatalogFilter,
  serializeCatalogFilter,
  toCatalogApiQuery,
} from "../filter";

describe("catalog URL filter converter", () => {
  it("parses valid URLSearchParams into integer-paisa CatalogFilter", () => {
    const params = new URLSearchParams(
      "q=panjabi&category=mens&minPrice=500&maxPrice=2500&inStock=1&sort=price_asc&page=2&limit=12"
    );

    expect(parseCatalogFilter(params)).toEqual({
      q: "panjabi",
      category: "mens",
      minPricePaisa: 50000,
      maxPricePaisa: 250000,
      inStockOnly: true,
      sort: "price_asc",
      page: 2,
      limit: 12,
    });
  });

  it("handles invalid params safely and swaps inverted min/max prices", () => {
    const filter = parseCatalogFilter({
      minPrice: "3000",
      maxPrice: "1000",
      sort: "invalid_sort",
      page: "-5",
      limit: "999",
    });

    expect(filter.minPricePaisa).toBe(100000);
    expect(filter.maxPricePaisa).toBe(300000);
    expect(filter.sort).toBe(DEFAULT_CATALOG_FILTER.sort);
    expect(filter.page).toBe(1);
    expect(filter.limit).toBe(60); // capped at max 60
  });

  it("serializes filters back to clean URL params omitting defaults", () => {
    const params = serializeCatalogFilter({
      q: "saree",
      minPricePaisa: 120000,
      sort: "featured", // default -> omitted
      page: 1, // default -> omitted
      limit: 24, // default -> omitted
    });

    expect(params.toString()).toBe("q=saree&minPrice=1200");
  });

  it("converts filter to backend snake_case API query params in paisa", () => {
    const query = toCatalogApiQuery({
      category: "sarees",
      minPricePaisa: 150000,
      inStockOnly: true,
      sort: "newest",
      page: 3,
      limit: 20,
    });

    expect(query.get("category")).toBe("sarees");
    expect(query.get("min_price_paisa")).toBe("150000");
    expect(query.get("in_stock")).toBe("true");
    expect(query.get("sort")).toBe("newest");
    expect(query.get("page")).toBe("3");
    expect(query.get("limit")).toBe("20");
  });
});
