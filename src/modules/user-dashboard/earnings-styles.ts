import {
  ENTER_ANIMATION_CLASSES,
  FOCUS_RING_CLASSES,
  POPPINS_CLASSES,
} from "./styles";

export const MANROPE_CLASSES = "font-[family-name:var(--font-manrope)]";

export const PUBLIC_SANS_CLASSES =
  "font-[family-name:var(--font-public-sans)]";

export const EARNINGS_STAT_CLASSES = `${ENTER_ANIMATION_CLASSES} relative flex min-w-0 flex-col rounded-[12px] border border-[#e2e5df] bg-white p-4 transition-shadow duration-200 hover:shadow-[0_6px_20px_rgba(30,38,33,0.08)] sm:p-5`;

export const EARNINGS_STAT_LABEL_CLASSES = `${MANROPE_CLASSES} text-[12px] leading-[16.5px] font-semibold text-[#5c6560]`;

export const EARNINGS_STAT_VALUE_CLASSES =
  "pt-[5px] pb-1 font-[family-name:var(--font-fraunces)] text-[22px] leading-[normal] font-bold text-[#1e2621] tabular-nums [font-variation-settings:'SOFT'_0,'WONK'_1] sm:text-[25px] sm:leading-[37.5px]";

export const EARNINGS_WITHDRAW_BUTTON_CLASSES = `${MANROPE_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-[4px] bg-[#7e9182] px-6 text-[16px] leading-6 font-medium text-white transition duration-200 hover:bg-[#6e8273] motion-safe:active:scale-[0.97] sm:h-auto sm:w-auto sm:px-9 sm:py-2`;

export const EARNINGS_COMMISSION_CARD_CLASSES = `${EARNINGS_STAT_CLASSES} group cursor-pointer`;

export const EARNINGS_INFO_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} absolute -inset-px z-10 cursor-pointer rounded-[12px]`;

export const EARNINGS_INFO_ICON_CLASSES =
  "pointer-events-none absolute top-4 right-4 flex size-6 items-center justify-center rounded-[12px] bg-[#eff1ef] text-[#3f4d44] transition duration-200 group-hover:bg-[#e2e5df] sm:top-5 sm:right-5";

export const EARNINGS_PERIOD_CLASSES = `${PUBLIC_SANS_CLASSES} ${FOCUS_RING_CLASSES} h-8 w-full cursor-pointer appearance-none rounded-[4px] bg-[#f5f6f7] pr-8 pl-2.5 text-[14px] leading-5 text-[#4a5154] sm:w-[123px]`;

export const EARNINGS_HISTORY_ROW_CLASSES =
  "odd:bg-[#fef5e7] even:bg-white";

export const EARNINGS_PAGE_BUTTON_CLASSES = `${MANROPE_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-10 flex-1 cursor-pointer items-center justify-center rounded-[8px] border border-[#d0d0d0] bg-white px-4 text-[14px] font-medium text-[#1e2621] transition duration-200 enabled:hover:bg-[#f7f7f4] motion-safe:enabled:active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none`;

export const EARNINGS_DIALOG_CLASSES =
  "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[600px] flex-col gap-5 overflow-y-auto rounded-[8px] bg-white p-5 text-[#2f3d33] shadow-[0px_12px_32px_-8px_#00000024] outline-none motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-200";

export const EARNINGS_DIALOG_CLOSE_CLASSES = `${FOCUS_RING_CLASSES} flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[12px] bg-[#eff1ef] text-[#2f3d33] transition-colors duration-200 hover:bg-[#e2e5df]`;

export const EARNINGS_AMOUNT_INPUT_CLASSES = `${FOCUS_RING_CLASSES} h-10 w-full rounded-[8px] border border-[#d8d8d2] bg-white px-3.5 text-[14px] text-[#222422] aria-invalid:border-[#a54337]`;

export const EARNINGS_HEADING_CLASSES = `${POPPINS_CLASSES} text-[24px] leading-[normal] font-semibold text-[#050609] outline-none sm:text-[30px] xl:text-[36px]`;
