import {
  ENTER_ANIMATION_CLASSES,
  FOCUS_RING_CLASSES,
  FRAUNCES_CLASSES,
  INTER_CLASSES,
  POPPINS_CLASSES,
} from "./styles";
import type { DisputeStatus } from "./returns-data";

export const MANROPE_CLASSES = "font-[family-name:var(--font-manrope)]";
export const PLEX_CLASSES = "font-[family-name:var(--font-plex)]";
export const ROBOTO_CLASSES = "font-[family-name:var(--font-roboto)]";
export const PUBLIC_SANS_CLASSES = "font-[family-name:var(--font-public-sans)]";

export const RETURNS_HEADING_CLASSES = `${FRAUNCES_CLASSES} text-[24px] leading-[normal] text-[#050609] outline-none sm:text-[28px]`;

export const RETURNS_TAB_ACTIVE_CLASSES = `${MANROPE_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-[34.5px] cursor-pointer items-center justify-center bg-[#2f3d33] px-[13px] text-[16px] leading-[1.5] font-medium text-white`;

export const RETURNS_TAB_IDLE_CLASSES = `${MANROPE_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-[34.5px] cursor-pointer items-center justify-center px-[13px] text-[16px] leading-[1.5] font-medium text-[#6f776f] transition-colors hover:bg-[#eff1ef]`;

export const RETURNS_MY_TAB_RADIUS_CLASSES = "rounded-[4px]";

export const RETURNS_CUSTOMER_TAB_RADIUS_CLASSES = "rounded-[8px]";

export const RETURNS_TOOLBAR_CONTROL_HEIGHT_CLASSES = "h-11";

export const RETURNS_FILTER_CLASSES = `${PLEX_CLASSES} ${FOCUS_RING_CLASSES} ${RETURNS_TOOLBAR_CONTROL_HEIGHT_CLASSES} cursor-pointer appearance-none rounded-[8px] border border-[#e5e7eb] bg-white py-0 pr-9 pl-[13px] text-[14px] leading-5 text-[#1b1d0e]`;

