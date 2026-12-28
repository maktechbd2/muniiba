"use client";

import Image from "next/image";
import { ABAYA_DETAILS_COPY, ABAYA_DETAILS_COUNTS } from "../constants";
import type { AbayaGalleryImage } from "../types";

export interface AbayaGalleryProps {
  readonly images: readonly AbayaGalleryImage[];
  readonly activeIndex: number;
  readonly activeImage: AbayaGalleryImage;
  readonly conditionBadge: string;
  readonly onSelectImage: (index: number) => void;
}

export function AbayaGallery({
  images,
  activeIndex,
  activeImage,
  conditionBadge,
  onSelectImage,
}: AbayaGalleryProps) {
  const thumbnails = images.slice(
    ABAYA_DETAILS_COUNTS.THUMBNAIL_START_INDEX,
    ABAYA_DETAILS_COUNTS.THUMBNAIL_START_INDEX +
      ABAYA_DETAILS_COUNTS.THUMBNAIL_COUNT
  );

  return (
    <div className="flex w-full min-w-0 flex-col gap-[12px]">
      <div className="relative aspect-[758/720] w-full overflow-hidden rounded-[10px] bg-[#d9d9d9]">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority
          unoptimized
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover transition-opacity duration-300"
        />

        <span className="pointer-events-none absolute top-[16px] left-[16px] rounded-[12px] border border-[#eae7e7] bg-[#ffffffe6] px-[13px] py-[5px] font-[family-name:var(--font-manrope)] text-[13px] font-normal leading-[20px] tracking-[0.8px] text-[#0a1b13] uppercase shadow-[0px_1px_2px_0px_#0000000d] backdrop-blur-[12px] sm:top-[24px] sm:left-[24px] sm:text-[16px] sm:leading-[24px]">
          {conditionBadge}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-[10px] sm:gap-[16px]">
        {thumbnails.map((thumb, idx) => {
          const galleryIndex = idx + ABAYA_DETAILS_COUNTS.THUMBNAIL_START_INDEX;
          const isSelected = activeIndex === galleryIndex;
          const photoNumber = idx + ABAYA_DETAILS_COUNTS.THUMBNAIL_START_INDEX;

          return (
            <button
              key={thumb.id}
              type="button"
              onClick={() => onSelectImage(galleryIndex)}
              aria-pressed={isSelected}
              aria-label={`${ABAYA_DETAILS_COPY.VIEW_PHOTO_ARIA_PREFIX} ${photoNumber}`}
              className={`relative aspect-[177.5/208] w-full cursor-pointer overflow-hidden rounded-[10px] bg-[#d9d9d9] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] ${
                isSelected
                  ? "ring-2 ring-[#0a1b13] ring-offset-2"
                  : "hover:opacity-90"
              }`}
            >
              <Image
                src={thumb.src}
                alt={thumb.alt}
                fill
                unoptimized
                sizes="(max-width: 1023px) 25vw, 180px"
                className="object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
