"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import {
  FRAUNCES_VARIATION_STYLE,
  PRODUCT_SECTION_COPY,
} from "../constants";
import type { LandingProductCard } from "../types";
import { formatLandingPrice } from "../utils";

export interface ProductCardProps {
  readonly product: LandingProductCard;
  readonly isWishlisted: boolean;
  readonly onToggleWishlist: (productId: string) => void;
  readonly onAddToBag: (productId: string, productTitle: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
}: ProductCardProps) {
  const wishlistAriaLabel = isWishlisted
    ? `${PRODUCT_SECTION_COPY.WISHLIST_REMOVE_PREFIX} ${product.title} ${PRODUCT_SECTION_COPY.WISHLIST_SUFFIX}`
    : `${PRODUCT_SECTION_COPY.WISHLIST_ADD_PREFIX} ${product.title} ${PRODUCT_SECTION_COPY.WISHLIST_SUFFIX}`;

  return (
    <article className="group flex flex-col gap-[10px]">
      <div className="relative aspect-[291/307] w-full overflow-hidden rounded-[8px] bg-[#f3efe4]">
        <Link href={product.href} className="block size-full">
          <Image
            src={product.imageSrc}
            alt={product.title}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 33vw, 20vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        <span className="pointer-events-none absolute left-[16px] top-[16px] rounded-[4px] bg-[#fefdfc] px-[10px] py-[5px] font-[family-name:var(--font-manrope)] text-[14px] font-medium leading-[1.5] text-[#1e2621] shadow-xs">
          {product.badge}
        </span>

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-pressed={isWishlisted}
          aria-label={wishlistAriaLabel}
          className="absolute right-[16px] top-[16px] flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-white/95 p-[6px] shadow-xs backdrop-blur-[2.25px] transition-transform duration-200 hover:scale-110 active:scale-90"
        >
          <Heart
            aria-hidden="true"
            strokeWidth={1.75}
            className={`size-[16px] shrink-0 transition-colors sm:size-[18px] ${
              isWishlisted
                ? "fill-[#5e7563] text-[#5e7563]"
                : "text-[#1e2621]"
            }`}
          />
        </button>

        <div className="absolute inset-x-[12px] bottom-[12px] translate-y-3 opacity-0 transition-all duration-300 ease-out group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onAddToBag(product.id, product.title)}
            className="group/bag flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-[4px] border border-transparent bg-[#fefdfc] px-[16px] py-[8px] font-[family-name:var(--font-manrope)] text-[15px] font-medium leading-[1.5] text-[#1e2621] shadow-md transition-colors duration-200 hover:border-[#fefdfc] hover:bg-[#5e7563] hover:text-white xl:text-[16px]"
          >
            <ShoppingBag
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-[18px] shrink-0 sm:size-[20px]"
            />
            <span>{PRODUCT_SECTION_COPY.ADD_TO_BAG_CTA}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-[8px]">
        <div className="flex flex-col gap-[4px] font-[family-name:var(--font-manrope)] font-medium">
          <p className="text-[13px] leading-[1.5] text-[#6b6b6b] sm:text-[14px]">
            {product.meta}
          </p>
          <Link
            href={product.href}
            className="line-clamp-1 text-[18px] leading-[1.3] text-[#1e2621] transition-colors duration-200 hover:text-[#5e7563] sm:text-[20px] xl:text-[24px] xl:leading-normal"
          >
            {product.title}
          </Link>
        </div>

        <div className="flex items-baseline gap-[10px]">
          <span
            className="font-[family-name:var(--font-fraunces)] text-[20px] font-bold leading-normal text-black xl:text-[24px]"
            style={FRAUNCES_VARIATION_STYLE}
          >
            {formatLandingPrice(product.priceDollars)}
          </span>
          {product.compareAtDollars !== undefined && (
            <span className="font-[family-name:var(--font-manrope)] text-[20px] font-bold leading-normal text-[#b5b5b5] line-through xl:text-[24px]">
              {formatLandingPrice(product.compareAtDollars)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
