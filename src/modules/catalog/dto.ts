import { z } from "zod";

/**
 * Raw Backend API DTO schemas (snake_case contract).
 * Never bind UI components directly to these DTOs — always map via converter.ts.
 */

export const productVariantDtoSchema = z.object({
  id: z.string().min(1),
  sku: z.string().min(1),
  title: z.string().min(1),
  price_paisa: z.number().int().nonnegative(),
  compare_at_price_paisa: z.number().int().nonnegative().nullable().optional(),
  stock: z.number().int().nonnegative(),
  attributes: z.record(z.string(), z.string()).optional(),
});

export const productDtoSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  short_description: z.string().optional(),
  description: z.string().optional(),
  category_slug: z.string().min(1),
  category_name: z.string().optional(),
  price_paisa: z.number().int().nonnegative(),
  compare_at_price_paisa: z.number().int().nonnegative().nullable().optional(),
  images: z.array(z.string()).optional(),
  rating_average: z.number().min(0).max(5).optional(),
  review_count: z.number().int().nonnegative().optional(),
  variants: z.array(productVariantDtoSchema).optional(),
  created_at: z.string().optional(),
});

export const paginatedProductsDtoSchema = z.object({
  items: z.array(productDtoSchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().min(1),
  limit: z.number().int().min(1),
  total_pages: z.number().int().nonnegative().optional(),
});

export const categoryDtoSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  image_url: z.string().nullable().optional(),
  parent_id: z.string().nullable().optional(),
  product_count: z.number().int().nonnegative().optional(),
});

export const categoryListDtoSchema = z.array(categoryDtoSchema);

export const productReviewDtoSchema = z.object({
  id: z.string().min(1),
  product_id: z.string().min(1),
  author_name: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  comment: z.string().optional(),
  verified_purchase: z.boolean().optional(),
  created_at: z.string(),
});

export const createProductDtoSchema = z.object({
  name: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  category_slug: z.string().trim().min(1),
  short_description: z.string().trim().max(300).default(""),
  description: z.string().trim().default(""),
  price_paisa: z.number().int().nonnegative(),
  compare_at_price_paisa: z.number().int().nonnegative().nullable(),
  sku: z.string().trim().min(2),
  stock: z.number().int().nonnegative(),
  images: z.array(z.string()).default([]),
});

export type ProductVariantDto = z.infer<typeof productVariantDtoSchema>;
export type ProductDto = z.infer<typeof productDtoSchema>;
export type PaginatedProductsDto = z.infer<typeof paginatedProductsDtoSchema>;
export type CategoryDto = z.infer<typeof categoryDtoSchema>;
export type ProductReviewDto = z.infer<typeof productReviewDtoSchema>;
export type CreateProductDto = z.infer<typeof createProductDtoSchema>;
