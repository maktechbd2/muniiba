"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { ABAYAS_COPY, ABAYAS_ROUTES } from "../constants";
import type { AbayaCatalogProduct } from "../types";
import { formatAbayaPrice } from "../utils";

export interface AbayasProductCardProps {
  readonly product: AbayaCatalogProduct;
  readonly isWishlisted: boolean;
  readonly onToggleWishlist: (productId: string) => void;
  readonly onAddToBag: (productId: string, title: string) => void;
}

function buildWishlistAriaLabel(title: string, isWishlisted: boolean): string {
  const action = isWishlisted
    ? ABAYAS_COPY.WISHLIST_REMOVE_PREFIX
    : ABAYAS_COPY.WISHLIST_ADD_PREFIX;
  return `${action} ${title} ${ABAYAS_COPY.WISHLIST_SUFFIX}`;
}

export function AbayasProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
}: AbayasProductCardProps) {
  const productHref = `${ABAYAS_ROUTES.PRODUCT_PREFIX}${product.slug}`;

  return (
    <article className="group flex min-w-0 flex-col gap-[10px]">
      <div className="relative aspect-[291/307] w-full overflow-hidden rounded-[8px] bg-[#f6f4ef]">
        <Link
          href={productHref}
          className="relative block h-full w-full cursor-pointer"
          aria-label={product.title}
        >
          <Image
            src={product.imageSrc}
            alt={product.imageAlt}
            fill
            unoptimized
            sizes="(max-width: 424px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, (max-width: 1279px) 25vw, 292px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        <span className="pointer-events-none absolute top-[12px] left-[12px] rounded-[4px] bg-[#fefdfc]/95 px-[10px] py-[5px] font-[family-name:var(--font-manrope)] text-[13px] font-medium leading-[1.4] text-[#1e2621] shadow-2xs backdrop-blur-[2px] sm:text-[14px]">
          {product.badge}
        </span>

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={buildWishlistAriaLabel(product.title, isWishlisted)}
          aria-pressed={isWishlisted}
          className="absolute top-[12px] right-[12px] flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-[#fefdfc]/95 shadow-xs transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]"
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

        <div className="pointer-events-none absolute inset-x-[12px] bottom-[12px] opacity-0 translate-y-2 transition-all duration-250 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => onAddToBag(product.id, product.title)}
            className="flex w-full cursor-pointer items-center justify-center gap-[8px] rounded-[4px] bg-[#fefdfc] px-[16px] py-[8px] font-[family-name:var(--font-manrope)] text-[14px] font-medium leading-[1.5] text-[#1e2621] shadow-sm transition-colors duration-200 hover:bg-[#5e7563] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:text-[16px]"
          >
            <ShoppingBag
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-[16px] shrink-0 sm:size-[18px] xl:size-[20px]"
            />
            <span>{ABAYAS_COPY.ADD_TO_BAG_CTA}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-[8px]">
        <div className="flex flex-col gap-[2px]">
          <p className="font-[family-name:var(--font-manrope)] text-[13px] font-normal leading-[1.4] text-[#6b6b6b] sm:text-[14px]">
            {ABAYAS_COPY.SIZE_PREFIX} {product.size} {ABAYAS_COPY.META_SEPARATOR}{" "}
            {product.seller}
          </p>
          <h2 className="truncate font-[family-name:var(--font-manrope)] text-[18px] font-medium leading-[1.4] text-[#1e2621] transition-colors group-hover:text-[#5e7563] sm:text-[20px] xl:text-[24px]">
            <Link href={productHref} className="cursor-pointer">
              {product.title}
            </Link>
          </h2>
        </div>

        <div className="flex items-center gap-[10px]">
          <span
            className="font-[family-name:var(--font-fraunces)] text-[20px] font-bold leading-[1.3] text-black sm:text-[22px] xl:text-[24px]"
            style={FRAUNCES_VARIATION_STYLE}
          >
            {formatAbayaPrice(product.price)}
          </span>
          {product.compareAtPrice !== undefined && (
            <span
              className="font-[family-name:var(--font-fraunces)] text-[15px] font-medium leading-[1.3] text-[#b5b5b5] line-through sm:text-[16px]"
              style={FRAUNCES_VARIATION_STYLE}
            >
              {formatAbayaPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
