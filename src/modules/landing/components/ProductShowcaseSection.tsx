"use client";

import {
  FRAUNCES_VARIATION_STYLE,
  LANDING_COUNTS,
  PRODUCT_SECTION_COPY,
} from "../constants";
import type { LandingProductCard } from "../types";
import { ProductCard } from "./ProductCard";

export interface ProductShowcaseSectionProps {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly products: readonly LandingProductCard[];
  readonly isWishlisted: (productId: string) => boolean;
  readonly onToggleWishlist: (productId: string) => void;
  readonly onAddToBag: (productId: string, productTitle: string) => void;
  readonly onClearFilters?: () => void;
}

export function ProductShowcaseSection({
  id,
  title,
  subtitle,
  products,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onClearFilters,
}: ProductShowcaseSectionProps) {
  return (
    <section
      id={id}
      className="mx-auto flex w-full max-w-[1536px] flex-col gap-[24px] px-4 py-[48px] sm:gap-[32px] sm:px-6 md:py-[60px] xl:gap-[36px] xl:px-10 2xl:px-0"
    >
      <div className="flex flex-col items-start gap-[12px] sm:gap-[16px]">
        <h2
          className="font-[family-name:var(--font-fraunces)] text-[30px] font-semibold leading-tight text-[#1e2621] sm:text-[38px] xl:text-[48px] xl:leading-normal"
          style={FRAUNCES_VARIATION_STYLE}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="font-[family-name:var(--font-manrope)] text-[16px] font-normal leading-[1.6] text-[#4b514d] sm:text-[18px] xl:text-[20px] xl:leading-[32px]">
            {subtitle}
          </p>
        )}
      </div>

      {products.length === LANDING_COUNTS.EMPTY_COUNT ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-[8px] border border-[#eff1ef] bg-[#fbfaf7] px-6 py-12 text-center">
          <p className="font-[family-name:var(--font-manrope)] text-[16px] text-[#4b514d]">
            {PRODUCT_SECTION_COPY.EMPTY_FILTER_MESSAGE}
          </p>
          {onClearFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="cursor-pointer rounded-[8px] border border-[#5e7563] bg-[#5e7563] px-5 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white transition-colors hover:bg-[#4e6353]"
            >
              {PRODUCT_SECTION_COPY.CLEAR_FILTERS_CTA}
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-[20px] gap-y-[28px] min-[425px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-y-[30px]">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={isWishlisted(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      )}
    </section>
  );
}
