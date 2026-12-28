import Image from "next/image";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import {
  ABOUT_ASSETS,
  ABOUT_COPY,
  ABOUT_IDS,
  ABOUT_IMAGE_SIZES,
} from "../constants";
import { AboutStatsCard } from "./AboutStatsCard";

function AboutHeadline() {
  return (
    <h1
      id={ABOUT_IDS.HEADLINE}
      className="font-[family-name:var(--font-fraunces)] text-[30px] font-bold leading-[1.23] text-[#1e2621] sm:text-[40px] lg:max-w-[calc(100%-304px)] lg:text-[36px] xl:max-w-[57.8%] xl:text-[42px] min-[90rem]:text-[46px] 2xl:max-w-[888px] 2xl:text-[52px]"
      style={FRAUNCES_VARIATION_STYLE}
    >
      {ABOUT_COPY.HEADLINE_START}{" "}
      <span className="text-[#5e7563]">{ABOUT_COPY.HEADLINE_ACCENT}</span>{" "}
      {ABOUT_COPY.HEADLINE_END}
    </h1>
  );
}

export function AboutHero() {
  return (
    <section
      aria-labelledby={ABOUT_IDS.HEADLINE}
      className="mx-auto w-full max-w-[1536px] px-4 pt-[24px] sm:px-6 sm:pt-[32px] xl:px-10 xl:pt-[33px] 2xl:px-0"
    >
      <div className="relative">
        <AboutHeadline />
        <div className="relative mt-[24px] aspect-[4/3] w-full overflow-hidden rounded-t-[20px] bg-[#d9d9d9] sm:mt-[32px] sm:aspect-[1538/865] lg:mt-[44px]">
          <Image
            src={ABOUT_ASSETS.HERO_TEAM}
            alt={ABOUT_COPY.HERO_IMAGE_ALT}
            fill
            preload
            fetchPriority="high"
            unoptimized
            sizes={ABOUT_IMAGE_SIZES.HERO}
            className="object-cover"
          />
        </div>
        <AboutStatsCard />
      </div>
    </section>
  );
}
