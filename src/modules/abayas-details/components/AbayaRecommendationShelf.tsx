"use client";

import { AbayasProductCard } from "@/modules/abayas/components/AbayasProductCard";
import type { AbayaCatalogProduct } from "@/modules/abayas/types";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";

export interface AbayaRecommendationShelfProps {
  readonly id: string;
  readonly headingId: string;
  readonly title: string;
  readonly products: readonly AbayaCatalogProduct[];
  readonly isWishlisted: (productId: string) => boolean;
  readonly onToggleWishlist: (productId: string) => void;
  readonly onAddToBag: (productId: string, title: string) => void;
}

export function AbayaRecommendationShelf({
  id,
  headingId,
  title,
  products,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
}: AbayaRecommendationShelfProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="mx-auto w-full max-w-[1536px] px-4 pt-[48px] sm:px-6 sm:pt-[64px] xl:px-10 xl:pt-[70px] 2xl:px-0"
    >
      <h2
        id={headingId}
        className="font-[family-name:var(--font-fraunces)] text-[24px] font-semibold leading-[1.2] text-[#1e2621] sm:text-[28px] xl:text-[32px]"
        style={FRAUNCES_VARIATION_STYLE}
      >
        {title}
      </h2>

      <div className="mt-[24px] grid grid-cols-1 gap-x-[20px] gap-y-[30px] min-[425px]:grid-cols-2 sm:mt-[32px] md:grid-cols-3 lg:grid-cols-4 xl:mt-[40px] xl:grid-cols-5">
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
    </section>
  );
}
