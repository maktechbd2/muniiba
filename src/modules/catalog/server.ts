import "server-only";

import { API_PATHS } from "@/core/http/paths";
import { serverFetch } from "@/core/http/server-fetch";
import { CATALOG_CACHE_TAGS } from "./cache-tags";
import { toCategory, toPaginatedProducts, toProduct } from "./converter";
import {
  categoryDtoSchema,
  categoryListDtoSchema,
  paginatedProductsDtoSchema,
  productDtoSchema,
} from "./dto";
import { toCatalogApiQuery } from "./filter";
import type { CatalogFilter, Category, PaginatedProducts, Product } from "./types";

const DEFAULT_REVALIDATE_SECONDS = 300; // 5 min ISR

export async function getCatalogProducts(
  filter: Partial<CatalogFilter> = {}
): Promise<PaginatedProducts> {
  const query = toCatalogApiQuery(filter).toString();
  const path = query ? `${API_PATHS.catalog.products}?${query}` : API_PATHS.catalog.products;

  const dto = await serverFetch(path, {
    tags: [CATALOG_CACHE_TAGS.products],
    revalidate: DEFAULT_REVALIDATE_SECONDS,
    schema: paginatedProductsDtoSchema,
  });

  return toPaginatedProducts(dto);
}

export async function getProductBySlug(slug: string): Promise<Product> {
  const dto = await serverFetch(API_PATHS.catalog.productBySlug(slug), {
    tags: [CATALOG_CACHE_TAGS.products, CATALOG_CACHE_TAGS.product(slug)],
    revalidate: DEFAULT_REVALIDATE_SECONDS,
    schema: productDtoSchema,
  });

  return toProduct(dto);
}

export async function getCategories(): Promise<Category[]> {
  const dto = await serverFetch(API_PATHS.catalog.categories, {
    tags: [CATALOG_CACHE_TAGS.categories],
    revalidate: DEFAULT_REVALIDATE_SECONDS * 2,
    schema: categoryListDtoSchema,
  });

  return dto.map(toCategory);
}

export async function getCategoryBySlug(slug: string): Promise<Category> {
  const dto = await serverFetch(API_PATHS.catalog.categoryBySlug(slug), {
    tags: [CATALOG_CACHE_TAGS.categories, CATALOG_CACHE_TAGS.category(slug)],
    revalidate: DEFAULT_REVALIDATE_SECONDS * 2,
    schema: categoryDtoSchema,
  });

  return toCategory(dto);
}
