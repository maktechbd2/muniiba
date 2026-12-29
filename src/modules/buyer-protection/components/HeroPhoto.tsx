import Image from "next/image";
import { Heart, Shield } from "lucide-react";
import {
  BUYER_PROTECTION_ASSETS,
  BUYER_PROTECTION_COPY,
  BUYER_PROTECTION_IMAGE_SIZES,
} from "../constants";

/** Lucide has no shield-with-heart icon, so the two shapes are layered. */
function ShieldHeartIcon() {
  return (
    <span className="relative flex size-[36px] shrink-0 items-center justify-center rounded-[12px] bg-[#ffdcc580] text-[#7d5637] sm:size-[40px]">
      <Shield aria-hidden="true" className="size-[18px] sm:size-[20px]" />
      <Heart
        aria-hidden="true"
        fill="currentColor"
        className="absolute size-[7px] sm:size-[8px]"
      />
    </span>
  );
}

function AssuranceBadge() {
  return (
    <figcaption className="absolute inset-x-[12px] bottom-[12px] flex flex-wrap items-center justify-between gap-[12px] rounded-[4px] bg-white/90 p-[14px] backdrop-blur-[12px] sm:inset-x-[24px] sm:bottom-[24px] sm:p-[20px] lg:max-xl:inset-x-[16px] lg:max-xl:bottom-[16px] lg:max-xl:p-[14px]">
      <span className="flex items-center gap-[12px]">
        <ShieldHeartIcon />
        <span className="flex flex-col gap-[4px]">
          <span className="text-[15px] font-semibold leading-[20px] text-[#1c1b1b] sm:text-[16px]">
            {BUYER_PROTECTION_COPY.ASSURANCE_TITLE}
          </span>
          <span className="text-[13px] leading-[20px] text-[#434844]">
            {BUYER_PROTECTION_COPY.ASSURANCE_BODY}
          </span>
        </span>
      </span>
      <span className="rounded-[2px] bg-[#d3e7da] px-[10px] py-[2px] text-[13px] leading-[24px] tracking-[0.05em] text-[#0e1f17] uppercase sm:py-[4px] sm:text-[16px] lg:max-xl:text-[14px]">
        {BUYER_PROTECTION_COPY.ASSURANCE_BADGE}
      </span>
    </figcaption>
  );
}

export function HeroPhoto() {
  return (
    <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-[8px] bg-[#f0eded] shadow-[0_20px_25px_-5px_#0000001a,0_8px_10px_-6px_#0000001a] sm:aspect-[713/700]">
      <Image
        src={BUYER_PROTECTION_ASSETS.HERO}
        alt={BUYER_PROTECTION_COPY.HERO_IMAGE_ALT}
        fill
        preload
        fetchPriority="high"
        unoptimized
        sizes={BUYER_PROTECTION_IMAGE_SIZES.HERO}
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-[#0a1b13cc] via-[#0a1b1300] via-50% to-[#0a1b1300]"
      />
      <AssuranceBadge />
    </figure>
  );
}