export const RETURNS_NEW_BUTTON_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} ${RETURNS_TOOLBAR_CONTROL_HEIGHT_CLASSES} inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-[8px] bg-[#5e7563] px-5 text-[14px] font-medium text-white transition duration-200 hover:bg-[#546858] motion-safe:active:scale-[0.97] sm:w-[154px]`;

export const RETURNS_CARD_CLASSES = `${ENTER_ANIMATION_CLASSES} overflow-hidden rounded-[16px] border border-[#f3f4f6] bg-white shadow-[0px_1px_2px_0px_#0000000d]`;

export const RETURNS_ROW_CLASSES =
  "@min-[960px]:grid @min-[960px]:grid-cols-[minmax(0,120fr)_minmax(0,180fr)_minmax(0,180fr)_minmax(0,180fr)_minmax(0,180fr)_minmax(0,140fr)_minmax(0,100fr)] @min-[960px]:items-center @min-[960px]:px-4";

export const RETURNS_CELL_CLASSES =
  "flex min-w-0 items-center justify-between gap-4 text-right before:text-[#616874] before:content-[attr(data-label)] @min-[960px]:block @min-[960px]:px-2.5 @min-[960px]:py-6 @min-[960px]:text-left @min-[960px]:before:content-none";

export const RETURNS_BADGE_CLASSES: Readonly<Record<DisputeStatus, string>> = {
  pending: "bg-[#fef5e7] text-[#f59e0b]",
  underReview: "bg-[#e4e8ff] text-[#3f51b5]",
  resolved: "bg-[#dcfce7] text-[#016630]",
  cancelled: "bg-[#ffefef] text-[#ba0404]",
};

export const RETURNS_MENU_TRIGGER_CLASSES = `${FOCUS_RING_CLASSES} inline-flex size-9 cursor-pointer items-center justify-center rounded-[8px] transition-colors hover:bg-[#f0f1f0] data-[state=open]:bg-[#e8eae8]`;

export const RETURNS_MENU_CLASSES =
  "z-40 flex w-[140px] max-w-[calc(100vw-24px)] flex-col rounded-[16px] border border-[#ededf1] bg-white p-[11px] shadow-[0px_10px_25px_-5px_#00000014,0px_8px_10px_-6px_#0000000a] outline-none motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-150";

export const RETURNS_MENU_ITEM_CLASSES = `${MANROPE_CLASSES} flex cursor-pointer items-center rounded-[8px] px-3 py-2 text-[16px] leading-[normal] text-[#374151] outline-none data-highlighted:bg-[#eff1ef] data-disabled:cursor-not-allowed data-disabled:opacity-45`;

export const RETURNS_PAGE_BUTTON_CLASSES = `${POPPINS_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-10 flex-1 cursor-pointer items-center justify-center rounded-[12px] border border-[#5e7563] px-4 text-[16px] font-medium text-[#5e7563] capitalize transition duration-200 enabled:hover:bg-[#eff1ef] motion-safe:enabled:active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none`;

export const RETURNS_CREATE_OVERLAY_CLASSES =
  "fixed inset-0 z-50 bg-[#040404cc] motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-200";

export const RETURNS_DIALOG_CLASSES =
  "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[500px] flex-col overflow-hidden rounded-[8px] bg-[#feffff] text-[#2d3036] outline-none motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-200";

export const RETURNS_DIALOG_SCROLL_CLASSES =
  "flex max-h-[calc(100dvh-32px)] w-full flex-col overflow-y-auto p-4 [scrollbar-width:none] sm:px-[27px] sm:py-[26px] [&::-webkit-scrollbar]:hidden";

export const RETURNS_CREATE_LABEL_CLASSES = `${MANROPE_CLASSES} text-[16px] leading-[normal] font-medium text-[#2d3036]`;

export const RETURNS_CREATE_FIELD_CLASSES = `${MANROPE_CLASSES} ${FOCUS_RING_CLASSES} h-[52px] w-full rounded-[8px] border border-[#2d3036] bg-white px-[13px] py-[14px] text-[16px] leading-[20px] font-medium text-[#2d3036] placeholder:text-[#9ca1aa]`;

export const RETURNS_CREATE_TEXTAREA_CLASSES = `${MANROPE_CLASSES} ${FOCUS_RING_CLASSES} h-[108px] w-full resize-none rounded-[8px] border border-[#2d3036] bg-white px-[13px] py-[14px] text-[16px] leading-[normal] font-medium text-[#2d3036] placeholder:text-[#9ca1aa]`;

export const RETURNS_CREATE_ACTIONS_CLASSES =
  "flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center";

export const RETURNS_CREATE_CANCEL_CLASSES = `${PUBLIC_SANS_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-[35px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-[8px] border border-[#2d3036] px-4 text-[14px] leading-[normal] tracking-[0.012em] text-[#2d3036] uppercase sm:w-auto sm:text-[16px]`;

export const RETURNS_CREATE_SUBMIT_CLASSES = `${PUBLIC_SANS_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-[35px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-[8px] bg-[#5e7563] px-4 text-[14px] leading-[normal] tracking-[0.012em] text-white uppercase sm:w-auto sm:text-[16px]`;

export const RETURNS_DETAILS_CARD_CLASSES =
  "rounded-[12px] border border-[#bbbec5] bg-white";

export const RETURNS_DETAILS_TITLE_CLASSES = `${INTER_CLASSES} text-[24px] leading-[normal] font-medium text-[#2d3036] sm:text-[32px]`;

export const RETURNS_THREAD_INPUT_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} h-[39px] min-w-0 flex-1 rounded-[47px] border border-[#00000036] bg-white px-[18px] text-[16px] leading-[normal] text-[#2d3036] placeholder:text-[#697076]`;

export const RETURNS_SEND_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} inline-flex h-11 w-12 shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-[#5e7563] transition duration-200 hover:bg-[#546858] motion-safe:active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50`;
