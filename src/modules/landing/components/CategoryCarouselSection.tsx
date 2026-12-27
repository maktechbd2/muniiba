"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CATEGORY_SECTION_COPY,
  FRAUNCES_VARIATION_STYLE,
  LANDING_ASSETS,
  LANDING_CAROUSEL,
  LANDING_ICON_SIZES,
} from "../constants";
import type { LandingCategoryTile } from "../types";
import { formatCategoryPieceCount } from "../utils";

export interface CategoryCarouselSectionProps {
  readonly items: readonly LandingCategoryTile[];
  readonly visibleCount: number;
  readonly translatePercent: number;
  readonly canGoPrev: boolean;
  readonly canGoNext: boolean;
  readonly onPrev: () => void;
  readonly onNext: () => void;
}

function CategoryTileCard({
  item,
  widthPercent,
}: {
  readonly item: LandingCategoryTile;
  readonly widthPercent: number;
}) {
  return (
    <div
      className="shrink-0 px-[10px]"
      style={{ width: `${widthPercent}%` }}
    >
      <Link
        href={item.href}
        className="group relative block h-[310px] w-full overflow-hidden rounded-[8px] bg-[#1e2621] sm:h-[340px] xl:h-[350px]"
      >
        <Image
          src={item.imageSrc}
          alt={item.title}
          fill
          sizes="(max-width: 425px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[20px] -left-[15px] right-[-15px] h-[136px] opacity-90 blur-[28px]"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.9) 0.5%, rgba(18, 18, 18, 0.9) 85%)",
          }}
        />

        <div className="absolute inset-x-[20px] bottom-[20px] flex items-end justify-between gap-2">
          <div className="flex flex-col gap-[4px]">
            <h3
              className="font-[family-name:var(--font-fraunces)] text-[22px] font-bold leading-normal text-white xl:text-[24px]"
              style={FRAUNCES_VARIATION_STYLE}
            >
              {item.title}
            </h3>
            <p className="font-[family-name:var(--font-manrope)] text-[14px] font-normal leading-normal text-[#e8e8e8] xl:text-[16px]">
              {formatCategoryPieceCount(item.pieceCount)}
            </p>
          </div>

          <span className="flex size-[30px] shrink-0 items-center justify-center rounded-full bg-white/10 p-[6px] backdrop-blur-[2.25px] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#5e7563]">
            <Image
              src={LANDING_ASSETS.ICON_CATEGORY_ARROW}
              alt=""
              aria-hidden="true"
              width={LANDING_ICON_SIZES.SM}
              height={LANDING_ICON_SIZES.SM}
              unoptimized
              className="size-[18px]"
            />
          </span>
        </div>
      </Link>
    </div>
  );
}

export function CategoryCarouselSection({
  items,
  visibleCount,
  translatePercent,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
}: CategoryCarouselSectionProps) {
  const slideWidthPercent = LANDING_CAROUSEL.PERCENT_FULL / visibleCount;

  return (
    <section
      className="mx-auto flex w-full max-w-[1536px] flex-col gap-[28px] px-4 py-[48px] sm:px-6 md:py-[60px] xl:gap-[36px] xl:px-10 2xl:px-0"
      data-node-id="144:18484"
    >
      <div className="flex flex-col items-start gap-[12px] sm:gap-[16px]">
        <h2
          className="font-[family-name:var(--font-fraunces)] text-[30px] font-semibold leading-tight text-[#1e2621] sm:text-[38px] xl:text-[48px] xl:leading-normal"
          style={FRAUNCES_VARIATION_STYLE}
        >
          {CATEGORY_SECTION_COPY.TITLE}
        </h2>
        <p className="font-[family-name:var(--font-manrope)] text-[16px] font-normal leading-[1.6] text-[#4b514d] sm:text-[18px] xl:text-[20px] xl:leading-[32px]">
          {CATEGORY_SECTION_COPY.SUBTITLE}
        </p>
      </div>

      <div className="relative">
        <div className="-mx-[10px] overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${translatePercent}%)` }}
          >
            {items.map((item) => (
              <CategoryTileCard
                key={item.id}
                item={item}
                widthPercent={slideWidthPercent}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label={CATEGORY_SECTION_COPY.PREV_ARIA}
          className="absolute -left-2 top-1/2 z-10 flex size-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#eff1ef] shadow-md transition-all duration-200 hover:bg-[#dfe5e0] disabled:cursor-not-allowed disabled:opacity-45 sm:-left-4 xl:-left-6 xl:size-[48px]"
        >
          <Image
            src={LANDING_ASSETS.ICON_CAROUSEL_PREV}
            alt=""
            aria-hidden="true"
            width={LANDING_ICON_SIZES.CAROUSEL_ARROW}
            height={LANDING_ICON_SIZES.CAROUSEL_ARROW}
            unoptimized
            className="size-[36px] rotate-180 xl:size-[42px]"
          />
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label={CATEGORY_SECTION_COPY.NEXT_ARIA}
          className="absolute -right-2 top-1/2 z-10 flex size-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#5e7563] shadow-[0px_3px_4px_0px_rgba(0,0,0,0.25),inset_0px_4px_4px_0px_rgba(0,0,0,0.25)] transition-all duration-200 hover:bg-[#4e6353] disabled:cursor-not-allowed disabled:opacity-45 sm:-right-4 xl:-right-6 xl:size-[48px]"
        >
          <Image
            src={LANDING_ASSETS.ICON_CAROUSEL_NEXT}
            alt=""
            aria-hidden="true"
            width={LANDING_ICON_SIZES.CAROUSEL_ARROW}
            height={LANDING_ICON_SIZES.CAROUSEL_ARROW}
            unoptimized
            className="size-[36px] rotate-180 xl:size-[42px]"
          />
        </button>
      </div>
    </section>
  );
}
