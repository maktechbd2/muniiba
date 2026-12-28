"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { ABAYA_DETAILS_COPY } from "../constants";
import type { AbayaSellerProfile } from "../types";

export interface AbayaSellerCardProps {
  readonly seller: AbayaSellerProfile;
}

export function AbayaSellerCard({ seller }: AbayaSellerCardProps) {
  return (
    <div className="flex w-full flex-col justify-between gap-4 rounded-[16px] border border-[#eae7e7] bg-[#eff1ef] p-[16px] sm:flex-row sm:items-center sm:p-[17px]">
      <div className="flex min-w-0 items-center gap-[16px] sm:gap-[20px]">
        <div className="relative size-[64px] shrink-0 overflow-hidden rounded-[12px] border-2 border-[#7d563766] shadow-[0px_1px_2px_0px_#0000000d] sm:size-[80px]">
          <Image
            src={seller.avatarSrc}
            alt={seller.avatarAlt}
            fill
            unoptimized
            sizes="80px"
            className="object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-[4px]">
          <h2 className="truncate font-[family-name:var(--font-manrope)] text-[20px] font-medium leading-[1.3] text-[#0a1b13] sm:text-[24px]">
            {seller.name}
          </h2>
          <p className="font-[family-name:var(--font-manrope)] text-[12px] font-normal leading-[16px] text-[#434844]">
            {seller.itemsSoldLabel}
          </p>
          <div className="flex items-center gap-[4px] pt-[2px] font-[family-name:var(--font-manrope)] text-[12px] leading-[16px] text-[#1c1b1b]">
            <span className="inline-flex items-center gap-1 font-bold">
              <span>{seller.rating}</span>
              <Star
                aria-hidden="true"
                className="size-[11px] shrink-0 fill-[#1c1b1b] text-[#1c1b1b] sm:size-[12px]"
              />
            </span>
            <span>{seller.reviewsLabel}</span>
          </div>
        </div>
      </div>

      <Link
        href={seller.shopHref}
        className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-[8px] rounded-[4px] bg-[#0a1b13] px-[20px] py-[10px] font-[family-name:var(--font-manrope)] text-[12px] font-semibold leading-[16px] whitespace-nowrap text-white transition-colors duration-200 hover:bg-[#1e2621] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]"
      >
        <span>{ABAYA_DETAILS_COPY.VIEW_SHOP_CTA}</span>
        <ArrowRight
          aria-hidden="true"
          strokeWidth={2}
          className="size-[12px] shrink-0 sm:size-[14px]"
        />
      </Link>
    </div>
  );
}
