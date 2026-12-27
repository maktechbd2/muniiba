import { describe, expect, it } from "vitest";
import {
  toCategory,
  toCreateProductDto,
  toPaginatedProducts,
  toProduct,
} from "../converter";
import {
  categoryDtoSchema,
  paginatedProductsDtoSchema,
  productDtoSchema,
} from "../dto";

describe("catalog DTO <-> UI converter", () => {
  it("parses raw snake_case ProductDto and converts cleanly to UI Product", () => {
    const raw = productDtoSchema.parse({
      id: "prod_1",
      slug: "jamdani-saree",
      name: "Dhakai Jamdani Saree",
      category_slug: "sarees",
      price_paisa: 850000,
      compare_at_price_paisa: 950000,
      rating_average: 4.9,
      review_count: 34,
      variants: [
        {
          id: "var_1",
          sku: "JMD-RED",
          title: "Crimson Red",
          price_paisa: 850000,
          stock: 3,
        },
      ],
    });

    const product = toProduct(raw);
    expect(product).toMatchObject({
      id: "prod_1",
      slug: "jamdani-saree",
      categorySlug: "sarees",
      pricePaisa: 850000,
      compareAtPricePaisa: 950000,
      shortDescription: "",
      images: [],
      ratingAverage: 4.9,
      reviewCount: 34,
    });
    expect(product.variants[0]).toMatchObject({
      id: "var_1",
      sku: "JMD-RED",
      pricePaisa: 850000,
      compareAtPricePaisa: null,
      stock: 3,
      attributes: {},
    });
  });

  it("calculates totalPages fallback when backend omits total_pages", () => {
    const dto = paginatedProductsDtoSchema.parse({
      items: [],
      total: 53,
      page: 2,
      limit: 24,
    });

    const paginated = toPaginatedProducts(dto);
    expect(paginated.totalPages).toBe(3);
  });

  it("maps CategoryDto defaults and ProductUpsertInput to CreateProductDto", () => {
    const category = toCategory(
      categoryDtoSchema.parse({ id: "c1", slug: "mens", name: "Mens" })
    );
    expect(category.imageUrl).toBeNull();
    expect(category.productCount).toBe(0);

    const payload = toCreateProductDto({
      name: "  Silk Panjabi  ",
      slug: "silk-panjabi",
      categorySlug: "mens",
      shortDescription: "Soft silk",
      description: "Full desc",
      pricePaisa: 320000,
      compareAtPricePaisa: null,
      sku: "SLK-01",
      stock: 15,
      images: [],
    });
    expect(payload.name).toBe("Silk Panjabi");
    expect(payload.price_paisa).toBe(320000);
    expect(payload.category_slug).toBe("mens");
  });
});
