import type {
  CategoryDto,
  CreateProductDto,
  PaginatedProductsDto,
  ProductDto,
  ProductReviewDto,
  ProductVariantDto,
} from "./dto";
import type {
  Category,
  PaginatedProducts,
  Product,
  ProductReview,
  ProductUpsertInput,
  ProductVariant,
} from "./types";

/**
 * Pure DTO <-> UI Domain Model converters.
 * Decouples all UI components from backend field naming and optionality quirks.
 */

export function toProductVariant(dto: ProductVariantDto): ProductVariant {
  return {
    id: dto.id,
    sku: dto.sku,
    title: dto.title,
    pricePaisa: dto.price_paisa,
    compareAtPricePaisa: dto.compare_at_price_paisa ?? null,
    stock: dto.stock,
    attributes: dto.attributes ?? {},
  };
}

export function toProduct(dto: ProductDto): Product {
  return {
    id: dto.id,
    slug: dto.slug,
    name: dto.name,
    shortDescription: dto.short_description ?? "",
    description: dto.description ?? "",
    categorySlug: dto.category_slug,
    categoryName: dto.category_name,
    pricePaisa: dto.price_paisa,
    compareAtPricePaisa: dto.compare_at_price_paisa ?? null,
    images: dto.images ?? [],
    ratingAverage: dto.rating_average ?? 0,
    reviewCount: dto.review_count ?? 0,
    variants: (dto.variants ?? []).map(toProductVariant),
    createdAt: dto.created_at ?? "",
  };
}

export function toPaginatedProducts(dto: PaginatedProductsDto): PaginatedProducts {
  const totalPages =
    dto.total_pages ?? Math.max(1, Math.ceil(dto.total / Math.max(1, dto.limit)));

  return {
    items: dto.items.map(toProduct),
    total: dto.total,
    page: dto.page,
    limit: dto.limit,
    totalPages,
  };
}

export function toCategory(dto: CategoryDto): Category {
  return {
    id: dto.id,
    slug: dto.slug,
    name: dto.name,
    description: dto.description ?? "",
    imageUrl: dto.image_url ?? null,
    parentId: dto.parent_id ?? null,
    productCount: dto.product_count ?? 0,
  };
}

export function toProductReview(dto: ProductReviewDto): ProductReview {
  return {
    id: dto.id,
    productId: dto.product_id,
    authorName: dto.author_name,
    rating: dto.rating,
    comment: dto.comment ?? "",
    verifiedPurchase: dto.verified_purchase ?? false,
    createdAt: dto.created_at,
  };
}

export function toCreateProductDto(input: ProductUpsertInput): CreateProductDto {
  return {
    name: input.name.trim(),
    slug: input.slug.trim(),
    category_slug: input.categorySlug.trim(),
    short_description: input.shortDescription.trim(),
    description: input.description.trim(),
    price_paisa: input.pricePaisa,
    compare_at_price_paisa: input.compareAtPricePaisa,
    sku: input.sku.trim(),
    stock: input.stock,
    images: input.images,
  };
}
