import Link from "next/link";
import { cn } from "@/shared/utils/cn";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import { SELLER_GUIDELINES_COPY, SELLER_GUIDELINES_IDS } from "../constants";
import {
  BODY_CLASSES,
  DISPLAY_HEADING_CLASSES,
  FOCUS_RING_CLASSES,
  PAGE_CONTAINER_CLASSES,
} from "../styles";
import { HeroPhoto } from "./HeroPhoto";
import { TextLines } from "./TextLines";

function HeroBadge() {
  return (
    <p className="flex items-center gap-[8px] self-start rounded-[2px] bg-[#f9f8f3] px-[12px] py-[4px] text-[13px] leading-[24px] text-[#5e7563] uppercase sm:text-[16px]">
      <span
        aria-hidden="true"
        className="size-[6px] shrink-0 rounded-full bg-[#5e7563]"
      />
      {SELLER_GUIDELINES_COPY.HERO_BADGE}
    </p>
  );
}

function HeroHeading() {
  return (
    <div className="flex flex-col gap-[16px] xl:gap-[24px]">
      <HeroBadge />
      <h1
        id={SELLER_GUIDELINES_IDS.HEADLINE}
        className={DISPLAY_HEADING_CLASSES}
      >
        <TextLines lines={SELLER_GUIDELINES_COPY.HEADLINE} />
      </h1>
      <p className={BODY_CLASSES}>
        <TextLines lines={SELLER_GUIDELINES_COPY.HERO_INTRO} />
      </p>
    </div>
  );
}

function HeroAction() {
  return (
    <Link
      href={LANDING_ROUTES.SELL}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center self-start rounded-[2px] bg-[#5e7563] px-[28px] py-[12px] text-center text-[16px] font-medium leading-[1.5] whitespace-nowrap text-white shadow-[0_1px_1px_#0000000d] transition-colors duration-200 hover:bg-[#4e6353]",
        FOCUS_RING_CLASSES
      )}
    >
      {SELLER_GUIDELINES_COPY.HERO_CTA}
    </Link>
  );
}

function HeroContent() {
  return (
    <div className="flex flex-col gap-[24px] xl:gap-[32px]">
      <HeroHeading />
      <HeroAction />
    </div>
  );
}

export function SellerGuidelinesHero() {
  return (
    <section
      aria-labelledby={SELLER_GUIDELINES_IDS.HEADLINE}
      className="w-full bg-[#fefdfc] py-[40px] md:py-[56px] xl:py-[80px]"
      data-node-id="75:3417"
    >
      <div
        className={cn(
          PAGE_CONTAINER_CLASSES,
          "grid grid-cols-1 items-center gap-[32px] lg:grid-cols-[minmax(0,736fr)_minmax(0,713fr)] lg:gap-[40px] xl:gap-[64px] 2xl:gap-[87px]"
        )}
      >
        <HeroContent />
        <HeroPhoto />
      </div>
    </section>
  );
}
