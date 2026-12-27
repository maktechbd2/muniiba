import Image from "next/image";
import Link from "next/link";
import {
  FRAUNCES_VARIATION_STYLE,
  LANDING_ASSETS,
  LANDING_ICON_SIZES,
  LANDING_ROUTES,
  STORY_COPY,
} from "../constants";

export function CommunityStorySection() {
  return (
    <section
      className="w-full bg-[#f3efe4] py-[56px] md:py-[72px] xl:py-[80px]"
      data-node-id="40:1072"
    >
      <div className="mx-auto grid max-w-[1536px] grid-cols-1 items-center gap-[32px] px-4 sm:px-6 lg:grid-cols-2 lg:gap-[36px] xl:px-10 2xl:px-0">
        <div className="flex flex-col items-start gap-[24px] xl:gap-[28px]">
          <div className="flex flex-col items-start gap-[16px]">
            <h2
              className="font-[family-name:var(--font-fraunces)] text-[30px] font-semibold leading-tight text-[#1e2621] sm:text-[38px] xl:text-[48px] xl:leading-normal"
              style={FRAUNCES_VARIATION_STYLE}
            >
              {STORY_COPY.TITLE}
            </h2>

            <div className="flex flex-col gap-5 font-[family-name:var(--font-manrope)] text-[16px] font-normal leading-[1.6] text-[#36413a] sm:text-[18px] xl:text-[24px] xl:leading-[36px]">
              {STORY_COPY.PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <Link
            href={LANDING_ROUTES.STORY}
            className="group inline-flex h-[46px] items-center justify-center gap-[10px] rounded-[8px] bg-[#5e7563] px-[20px] py-[10px] font-[family-name:var(--font-manrope)] text-[16px] font-medium leading-[1.5] text-white shadow-[9px_8px_20px_rgba(94,117,99,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4e6353]"
          >
            <span>{STORY_COPY.CTA}</span>
            <Image
              src={LANDING_ASSETS.ICON_STORY_ARROW}
              alt=""
              aria-hidden="true"
              width={LANDING_ICON_SIZES.MD}
              height={LANDING_ICON_SIZES.MD}
              unoptimized
              className="size-[20px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="relative aspect-[758/735] w-full overflow-hidden rounded-[12px] bg-[#d9d9d9]">
          <Image
            src={LANDING_ASSETS.STORY_COMMUNITY}
            alt={STORY_COPY.IMAGE_ALT}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
          />
        </div>
      </div>
    </section>
  );
}
