import type { AccentTone } from "./types";

export const PAGE_CONTAINER_CLASSES =
  "mx-auto w-full max-w-[1536px] px-4 sm:px-6 xl:px-10 2xl:px-0";

export const CARD_TITLE_CLASSES =
  "font-[family-name:var(--font-fraunces)] text-[22px] font-semibold leading-[1.25] text-[#0a1b13] 2xl:text-[24px]";

/** Figma draws the step numbers in a Times-style serif, not in Fraunces. */
export const STEP_NUMBER_CLASSES =
  "font-[family-name:'Times_New_Roman','Liberation_Serif',serif] leading-none";

export const ACCENT_TEXT_CLASSES: Readonly<Record<AccentTone, string>> = {
  forest: "text-[#0a1b13]",
  bronze: "text-[#7d5637]",
};
