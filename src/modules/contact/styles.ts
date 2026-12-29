export const PAGE_CONTAINER_CLASSES =
  "mx-auto w-full max-w-[1536px] px-4 sm:px-6 xl:px-10 2xl:px-0";

export const SERIF_CLASSES =
  "font-[family-name:var(--font-fraunces-optical)] font-semibold [font-variation-settings:'SOFT'_0,'WONK'_1]";

export const JAKARTA_CLASSES = "font-[family-name:var(--font-jakarta)]";

export const EYEBROW_CLASSES = `${JAKARTA_CLASSES} text-[11px] leading-[14px] tracking-[0.05em] uppercase`;

/** Lighter than Figma's #88837b so 11px text reaches 4.5:1. */
export const DARK_EYEBROW_CLASSES = `${EYEBROW_CLASSES} text-[#9a958c]`;

export const BODY_SIZE_CLASSES =
  "text-[16px] leading-[1.6] sm:text-[18px] min-[90rem]:text-[20px]";

export const FORM_INTRO_CLASSES = `${JAKARTA_CLASSES} text-[15px] leading-[24px] text-pretty text-[#444748]`;

export const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]";

export const DARK_FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a9c0ae]";

export const INPUT_SURFACE_CLASSES =
  "block w-full cursor-text rounded-[12px] bg-[#f5f3f0] pr-[16px] text-[16px] leading-[22px] text-[#1b1c1a] outline-none placeholder:text-[#6a6e6e] focus-visible:ring-2 focus-visible:ring-[#5e7563] aria-invalid:ring-2 aria-invalid:ring-[#b42318]";
