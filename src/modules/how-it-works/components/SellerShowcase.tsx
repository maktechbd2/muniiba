import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { StorefrontSellLink } from "@/modules/landing/components/StorefrontSellLink";
import {
  HOW_IT_WORKS_ASSETS,
  HOW_IT_WORKS_COPY,
  HOW_IT_WORKS_IMAGE_SIZES,
} from "../constants";

/** The gradient is darker than Figma so the caption passes AA over the pale robe. */
function MerchantSpotlight() {
  return (
    <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#f0eded] shadow-[0_20px_25px_-5px_#0000001a,0_8px_10px_-6px_#0000001a] sm:aspect-[602/570] lg:aspect-auto lg:h-[min(570px,calc(100dvh-460px))] lg:min-h-[240px]">
      <Image
        src={HOW_IT_WORKS_ASSETS.MERCHANT_SPOTLIGHT}
        alt={HOW_IT_WORKS_COPY.SPOTLIGHT_IMAGE_ALT}
        fill
        unoptimized
        sizes={HOW_IT_WORKS_IMAGE_SIZES.SPOTLIGHT}
        className="object-cover"
      />
      <figcaption className="absolute inset-x-0 bottom-0 flex flex-col bg-linear-to-t from-[#0a1b13e6] via-[#0a1b1399] via-70% to-[#0a1b1300] px-[20px] pt-[72px] pb-[20px] text-white sm:px-[32px] sm:pb-[32px] 2xl:from-[#0a1b13cc] 2xl:via-[#0a1b1373]">
        <span className="text-[14px] font-medium leading-[1.5] uppercase sm:text-[16px]">
          {HOW_IT_WORKS_COPY.SPOTLIGHT_LABEL}
        </span>
        <span className="text-[18px] font-medium leading-[32px] sm:text-[20px]">
          {HOW_IT_WORKS_COPY.SPOTLIGHT_NAME}
        </span>
        <span className="max-w-[420px] text-[14px] leading-[19px] text-white/80">
          {HOW_IT_WORKS_COPY.SPOTLIGHT_QUOTE}
        </span>
      </figcaption>
    </figure>
  );
}

function FoundingSellersCard() {
  return (
    <div className="flex flex-col items-start gap-[15px] rounded-[8px] bg-white p-[20px] shadow-[0_1px_1px_#0000000d] sm:p-[24px]">
      <div className="flex w-full flex-wrap items-center justify-between gap-x-[12px] gap-y-[8px]">
        <p className="rounded-[2px] bg-[#eff1ef] px-[10px] py-[4px] text-[13px] font-bold leading-[24px] tracking-[0.05em] text-[#2f3d33] uppercase sm:text-[16px]">
          {HOW_IT_WORKS_COPY.FOUNDING_LABEL}
        </p>
        <p
          className="font-[family-name:var(--font-fraunces)] text-[24px] font-semibold leading-[30px] whitespace-nowrap text-[#5e7563]"
          style={FRAUNCES_VARIATION_STYLE}
        >
          {HOW_IT_WORKS_COPY.FOUNDING_RATE}
        </p>
      </div>
      <p className="max-w-[500px] text-[16px] leading-[22px] text-[#434844]">
        {HOW_IT_WORKS_COPY.FOUNDING_BODY}
      </p>
      <StorefrontSellLink className="inline-flex cursor-pointer items-center gap-[4px] rounded-[4px] text-[16px] font-semibold leading-[25px] text-[#5e7563] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]">
        {HOW_IT_WORKS_COPY.FOUNDING_CTA}
        <ArrowRight aria-hidden="true" className="size-[14px] shrink-0" />
      </StorefrontSellLink>
    </div>
  );
}

/**
 * The left column sticks below the header while the steps scroll.
 * It releases when the split row ends, so Start Shopping can leave with the section.
 */
export function SellerShowcase() {
  return (
    <div className="flex flex-col gap-[16px] self-start lg:sticky lg:top-[209px] lg:max-h-[calc(100dvh-225px)] xl:gap-[24px]">
      <MerchantSpotlight />
      <FoundingSellersCard />
    </div>
  );
}
