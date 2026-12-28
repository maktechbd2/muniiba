"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import {
  FRAUNCES_VARIATION_STYLE,
  LANDING_ROUTES,
  SELLERS_SECTION_COPY,
} from "../constants";
import type { LandingSellerCard } from "../types";
import { formatSellerMeta } from "../utils";

export interface DiscoverSellersSectionProps {
  readonly sellers: readonly LandingSellerCard[];
  readonly isFollowing: (sellerId: string) => boolean;
  readonly onToggleFollow: (sellerId: string) => void;
}

interface SellerCardItemProps {
  readonly seller: LandingSellerCard;
  readonly following: boolean;
  readonly onToggleFollow: (sellerId: string) => void;
}

function SellerCardItem({
  seller,
  following,
  onToggleFollow,
}: SellerCardItemProps) {
  return (
    <article className="group flex flex-col justify-between gap-[16px] overflow-hidden rounded-[8px] bg-[#f7f4ed] p-[12px] transition-shadow duration-300 hover:shadow-md">
      <div className="flex flex-col gap-[12px]">
        <Link
          href={seller.href}
          className="relative block aspect-[345/207] w-full overflow-hidden rounded-t-[4px] bg-[#d9d9d9]"
        >
          <Image
            src={seller.imageSrc}
            alt={seller.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        <div className="flex flex-col gap-[6px]">
          <Link
            href={seller.href}
            className="font-[family-name:var(--font-manrope)] text-[20px] font-medium leading-normal text-[#171717] transition-colors hover:text-[#5e7563] xl:text-[24px]"
          >
            {seller.name}
          </Link>
          <p className="font-[family-name:var(--font-manrope)] text-[15px] font-normal leading-normal text-[#6b6b6b] xl:text-[16px]">
            {seller.specialty}
          </p>
          <p className="font-[family-name:var(--font-manrope)] text-[14px] font-normal leading-normal text-[#86837d]">
            {formatSellerMeta(seller.pieceCount, seller.city)}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onToggleFollow(seller.id)}
        aria-pressed={following}
        className={`flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-[4px] border px-4 py-[8px] font-[family-name:var(--font-manrope)] text-[16px] font-medium leading-[1.5] transition-all duration-200 ${
          following
            ? "border-[#5e7563] bg-[#eff1ef] text-[#27312a] hover:bg-[#e1e7e2]"
            : "border-[#5e7563] bg-[#5e7563] text-white hover:bg-[#4e6353]"
        }`}
      >
        {following ? (
          <Check
            aria-hidden="true"
            strokeWidth={2}
            className="size-[16px] shrink-0 sm:size-[18px]"
          />
        ) : (
          <Plus
            aria-hidden="true"
            strokeWidth={2}
            className="size-[18px] shrink-0 sm:size-[20px]"
          />
        )}
        <span>
          {following
            ? SELLERS_SECTION_COPY.FOLLOWING_CTA
            : SELLERS_SECTION_COPY.FOLLOW_CTA}
        </span>
      </button>
    </article>
  );
}

export function DiscoverSellersSection({
  sellers,
  isFollowing,
  onToggleFollow,
}: DiscoverSellersSectionProps) {
  return (
    <section
      className="mx-auto flex w-full max-w-[1536px] flex-col gap-[32px] px-4 py-[56px] sm:px-6 md:py-[72px] xl:gap-[40px] xl:px-10 xl:py-[96px] 2xl:px-0"
      data-node-id="40:1302"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-[12px] sm:gap-[16px]">
          <h2
            className="font-[family-name:var(--font-fraunces)] text-[30px] font-semibold leading-tight text-[#1e2621] sm:text-[38px] xl:text-[48px] xl:leading-normal"
            style={FRAUNCES_VARIATION_STYLE}
          >
            {SELLERS_SECTION_COPY.TITLE}
          </h2>
          <p className="font-[family-name:var(--font-manrope)] text-[16px] font-normal leading-[1.6] text-[#4b514d] sm:text-[18px] xl:text-[20px] xl:leading-[32px]">
            {SELLERS_SECTION_COPY.SUBTITLE}
          </p>
        </div>

        <Link
          href={LANDING_ROUTES.SELLERS}
          className="font-[family-name:var(--font-manrope)] text-[18px] font-bold leading-[1.5] text-[#5e7563] underline decoration-solid underline-offset-4 transition-colors duration-200 hover:text-[#2f3d33] xl:text-[24px] xl:leading-[36px]"
        >
          {SELLERS_SECTION_COPY.VIEW_ALL}
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
        {sellers.map((seller) => (
          <SellerCardItem
            key={seller.id}
            seller={seller}
            following={isFollowing(seller.id)}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </div>
    </section>
  );
}
