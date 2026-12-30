import { cn } from "@/shared/utils/cn";
import {
  BUYER_PROTECTION_COPY,
  BUYER_PROTECTION_IDS,
  BUYER_PROTECTION_ROUTES,
} from "../constants";
import { HERO_TRUST_BADGES } from "../data";
import {
  DESKTOP_LINE_CLASSES,
  DISPLAY_HEADING_CLASSES,
  FOCUS_RING_CLASSES,
  INTRO_CLASSES,
  PAGE_CONTAINER_CLASSES,
} from "../styles";
import { HeroPhoto } from "./HeroPhoto";
import { TrustBadgeItem } from "./TrustBadgeItem";

function HeroHeading() {
  return (
    <div className="flex flex-col gap-[16px] xl:gap-[24px]">
      <h1
        id={BUYER_PROTECTION_IDS.HEADLINE}
        className={DISPLAY_HEADING_CLASSES}
      >
        <span className="sm:block">{BUYER_PROTECTION_COPY.HEADLINE_START}</span>{" "}
        <span className="sm:block">{BUYER_PROTECTION_COPY.HEADLINE_END}</span>
      </h1>
      <p className={INTRO_CLASSES}>
        <span className={DESKTOP_LINE_CLASSES}>
          {BUYER_PROTECTION_COPY.HERO_INTRO_START}
        </span>{" "}
        <span className={DESKTOP_LINE_CLASSES}>
          {BUYER_PROTECTION_COPY.HERO_INTRO_END}
        </span>
      </p>
    </div>
  );
}

function HeroAction() {
  return (
    <a
      href={BUYER_PROTECTION_ROUTES.PROTECTIONS}
      className={cn(
        "mt-[24px] inline-flex cursor-pointer items-center justify-center self-start rounded-[2px] bg-[#5e7563] px-[24px] py-[12px] text-center text-[16px] font-medium leading-[1.5] text-white shadow-[0_1px_1px_#0000000d] transition-colors duration-200 hover:bg-[#4e6353] sm:px-[28px] xl:mt-[32px]",
        FOCUS_RING_CLASSES
      )}
    >
      {BUYER_PROTECTION_COPY.HERO_CTA}
    </a>
  );
}

function HeroTrustBadges() {
  return (
    <ul
      aria-label={BUYER_PROTECTION_COPY.TRUST_BADGES_ARIA}
      className="mt-[32px] grid grid-cols-1 gap-[16px] sm:grid-cols-3 sm:gap-y-[4px] lg:max-xl:gap-x-[8px] xl:mt-[56px]"
    >
      {HERO_TRUST_BADGES.map((badge) => (
        <TrustBadgeItem key={badge.label} badge={badge} />
      ))}
    </ul>
  );
}

/** The 2xl offsets reproduce the blank space Figma leaves around this column. */
function HeroContent() {
  return (
    <div className="flex flex-col 2xl:pt-[56px] 2xl:pb-[63px]">
      <HeroHeading />
      <HeroAction />
      <HeroTrustBadges />
    </div>
  );
}

export function BuyerProtectionHero() {
  return (
    <section
      aria-labelledby={BUYER_PROTECTION_IDS.HEADLINE}
      className="w-full bg-[#fefdfc] py-[40px] md:py-[56px] xl:py-[80px]"
      data-node-id="74:2431"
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
