"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { clientHttp, requestWithSchema } from "@/core/http/client-http";
import { API_PATHS } from "@/core/http/paths";
import { queryKeys } from "@/core/http/query-keys";
import {
  toCategory,
  toCreateProductDto,
  toPaginatedProducts,
  toProduct,
} from "./converter";
import {
  categoryListDtoSchema,
  paginatedProductsDtoSchema,
  productDtoSchema,
} from "./dto";
import { toCatalogApiQuery } from "./filter";
import type {
  CatalogFilter,
  Category,
  PaginatedProducts,
  Product,
  ProductUpsertInput,
} from "./types";

export async function fetchProductsClient(
  filter: Partial<CatalogFilter> = {}
): Promise<PaginatedProducts> {
  const query = toCatalogApiQuery(filter).toString();
  const url = query
    ? `${API_PATHS.catalog.products}?${query}`
    : API_PATHS.catalog.products;

  const dto = await requestWithSchema({ method: "GET", url }, paginatedProductsDtoSchema);
  return toPaginatedProducts(dto);
}

export async function fetchProductBySlugClient(slug: string): Promise<Product> {
  const dto = await requestWithSchema(
    { method: "GET", url: API_PATHS.catalog.productBySlug(slug) },
    productDtoSchema
  );
  return toProduct(dto);
}

export async function fetchCategoriesClient(): Promise<Category[]> {
  const dto = await requestWithSchema(
    { method: "GET", url: API_PATHS.catalog.categories },
    categoryListDtoSchema
  );
  return dto.map(toCategory);
}

export async function createProductClient(
  input: ProductUpsertInput
): Promise<Product> {
  const dto = await requestWithSchema(
    {
      method: "POST",
      url: API_PATHS.admin.products,
      data: toCreateProductDto(input),
    },
    productDtoSchema
  );
  return toProduct(dto);
}

export async function updateProductClient(
  productId: string,
  input: ProductUpsertInput
): Promise<Product> {
  const dto = await requestWithSchema(
    {
      method: "PATCH",
      url: `${API_PATHS.admin.products}/${encodeURIComponent(productId)}`,
      data: toCreateProductDto(input),
    },
    productDtoSchema
  );
  return toProduct(dto);
}

export async function deleteProductClient(productId: string): Promise<void> {
  await clientHttp.delete(
    `${API_PATHS.admin.products}/${encodeURIComponent(productId)}`
  );
}

export function useProducts(
  filter: Partial<CatalogFilter> = {},
  options?: Omit<UseQueryOptions<PaginatedProducts>, "queryKey" | "queryFn">
) {
  return useQuery({
    queryKey: queryKeys.catalog.products(filter as Record<string, unknown>),
    queryFn: () => fetchProductsClient(filter),
    ...options,
  });
}

export function useProduct(
  slug: string,
  options?: Omit<UseQueryOptions<Product>, "queryKey" | "queryFn">
) {
  return useQuery({
    queryKey: queryKeys.catalog.product(slug),
    queryFn: () => fetchProductBySlugClient(slug),
    enabled: Boolean(slug),
    ...options,
  });
}

export function useCategories(
  options?: Omit<UseQueryOptions<Category[]>, "queryKey" | "queryFn">
) {
  return useQuery({
    queryKey: queryKeys.catalog.categories(),
    queryFn: fetchCategoriesClient,
    ...options,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createProductClient,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.catalog.all });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      productId,
      input,
    }: {
      productId: string;
      input: ProductUpsertInput;
    }) => updateProductClient(productId, input),
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.catalog.all });
      queryClient.setQueryData(queryKeys.catalog.product(updated.slug), updated);
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteProductClient,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.catalog.all });
    },
  });
}
