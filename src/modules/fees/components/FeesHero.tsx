import Image from "next/image";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import {
  FEES_ASSETS,
  FEES_COPY,
  FEES_IDS,
  FEES_IMAGE_SIZES,
  FEES_ROUTES,
} from "../constants";
import { HERO_TRUST_BADGES } from "../data";
import { PAGE_CONTAINER_CLASSES, SERIF_FIGURE_CLASSES } from "../styles";
import { FeesLink } from "./FeesLink";

function HeroCopy() {
  return (
    <div className="flex flex-col items-start">
      <p className="flex items-center gap-[8px] rounded-[2px] bg-[#f9f8f3] px-[12px] py-[4px] text-[14px] leading-[24px] text-[#5e7563] uppercase sm:text-[16px]">
        <span aria-hidden="true" className="size-[6px] rounded-full bg-[#5e7563]" />
        {FEES_COPY.HERO_BADGE}
      </p>
      <h1
        id={FEES_IDS.HEADLINE}
        className="mt-[24px] font-[family-name:var(--font-fraunces)] text-[32px] font-semibold leading-[1.23] tracking-[-0.02em] text-[#0a1b13] sm:text-[40px] lg:text-[36px] xl:text-[46px] 2xl:text-[52px]"
        style={FRAUNCES_VARIATION_STYLE}
      >
        {FEES_COPY.HEADLINE_START}{" "}
        <br />
        <span className="text-[#566a5a]">{FEES_COPY.HEADLINE_ACCENT}</span>
        {FEES_COPY.HEADLINE_END}
      </h1>
      <p className="mt-[23px] text-[16px] leading-[1.6] text-[#434844] sm:text-[18px] xl:text-[20px] xl:leading-[32px]">
        {FEES_COPY.HERO_INTRO}
      </p>
      <div className="mt-[32px] flex flex-wrap items-center gap-[12px] sm:gap-[16px]">
        <FeesLink
          href={FEES_ROUTES.SELL}
          className="rounded-[2px] bg-[#5e7563] px-[28px] py-[12px] font-medium text-white shadow-[0_1px_1px_#0000000d] hover:bg-[#4e6353]"
        >
          {FEES_COPY.START_SELLING_CTA}
        </FeesLink>
        <FeesLink
          href={FEES_ROUTES.FOUNDING_OFFER}
          className="rounded-[2px] px-[24px] py-[12px] font-medium text-[#5e7563] hover:bg-[#eff1ef]"
        >
          {FEES_COPY.EXPLORE_OFFER_CTA}
          <ArrowRight aria-hidden="true" className="size-[12px]" />
        </FeesLink>
      </div>
      <ul className="mt-[56px] grid w-full grid-cols-1 gap-[16px] sm:grid-cols-3 sm:gap-y-[4px]">
        {HERO_TRUST_BADGES.map(({ value, label, icon: Icon }) => (
          <li
            key={label}
            className="flex flex-col gap-[4px] sm:row-span-2 sm:grid sm:grid-rows-subgrid"
          >
            <p className="flex items-baseline gap-[4px] self-baseline text-[#0a1b13]">
              {Icon ? (
                <Icon
                  aria-hidden="true"
                  className="size-[15px] shrink-0 self-center text-[#7d5637]"
                />
              ) : null}
              <span
                className={
                  Icon
                    ? "text-[16px] font-semibold leading-[24px]"
                    : `${SERIF_FIGURE_CLASSES} text-[22px]`
                }
              >
                {value}
              </span>
            </p>
            <p className="text-[11px] font-semibold leading-[14px] tracking-[0.05em] text-[#434844] uppercase">
              {label}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TrustOverlay() {
  return (
    <div className="absolute inset-x-[16px] bottom-[16px] flex flex-col gap-[12px] rounded-[4px] bg-[#ffffffe6] p-[16px] shadow-[0_4px_6px_-1px_#0000001a,0_2px_4px_-2px_#0000001a] backdrop-blur-[12px] sm:inset-x-[24px] sm:bottom-[24px] sm:flex-row sm:items-center sm:justify-between sm:p-[20px]">
      <div className="flex items-center gap-[12px]">
        <span className="flex h-[40px] w-[39px] shrink-0 items-center justify-center rounded-[12px] bg-[#ffdcc5] text-[#2f1400]">
          <BadgeCheck aria-hidden="true" className="size-[18px]" />
        </span>
        <div>
          <p className="text-[16px] font-semibold leading-[24px] text-[#1c1b1b]">
            {FEES_COPY.TRUST_TITLE}
          </p>
          <p className="text-[13px] leading-[20px] text-[#434844]">
            {FEES_COPY.TRUST_BODY}
          </p>
        </div>
      </div>
      <p className="self-start rounded-[2px] bg-[#d3e7da] px-[10px] py-[4px] text-[14px] leading-[24px] tracking-[0.05em] text-[#0e1f17] uppercase sm:self-auto sm:text-[16px]">
        {FEES_COPY.TRUST_BADGE}
      </p>
    </div>
  );
}

function HeroPhoto() {
  return (
    <div className="relative aspect-[713/700] w-full overflow-hidden rounded-[8px] bg-[#f0eded] shadow-[0_20px_25px_-5px_#0000001a,0_8px_10px_-6px_#0000001a]">
      <Image
        src={FEES_ASSETS.HERO}
        alt={FEES_COPY.HERO_IMAGE_ALT}
        fill
        preload
        fetchPriority="high"
        unoptimized
        sizes={FEES_IMAGE_SIZES.HERO}
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-[#0a1b13cc] via-[#0a1b1300] via-50% to-[#0a1b1300]"
      />
      <TrustOverlay />
    </div>
  );
}

export function FeesHero() {
  return (
    <section
      aria-labelledby={FEES_IDS.HEADLINE}
      className="w-full bg-[#fefdfc] py-[40px] md:py-[56px] xl:py-[80px]"
      data-node-id="74:1551"
    >
      <div
        className={`${PAGE_CONTAINER_CLASSES} grid grid-cols-1 items-center gap-[32px] lg:grid-cols-[minmax(0,736fr)_minmax(0,713fr)] lg:gap-[40px] xl:gap-[64px] 2xl:gap-[87px]`}
      >
        <HeroCopy />
        <HeroPhoto />
      </div>
    </section>
  );
}
