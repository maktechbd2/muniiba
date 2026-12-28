import Image from "next/image";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { ABOUT_COPY, ABOUT_IDS, ABOUT_IMAGE_SIZES } from "../constants";
import { ABOUT_COLLAGE_PHOTOS } from "../data";
import type { AboutCollagePhoto, AboutCollageSlot } from "../types";

/**
 * From `lg` up the tracks are the photo edges in Figma (1536 x 1087), so the
 * staggered layout keeps its proportions at every width. Below that it is a
 * plain two-column grid.
 */
const COLLAGE_GRID_CLASSES =
  "grid grid-cols-2 gap-[10px] sm:gap-[16px] lg:aspect-[1536/1087] lg:grid-cols-[minmax(0,499fr)_minmax(0,19fr)_minmax(0,371fr)_minmax(0,19fr)_minmax(0,109fr)_minmax(0,19fr)_minmax(0,500fr)] lg:grid-rows-[294fr_24fr_370fr_19fr_19fr_19fr_162fr_96fr_84fr] lg:gap-0";

const COLLAGE_SLOT_CLASSES: Readonly<Record<AboutCollageSlot, string>> = {
  workspace:
    "col-span-2 aspect-[4/3] lg:col-[5/8] lg:row-[1/4] lg:aspect-auto",
  boardroom: "aspect-square lg:col-[1/2] lg:row-[3/8] lg:aspect-auto",
  planning: "aspect-square lg:col-[3/4] lg:row-[3/6] lg:aspect-auto",
  review: "aspect-[4/3] lg:col-[3/6] lg:row-[7/10] lg:aspect-auto",
  celebration: "aspect-[4/3] lg:col-[7/8] lg:row-[5/9] lg:aspect-auto",
};

function CollagePhoto({ slot, src, alt }: AboutCollagePhoto) {
  return (
    <div
      className={`relative overflow-hidden bg-[#d9d9d9] ${COLLAGE_SLOT_CLASSES[slot]}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes={ABOUT_IMAGE_SIZES.COLLAGE}
        className="object-cover"
      />
    </div>
  );
}

function CollageStatement() {
  return (
    <p
      className="col-span-2 mb-[14px] font-[family-name:var(--font-fraunces)] text-[22px] font-semibold leading-[1.225] text-[#1e2621] sm:mb-[16px] sm:text-[30px] lg:col-[1/4] lg:row-[1/2] lg:mb-0 lg:text-[24px] xl:text-[30px] min-[90rem]:text-[35px] 2xl:text-[40px] 2xl:tracking-[-0.01em]"
      style={FRAUNCES_VARIATION_STYLE}
    >
      {ABOUT_COPY.STATEMENT}
    </p>
  );
}

export function AboutTeamCollage() {
  return (
    <section
      aria-label={ABOUT_COPY.COLLAGE_ARIA}
      className="mx-auto w-full max-w-[1536px] px-4 py-[56px] sm:px-6 md:py-[80px] xl:px-10 xl:py-[120px] 2xl:px-0"
    >
      <div id={ABOUT_IDS.COLLAGE} className={COLLAGE_GRID_CLASSES}>
        <CollageStatement />
        {ABOUT_COLLAGE_PHOTOS.map((photo) => (
          <CollagePhoto key={photo.slot} {...photo} />
        ))}
      </div>
    </section>
  );
}
