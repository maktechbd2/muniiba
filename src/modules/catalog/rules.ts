import type { Paisa } from "@/shared/utils/money";
import type { Product, ProductVariant } from "./types";

/**
 * Pure business rules for the Catalog domain.
 * Zero React, Next.js, or HTTP imports — 100% unit-testable in isolation.
 */

export function isVariantInStock(variant: Pick<ProductVariant, "stock">): boolean {
  return variant.stock > 0;
}

export function getTotalStock(product: Pick<Product, "variants">): number {
  return product.variants.reduce((sum, v) => sum + Math.max(0, v.stock), 0);
}

export function isInStock(
  product: Pick<Product, "variants">,
  selectedVariant?: Pick<ProductVariant, "stock"> | null
): boolean {
  if (selectedVariant) {
    return isVariantInStock(selectedVariant);
  }
  if (product.variants.length === 0) {
    return false;
  }
  return product.variants.some(isVariantInStock);
}

export function getEffectivePricePaisa(
  product: Pick<Product, "pricePaisa" | "variants">,
  selectedVariant?: Pick<ProductVariant, "pricePaisa"> | null
): Paisa {
  if (selectedVariant) {
    return selectedVariant.pricePaisa;
  }

  if (product.variants.length === 0) {
    return product.pricePaisa;
  }

  const inStockVariants = product.variants.filter(isVariantInStock);
  const pool = inStockVariants.length > 0 ? inStockVariants : product.variants;

  return pool.reduce(
    (min, variant) => (variant.pricePaisa < min ? variant.pricePaisa : min),
    pool[0]?.pricePaisa ?? product.pricePaisa
  );
}

export function getCompareAtPricePaisa(
  product: Pick<Product, "compareAtPricePaisa">,
  selectedVariant?: Pick<ProductVariant, "compareAtPricePaisa"> | null
): Paisa | null {
  const compareAt = selectedVariant
    ? selectedVariant.compareAtPricePaisa
    : product.compareAtPricePaisa;

  return compareAt && compareAt > 0 ? compareAt : null;
}

export function getDiscountPercentage(
  effectivePricePaisa: Paisa,
  compareAtPricePaisa: Paisa | null | undefined
): number {
  if (
    !compareAtPricePaisa ||
    compareAtPricePaisa <= 0 ||
    effectivePricePaisa >= compareAtPricePaisa
  ) {
    return 0;
  }

  const savings = compareAtPricePaisa - effectivePricePaisa;
  return Math.round((savings / compareAtPricePaisa) * 100);
}

export function slugify(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s_-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
