export const CATALOG_CACHE_TAGS = {
  products: "catalog:products",
  product: (slug: string) => `catalog:product:${slug}`,
  categories: "catalog:categories",
  category: (slug: string) => `catalog:category:${slug}`,
} as const;
