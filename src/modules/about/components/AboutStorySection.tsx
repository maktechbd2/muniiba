import Image from "next/image";
import {
  FRAUNCES_VARIATION_STYLE,
  LANDING_ASSETS,
  STORY_COPY,
} from "@/modules/landing/constants";
import { ABOUT_IDS, ABOUT_IMAGE_SIZES } from "../constants";

function StoryText() {
  return (
    <div className="flex flex-col gap-[16px]">
      <h2
        id={ABOUT_IDS.STORY_HEADING}
        className="font-[family-name:var(--font-fraunces)] text-[30px] font-semibold leading-[1.23] text-[#1e2621] sm:text-[38px] lg:text-[34px] xl:text-[40px] 2xl:text-[48px]"
        style={FRAUNCES_VARIATION_STYLE}
      >
        {STORY_COPY.TITLE}
      </h2>
      <div className="flex flex-col gap-[20px] font-[family-name:var(--font-manrope)] text-[16px] leading-[1.6] text-[#36413a] sm:text-[18px] lg:text-[16px] xl:gap-[28px] xl:text-[20px] xl:leading-[1.5] 2xl:gap-[36px] 2xl:text-[24px]">
        {STORY_COPY.PARAGRAPHS.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

function StoryPhoto() {
  return (
    <div className="relative aspect-[758/735] w-full overflow-hidden rounded-[12px] bg-[#d9d9d9]">
      <Image
        src={LANDING_ASSETS.STORY_COMMUNITY}
        alt={STORY_COPY.IMAGE_ALT}
        fill
        unoptimized
        sizes={ABOUT_IMAGE_SIZES.STORY}
        className="object-cover"
      />
    </div>
  );
}

export function AboutStorySection() {
  return (
    <section
      aria-labelledby={ABOUT_IDS.STORY_HEADING}
      className="mb-[48px] w-full bg-[#f3efe4] py-[56px] md:mb-[72px] md:py-[72px] xl:mb-[100px] xl:py-[80px]"
    >
      <div className="mx-auto grid max-w-[1536px] grid-cols-1 items-center gap-[32px] px-4 sm:px-6 lg:grid-cols-[minmax(0,742fr)_minmax(0,758fr)] lg:gap-[36px] xl:px-10 2xl:px-0">
        <StoryText />
        <StoryPhoto />
      </div>
    </section>
  );
}
