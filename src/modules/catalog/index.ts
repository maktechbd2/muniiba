/**
 * Public API (Barrel) for the Catalog module.
 * Other modules should ONLY import from `@/modules/catalog` (or `@/modules/catalog/server`
 * inside Server Components for `'server-only'` SSR/ISR fetchers).
 */

export * from "./types";
export * from "./dto";
export * from "./converter";
export * from "./rules";
export * from "./filter";
export * from "./cache-tags";
export * from "./api";

export { ProductCard, type ProductCardProps } from "./components/ProductCard";
export {
  VariantSelector,
  type VariantSelectorProps,
} from "./components/VariantSelector";
export {
  CatalogFilters,
  type CatalogFiltersProps,
} from "./components/CatalogFilters";
export { ProductForm, type ProductFormProps } from "./components/ProductForm";
