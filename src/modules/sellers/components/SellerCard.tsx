"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { SELLERS_PAGE_COPY } from "../constants";
import type { SellerDirectoryEntry } from "../types";
import { formatSellerPiecesMeta } from "../utils";

export interface SellerCardProps {
  readonly seller: SellerDirectoryEntry;
  readonly isFollowing: boolean;
  readonly onToggleFollow: (seller: SellerDirectoryEntry) => void;
}

function buildFollowAriaLabel(sellerName: string, isFollowing: boolean): string {
  const prefix = isFollowing
    ? SELLERS_PAGE_COPY.UNFOLLOW_ARIA_PREFIX
    : SELLERS_PAGE_COPY.FOLLOW_ARIA_PREFIX;
  return `${prefix} ${sellerName}`;
}

function SellerCardFollowIcon({ isFollowing }: { readonly isFollowing: boolean }) {
  if (isFollowing) {
    return (
      <Check
        aria-hidden="true"
        strokeWidth={2}
        className="size-[16px] shrink-0 sm:size-[18px]"
      />
    );
  }

  return (
    <Plus
      aria-hidden="true"
      strokeWidth={2}
      className="size-[18px] shrink-0 sm:size-[20px]"
    />
  );
}

export function SellerCard({
  seller,
  isFollowing,
  onToggleFollow,
}: SellerCardProps) {
  return (
    <article className="group flex flex-col justify-between gap-[16px] overflow-hidden rounded-[8px] bg-[#f7f4ed] p-[12px] transition-shadow duration-300 hover:shadow-md">
      <div className="flex flex-col gap-[10px]">
        <Link
          href={seller.href}
          className="relative block aspect-[345/207] w-full cursor-pointer overflow-hidden rounded-t-[4px] bg-[#d9d9d9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563] focus-visible:ring-offset-2"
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
            className="w-fit cursor-pointer rounded-xs font-[family-name:var(--font-manrope)] text-[20px] font-medium leading-normal text-[#171717] transition-colors hover:text-[#5e7563] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563] focus-visible:ring-offset-2 xl:text-[24px]"
          >
            {seller.name}
          </Link>
          <p className="font-[family-name:var(--font-manrope)] text-[15px] font-normal leading-normal text-[#6b6b6b] xl:text-[16px]">
            {seller.specialty}
          </p>
          <p className="font-[family-name:var(--font-manrope)] text-[14px] font-normal leading-normal text-[#86837d]">
            {formatSellerPiecesMeta(seller.pieceCount, seller.city)}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onToggleFollow(seller)}
        aria-pressed={isFollowing}
        aria-label={buildFollowAriaLabel(seller.name, isFollowing)}
        className={`flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-[4px] border px-4 py-[8px] font-[family-name:var(--font-manrope)] text-[16px] font-medium leading-[1.5] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563] focus-visible:ring-offset-2 ${
          isFollowing
            ? "border-[#5e7563] bg-[#eff1ef] text-[#27312a] hover:bg-[#e1e7e2]"
            : "border-[#5e7563] bg-[#5e7563] text-white hover:bg-[#4e6353]"
        }`}
      >
        <SellerCardFollowIcon isFollowing={isFollowing} />
        <span>
          {isFollowing
            ? SELLERS_PAGE_COPY.FOLLOWING_CTA
            : SELLERS_PAGE_COPY.FOLLOW_CTA}
        </span>
      </button>
    </article>
  );
}
