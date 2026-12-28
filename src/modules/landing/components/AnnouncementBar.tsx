import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import { ANNOUNCEMENT_COPY, LANDING_ROUTES } from "../constants";

export function AnnouncementBar() {
  return (
    <div
      className="w-full bg-[#2f3d33] px-4 py-[10px]"
      data-node-id="9:32"
    >
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center justify-center gap-x-[8px] gap-y-1 text-center">
        <div className="flex items-center gap-[8px]">
          <Tag
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-[15px] shrink-0 text-[#eff1ef] sm:size-[18px]"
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
          className="group inline-flex cursor-pointer items-center gap-[4px] font-[family-name:var(--font-manrope)] text-[13px] font-medium leading-[1.5] text-[#f3efe4] transition-opacity duration-200 hover:opacity-90 sm:text-[14px]"
        >
          <span>{ANNOUNCEMENT_COPY.CTA}</span>
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-[16px] shrink-0 transition-transform duration-200 group-hover:translate-x-1 sm:size-[18px] md:size-[20px]"
          />
        </Link>
      </div>
    </div>
  );
}
