"use client";

import { ArrowUp } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { PRIVACY_COPY, PRIVACY_ICONS, PRIVACY_IDS } from "../constants";
import { useBackToTop } from "../hooks/useBackToTop";
import { FOCUS_RING_CLASSES } from "../styles";

function UpArrowIcon() {
  return (
    <ArrowUp
      aria-hidden="true"
      strokeWidth={PRIVACY_ICONS.ARROW_STROKE}
      className="-mx-[2px] size-[14px] shrink-0 translate-y-px text-[#5e7563]"
    />
  );
}

/** Padding with a matching negative margin enlarges the touch target. */
export function BackToTopButton() {
  const backToTop = useBackToTop(PRIVACY_IDS.MAIN_CONTENT);

  return (
    <button
      type="button"
      onClick={backToTop}
      className={cn(
        "-my-[10px] flex cursor-pointer items-center gap-[4px] rounded-[2px] py-[10px] text-[14px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-200 hover:text-[#4e6353] motion-reduce:transition-none",
        FOCUS_RING_CLASSES
      )}
    >
      <UpArrowIcon />
      <span>{PRIVACY_COPY.BACK_TO_TOP}</span>
    </button>
  );
}
