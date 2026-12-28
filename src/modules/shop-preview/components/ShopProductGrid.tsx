"use client";

import { AbayasProductCard } from "@/modules/abayas/components/AbayasProductCard";
import { SHOP_PREVIEW_COPY, SHOP_PREVIEW_COUNTS } from "../constants";
import type { ShopPreviewProduct } from "../types";

export interface ShopProductGridProps {
  readonly gridId: string;
  readonly products: readonly ShopPreviewProduct[];
  readonly isWishlisted: (productId: string) => boolean;
  readonly onToggleWishlist: (productId: string) => void;
  readonly onAddToBag: (productId: string, title: string) => void;
  readonly onResetFilters?: () => void;
}

export function ShopProductGrid({
  gridId,
  products,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onResetFilters,
}: ShopProductGridProps) {
  if (products.length === SHOP_PREVIEW_COUNTS.EMPTY_COUNT && onResetFilters) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-[8px] border border-[#e4e7e9] bg-[#fefdfc] px-6 py-16 text-center">
        <p className="font-[family-name:var(--font-fraunces)] text-[22px] font-semibold text-[#1e2621]">
          {SHOP_PREVIEW_COPY.EMPTY_STATE_TITLE}
        </p>
        <p className="max-w-[420px] font-[family-name:var(--font-manrope)] text-[15px] text-[#4c4d4a]">
          {SHOP_PREVIEW_COPY.EMPTY_STATE_DESCRIPTION}
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="cursor-pointer rounded-[4px] bg-[#2f3d33] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white transition-colors hover:bg-[#1e2621]"
        >
          {SHOP_PREVIEW_COPY.EMPTY_STATE_RESET_CTA}
        </button>
      </div>
    );
  }

  return (
    <div
      id={gridId}
      className="grid grid-cols-1 gap-x-[20px] gap-y-[36px] min-[425px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-y-[46px]"
    >
      {products.map((product) => (
        <AbayasProductCard
          key={product.id}
          product={product}
          isWishlisted={isWishlisted(product.id)}
          onToggleWishlist={onToggleWishlist}
          onAddToBag={onAddToBag}
        />
      ))}
    </div>
  );
}
