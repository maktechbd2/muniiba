import {
  ENTER_ANIMATION_CLASSES,
  FOCUS_RING_CLASSES,
  INTER_CLASSES,
  POPPINS_CLASSES,
  ROBOTO_CLASSES,
} from "./styles";
import type { PromoStatus } from "./promo-data";

export { INTER_CLASSES, POPPINS_CLASSES, ROBOTO_CLASSES };

export const PROMO_HEADING_CLASSES = `${INTER_CLASSES} text-[28px] leading-[32px] font-semibold text-[#101828] outline-none sm:text-[36px]`;

export const PROMO_FORM_HEADING_CLASSES = `${POPPINS_CLASSES} text-[28px] leading-[normal] font-semibold text-[#050609] outline-none sm:text-[36px]`;

export const PROMO_SUBTITLE_CLASSES = `${INTER_CLASSES} text-[14px] leading-[20px] text-[#4a5565]`;

export const PROMO_CREATE_BUTTON_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#5e7563] px-4 text-[16px] leading-6 font-medium whitespace-nowrap text-white shadow-[0px_1px_1.5px_#0000001a,0px_1px_1px_#0000001a] transition duration-200 hover:bg-[#546858] motion-safe:active:scale-[0.97] sm:w-[202px]`;

export const PROMO_FILTER_BASE_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} h-[42px] w-full cursor-pointer appearance-none rounded-[10px] border border-[#d1d5dc] bg-white text-[12px] leading-4 font-medium text-black capitalize`;

export const PROMO_STATUS_FILTER_CLASSES = `${PROMO_FILTER_BASE_CLASSES} pr-8 pl-9 sm:w-[136px]`;

export const PROMO_TYPE_FILTER_CLASSES = `${PROMO_FILTER_BASE_CLASSES} pr-8 pl-3 sm:w-[149px]`;

export const PROMO_CARD_CLASSES = `${ENTER_ANIMATION_CLASSES} overflow-hidden rounded-[12px] bg-white`;

export const PROMO_ROW_CLASSES =
  "@min-[1000px]:grid @min-[1000px]:grid-cols-[repeat(8,minmax(0,1fr))_minmax(0,100px)] @min-[1000px]:items-center @min-[1000px]:px-4";

export const PROMO_CELL_CLASSES =
  "flex min-w-0 items-center justify-between gap-4 text-right before:text-[#616874] before:content-[attr(data-label)] @min-[1000px]:block @min-[1000px]:px-2.5 @min-[1000px]:py-6 @min-[1000px]:text-left @min-[1000px]:before:content-none";

export const PROMO_BADGE_CLASSES: Readonly<Record<PromoStatus, string>> = {
  active: "bg-[#e5ffe4] text-[#058600]",
  disabled: "bg-[#dadada] text-[#1f1f1f]",
  expired: "bg-[#ffdbdb] text-[#e00000]",
};

export const PROMO_MENU_TRIGGER_CLASSES = `${FOCUS_RING_CLASSES} inline-flex size-9 cursor-pointer items-center justify-center rounded-[8px] transition-colors hover:bg-[#f0f1f0] data-[state=open]:bg-[#e8eae8]`;

export const PROMO_MENU_CLASSES =
  "z-40 flex w-[148px] max-w-[calc(100vw-24px)] flex-col rounded-[16px] border border-[#ededf1] bg-white p-[11px] shadow-[0px_10px_25px_-5px_#00000014,0px_8px_10px_-6px_#0000000a] outline-none motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-150";

export const PROMO_MENU_ITEM_CLASSES = `${INTER_CLASSES} flex cursor-pointer items-center rounded-[8px] px-3 py-2 text-[14px] leading-5 text-[#374151] outline-none data-highlighted:bg-[#eff1ef]`;

export const PROMO_OVERLAY_CLASSES =
  "fixed inset-0 z-50 bg-[#040404cc] motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-200";

export const PROMO_DIALOG_CLASSES =
  "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[600px] flex-col overflow-hidden rounded-[4px] bg-white text-[#050609] shadow-[0px_25px_50px_-12px_#00000040] outline-none motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-200";

export const PROMO_DIALOG_SCROLL_CLASSES =
  "flex max-h-[calc(100dvh-32px)] w-full flex-col overflow-y-auto px-4 py-5 [scrollbar-width:none] sm:px-[27px] sm:py-7 [&::-webkit-scrollbar]:hidden";

export const PROMO_DETAILS_NAME_CLASSES = "mt-3 flex flex-col gap-1";

export const PROMO_DETAILS_ROWS_CLASSES =
  "mt-3 flex w-full max-w-[343px] flex-col gap-3";

export const PROMO_DETAILS_ROW_CLASSES = `${POPPINS_CLASSES} flex w-full items-start justify-between gap-4 text-[14px] leading-[normal] text-[#252628]`;

export const PROMO_DETAILS_VALUE_CLASSES = "text-right font-medium text-[#101010]";

export const PROMO_DETAILS_VALUE_MUTED_CLASSES = "text-right font-medium";

export const PROMO_DETAILS_LISTING_CLASSES = `${POPPINS_CLASSES} mt-3 text-[14px] leading-[normal] text-[#252628]`;

export const PROMO_DETAILS_CHIPS_CLASSES = "mt-2 flex flex-wrap gap-1.5";

export const PROMO_DETAILS_STATUS_CLASSES = "mt-6 flex flex-col gap-3.5";

export const PROMO_DETAILS_STATUS_BUTTON_CLASSES = `${POPPINS_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-8 cursor-pointer items-center justify-center rounded-[2px] border px-[17px] text-[16px] leading-[normal] capitalize shadow-[0px_2px_9.7px_0px_#0000001a]`;

export const PROMO_DETAILS_ACTIVE_LABEL_CLASSES = "w-[75px] text-center";

export const PROMO_DETAILS_STATUS_WIDTH_CLASSES = {
  active: "w-[109px]",
  disabled: "w-[104px]",
  expired: "w-[80px]",
} as const;

export const PROMO_FORM_LABEL_CLASSES = `${INTER_CLASSES} text-[14px] leading-5 font-medium text-[#364153]`;

export const PROMO_FORM_FIELD_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} h-[42px] w-full rounded-[10px] border border-[#d1d5dc] bg-white px-4 text-[16px] leading-[normal] text-[#0a0a0a]`;

export const PROMO_FORM_SELECT_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} h-[41px] w-full cursor-pointer appearance-none rounded-[10px] border border-[#d1d5dc] bg-white pr-10 pl-3 text-[14px] leading-5 font-medium text-[#1c1d1d]`;

export const PROMO_FORM_DATE_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} flex h-[42px] w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#d1d5dc] bg-white px-[17px] py-[9px] text-[16px] leading-6 font-medium text-[#1e1f20]`;

export const PROMO_TYPE_ACTIVE_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-[52px] flex-1 cursor-pointer items-center justify-center rounded-[10px] border-2 border-[#5e7563] bg-[#eff1ef] text-[16px] leading-6 font-medium text-[#5e7563]`;

export const PROMO_TYPE_IDLE_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-[52px] flex-1 cursor-pointer items-center justify-center rounded-[10px] border-2 border-[#d1d5dc] bg-transparent text-[16px] leading-6 font-medium text-[#364153]`;

export const PROMO_BACK_LINK_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} inline-flex w-fit cursor-pointer items-center gap-2 self-start text-[14px] leading-5 font-medium text-[#5e7563]`;

export const PROMO_CHIP_CLASSES = `${INTER_CLASSES} inline-flex items-center gap-2.5 rounded-full bg-[#ebecf0] px-2.5 py-[5px] text-[14px] leading-5 font-medium text-[#323f64]`;

export const PROMO_SAVE_BUTTON_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-[42px] w-[112px] cursor-pointer items-center justify-center rounded-[10px] bg-[#5e7563] text-[14px] font-medium text-white transition duration-200 hover:bg-[#546858] motion-safe:active:scale-[0.97]`;
