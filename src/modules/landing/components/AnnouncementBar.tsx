import Image from "next/image";
import Link from "next/link";
import {
  ANNOUNCEMENT_COPY,
  LANDING_ASSETS,
  LANDING_ICON_SIZES,
  LANDING_ROUTES,
} from "../constants";

export function AnnouncementBar() {
  return (
    <div
      className="w-full bg-[#2f3d33] px-4 py-[10px]"
      data-node-id="9:32"
    >
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center justify-center gap-x-[8px] gap-y-1 text-center">
        <div className="flex items-center gap-[8px]">
          <Image
            src={LANDING_ASSETS.ANNOUNCEMENT_SPARKLES}
            alt=""
            aria-hidden="true"
            width={LANDING_ICON_SIZES.SM}
            height={LANDING_ICON_SIZES.SM}
            unoptimized
            className="size-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-inter)] text-[13px] font-normal leading-normal text-[#eff1ef] sm:text-[14px]">
            {ANNOUNCEMENT_COPY.MESSAGE}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="hidden h-[23px] w-px bg-[#93a396]/60 sm:inline-block"
        />

        <Link
          href={LANDING_ROUTES.SELL}
          className="group inline-flex items-center gap-[4px] font-[family-name:var(--font-manrope)] text-[13px] font-medium leading-[1.5] text-[#f3efe4] transition-opacity duration-200 hover:opacity-90 sm:text-[14px]"
        >
          <span>{ANNOUNCEMENT_COPY.CTA}</span>
          <Image
            src={LANDING_ASSETS.ANNOUNCEMENT_ARROW}
            alt=""
            aria-hidden="true"
            width={LANDING_ICON_SIZES.MD}
            height={LANDING_ICON_SIZES.MD}
            unoptimized
            className="size-[20px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>
  );
}
