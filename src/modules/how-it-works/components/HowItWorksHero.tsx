import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import {
  HOW_IT_WORKS_ASSETS,
  HOW_IT_WORKS_COPY,
  HOW_IT_WORKS_IDS,
  HOW_IT_WORKS_IMAGE_SIZES,
  HOW_IT_WORKS_ROUTES,
} from "../constants";
import { HERO_FIGURES } from "../data";
import { ACCENT_TEXT_CLASSES, PAGE_CONTAINER_CLASSES } from "../styles";
import { PrimaryLink } from "./PrimaryLink";

function HeroHeading() {
  return (
    <div className="flex flex-col items-start gap-[15px]">
      <p className="flex items-center gap-[8px] rounded-[12px] bg-[#eff1ef] px-[12px] py-[4px] text-[14px] leading-[22px] text-[#2f3d33] uppercase sm:text-[16px]">
        <span aria-hidden="true" className="size-[6px] rounded-full bg-[#2f3d33]" />
        {HOW_IT_WORKS_COPY.HERO_BADGE}
      </p>
      <h1
        id={HOW_IT_WORKS_IDS.HEADLINE}
        className="font-[family-name:var(--font-fraunces)] text-[32px] font-semibold leading-[1.23] tracking-[-0.023em] text-[#0a1b13] sm:text-[40px] lg:text-[34px] xl:text-[42px] min-[90rem]:text-[48px] 2xl:text-[52px]"
        style={FRAUNCES_VARIATION_STYLE}
      >
        {HOW_IT_WORKS_COPY.HEADLINE}
      </h1>
      <p className="text-[16px] leading-[1.6] text-[#434844] sm:text-[18px] xl:text-[20px]">
        {HOW_IT_WORKS_COPY.HERO_INTRO}
      </p>
    </div>
  );
}

function HeroActions() {
  return (
    <div className="mt-[28px] flex flex-wrap items-center gap-[12px] sm:gap-[16px] xl:mt-[40px]">
      <PrimaryLink
        href={HOW_IT_WORKS_ROUTES.SHOP}
        className="rounded-[12px] px-[28px] py-[14px] shadow-[0_1px_1px_#0000000d]"
      >
        {HOW_IT_WORKS_COPY.EXPLORE_CTA}
      </PrimaryLink>
      <Link
        href={HOW_IT_WORKS_ROUTES.SELL}
        className="inline-flex cursor-pointer items-center gap-[6px] rounded-[12px] bg-white px-[24px] py-[14px] text-[16px] font-medium leading-[1.5] whitespace-nowrap text-[#5e7563] transition-colors duration-200 hover:bg-[#eff1ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]"
      >
        {HOW_IT_WORKS_COPY.SELLER_CTA}
        <ArrowRight aria-hidden="true" className="size-[14px] shrink-0" />
      </Link>
    </div>
  );
}

function HeroFigures() {
  return (
    <dl className="mt-[36px] grid max-w-[713px] grid-cols-3 gap-x-[12px] sm:flex sm:justify-between sm:gap-x-[24px] xl:mt-[64px]">
      {HERO_FIGURES.map(({ value, label, tone }) => (
        <div key={label} className="flex flex-col-reverse justify-end gap-[4px] 2xl:first:w-[198px]">
          <dt className="text-[12px] leading-[18px] tracking-[0.05em] text-[#434844] uppercase sm:text-[13px] sm:leading-[24px] min-[90rem]:text-[16px]">
            {label}
          </dt>
          <dd
            className={cn(
              "font-[family-name:var(--font-fraunces)] text-[28px] font-semibold leading-[1.22] xl:text-[36px]",
              ACCENT_TEXT_CLASSES[tone]
            )}
            style={FRAUNCES_VARIATION_STYLE}
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Sits under the photo on phones, where it would otherwise hide the face. */
function QualityTag() {
  return (
    <div
      id={HOW_IT_WORKS_IDS.QUALITY_TAG}
      className="relative mx-[12px] -mt-[24px] flex flex-col gap-[4px] rounded-[8px] bg-white/95 p-[20px] shadow-[0_10px_15px_-3px_#0000001a,0_4px_6px_-4px_#0000001a] backdrop-blur-[12px] sm:absolute sm:bottom-[16px] sm:left-[16px] sm:m-0 sm:w-[320px] xl:bottom-0 xl:left-[-48px] 2xl:left-[-127px]"
    >
      <p className="text-[14px] font-bold leading-[24px] tracking-[0.1em] text-[#7d5637] uppercase sm:text-[16px] sm:whitespace-nowrap">
        {HOW_IT_WORKS_COPY.QUALITY_TITLE}
      </p>
      <p className="text-[13px] leading-[20px] text-[#434844]">
        {HOW_IT_WORKS_COPY.QUALITY_BODY}
      </p>
    </div>
  );
}

function HeroPhoto() {
  return (
    <div className="relative">
      <div className="relative aspect-[659/608] w-full overflow-hidden rounded-[12px] bg-[#d9d9d9]">
        <Image
          src={HOW_IT_WORKS_ASSETS.HERO_PORTRAIT}
          alt={HOW_IT_WORKS_COPY.HERO_IMAGE_ALT}
          fill
          preload
          fetchPriority="high"
          unoptimized
          sizes={HOW_IT_WORKS_IMAGE_SIZES.HERO}
          className="object-cover"
        />
      </div>
      <QualityTag />
    </div>
  );
}

export function HowItWorksHero() {
  return (
    <section
      aria-labelledby={HOW_IT_WORKS_IDS.HEADLINE}
      className="w-full bg-[#fefdfc] pt-[32px] pb-[48px] md:py-[56px] xl:pt-[89px] xl:pb-[96px]"
      data-node-id="46:2961"
    >
      <div
        className={cn(
          PAGE_CONTAINER_CLASSES,
          "grid grid-cols-1 gap-[36px] lg:grid-cols-[minmax(0,768fr)_minmax(0,659fr)] lg:gap-[40px] xl:gap-[64px] 2xl:gap-[109px]"
        )}
      >
        <div
          id={HOW_IT_WORKS_IDS.HERO_TEXT}
          className="self-center 2xl:self-start 2xl:pt-[45px]"
        >
          <HeroHeading />
          <HeroActions />
          <HeroFigures />
        </div>
        <HeroPhoto />
      </div>
    </section>
  );
}
