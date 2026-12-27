import type { Paisa } from "@/shared/utils/money";

export type CatalogSortOption =
  | "featured"
  | "newest"
  | "price_asc"
  | "price_desc"
  | "rating";

export interface ProductVariant {
  id: string;
  sku: string;
  title: string;
  pricePaisa: Paisa;
  compareAtPricePaisa: Paisa | null;
  stock: number;
  attributes: Record<string, string>;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  categorySlug: string;
  categoryName?: string;
  pricePaisa: Paisa;
  compareAtPricePaisa: Paisa | null;
  images: string[];
  ratingAverage: number;
  reviewCount: number;
  variants: ProductVariant[];
  createdAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  imageUrl: string | null;
  parentId: string | null;
  productCount: number;
}

export interface ProductReview {
  id: string;
  productId: string;
  authorName: string;
  rating: number;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface CatalogFilter {
  q?: string;
  category?: string;
  minPricePaisa?: Paisa;
  maxPricePaisa?: Paisa;
  inStockOnly?: boolean;
  sort: CatalogSortOption;
  page: number;
  limit: number;
}

export interface PaginatedProducts {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductUpsertInput {
  name: string;
  slug: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  pricePaisa: Paisa;
  compareAtPricePaisa: Paisa | null;
  sku: string;
  stock: number;
  images: string[];
}
