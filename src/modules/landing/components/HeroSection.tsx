import Image from "next/image";
import Link from "next/link";
import { Leaf, Repeat, Search } from "lucide-react";
import {
  A11Y_COPY,
  FRAUNCES_VARIATION_STYLE,
  HERO_COPY,
  LANDING_ASSETS,
  LANDING_ROUTES,
} from "../constants";
import type {
  LandingHeroHighlight,
  LandingHeroHighlightIconKey,
} from "../types";

export interface HeroSectionProps {
  readonly highlights: readonly LandingHeroHighlight[];
}

function HeroHighlightIcon({
  iconKey,
}: {
  readonly iconKey: LandingHeroHighlightIconKey;
}) {
  const iconClassName =
    "size-[20px] shrink-0 text-[#5c6756] sm:size-[22px] xl:size-[24px]";

  if (iconKey === "discover") {
    return (
      <Search
        aria-hidden="true"
        strokeWidth={1.6}
        className={iconClassName}
      />
    );
  }
  if (iconKey === "sell") {
    return (
      <Repeat
        aria-hidden="true"
        strokeWidth={1.6}
        className={iconClassName}
      />
    );
  }
  return (
    <Leaf
      aria-hidden="true"
      strokeWidth={1.6}
      className={iconClassName}
    />
  );
}

function HeroHighlightItem({
  highlight,
}: {
  readonly highlight: LandingHeroHighlight;
}) {
  return (
    <div className="flex flex-col items-start gap-[10px]">
      <HeroHighlightIcon iconKey={highlight.iconKey} />
      <div className="flex flex-col gap-[4px]">
        <h3 className="font-[family-name:var(--font-manrope)] text-[15px] font-medium leading-[1.5] text-[#1a1a18] sm:text-[16px]">
          {highlight.title}
        </h3>
        <p className="font-[family-name:var(--font-manrope)] text-[13px] font-normal leading-[1.4] text-[#55534e] sm:text-[14px]">
          {highlight.description}
        </p>
      </div>
    </div>
  );
}

export function HeroSection({ highlights }: HeroSectionProps) {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#fbfaf7]"
      data-node-id="142:18186"
    >
      <div className="mx-auto grid max-w-[1536px] grid-cols-1 items-end gap-8 px-4 pt-10 pb-0 sm:px-6 md:pt-14 lg:min-h-[600px] lg:grid-cols-12 lg:items-center lg:gap-6 xl:min-h-[696px] xl:px-10 2xl:px-0">
        <div className="flex flex-col items-start gap-[24px] pb-4 animate-in fade-in slide-in-from-bottom-4 duration-500 sm:gap-[30px] lg:col-span-6 lg:py-16 xl:col-span-6">
          <div className="flex flex-col items-start gap-[14px]">
            <h1
              className="text-balance font-[family-name:var(--font-fraunces)] text-[32px] font-semibold leading-[1.12] text-[#1e2621] sm:text-[44px] md:text-[50px] lg:text-[44px] xl:text-[52px] 2xl:text-[64px]"
              style={FRAUNCES_VARIATION_STYLE}
            >
              <span>
                {HERO_COPY.TITLE_LINE_ONE}{" "}
                <span className="whitespace-nowrap">
                  {HERO_COPY.TITLE_LINE_TWO}
                </span>{" "}
              </span>
              <br />
              <span className="italic text-[#5e7563]">
                {HERO_COPY.TITLE_ACCENT}
              </span>
            </h1>

            <p className="max-w-[660px] font-[family-name:var(--font-manrope)] text-[16px] font-normal leading-[1.5] text-[#59645c] sm:text-[18px] xl:text-[24px] xl:leading-[1.4]">
              {HERO_COPY.SUBTITLE}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[14px] sm:gap-[20px]">
            <Link
              href={LANDING_ROUTES.EXPLORE}
              className="inline-flex h-[46px] items-center justify-center rounded-[8px] border border-[#5e7563] bg-[#5e7563] px-[20px] py-[10px] font-[family-name:var(--font-manrope)] text-[15px] font-medium leading-[1.5] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4e6353] hover:shadow-md sm:text-[16px]"
            >
              {HERO_COPY.PRIMARY_CTA}
            </Link>
            <Link
              href={LANDING_ROUTES.SELL}
              className="inline-flex h-[46px] items-center justify-center rounded-[8px] border border-[#5e7563] bg-[#eff1ef] px-[20px] py-[10px] font-[family-name:var(--font-manrope)] text-[15px] font-medium leading-[1.5] text-[#27312a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e1e7e2] sm:text-[16px]"
            >
              {HERO_COPY.SECONDARY_CTA}
            </Link>
          </div>

          <div className="w-full pt-2">
            <h2 className="sr-only">{A11Y_COPY.HERO_HIGHLIGHTS_HEADING}</h2>
            <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-[28px] xl:gap-[35px]">
              {highlights.map((highlight) => (
                <HeroHighlightItem key={highlight.id} highlight={highlight} />
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex w-full items-end justify-center self-end animate-in fade-in duration-700 lg:col-span-6 xl:col-span-6">
          <div className="relative aspect-[892/743] w-full max-w-[540px] lg:max-w-[780px] xl:max-w-[892px]">
            <Image
              src={LANDING_ASSETS.HERO_MODELS}
              alt={HERO_COPY.IMAGE_ALT}
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
