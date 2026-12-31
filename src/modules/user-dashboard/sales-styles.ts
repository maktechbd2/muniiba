import {
  ENTER_ANIMATION_CLASSES,
  FOCUS_RING_CLASSES,
  INTER_CLASSES,
  POPPINS_CLASSES,
} from "./styles";
import type { DashboardOrderStatus } from "./types";

export const SALES_BADGE_CLASSES: Readonly<
  Record<DashboardOrderStatus, string>
> = {
  paid: "bg-[#ffedd4] text-[#c53a00]",
  shipped: "bg-[#fedbf3] text-[#ad007b]",
  cancelled: "bg-[#ffefef] text-[#ba0404]",
  completed: "bg-[#dcfce7] text-[#007a33]",
};

export const SALES_STAT_BADGE_CLASSES: Readonly<
  Record<DashboardOrderStatus, string>
> = {
  ...SALES_BADGE_CLASSES,
  shipped: "bg-[#dbeafe] text-[#1447e6]",
};

export const SALES_FILTER_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} h-[42px] w-full cursor-pointer appearance-none rounded-[10px] border border-[#d1d5dc] bg-white pr-9 pl-9 text-[13px] font-medium text-black transition-colors hover:border-[#99a1af] md:w-[140px] md:text-[12px]`;

export const SALES_STAT_CLASSES = `${INTER_CLASSES} ${ENTER_ANIMATION_CLASSES} flex min-w-0 flex-col gap-2 rounded-[14px] border border-[#e5e5e5] bg-white p-3 transition-shadow min-[375px]:p-4 duration-200 hover:shadow-[0_6px_20px_rgba(30,38,33,0.08)] @min-[1000px]:min-h-[148px] @min-[1000px]:p-5 @min-[1300px]:p-6`;

export const SALES_ROW_CLASSES =
  "@min-[960px]:grid @min-[960px]:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_minmax(0,1.9fr)_minmax(0,0.6fr)_minmax(0,0.8fr)_minmax(0,1.1fr)_minmax(0,1.1fr)_72px] @min-[960px]:items-center @min-[960px]:px-2 @min-[1400px]:grid-cols-[minmax(0,187fr)_repeat(5,minmax(0,207fr))_minmax(0,207fr)_minmax(0,100fr)] @min-[1400px]:px-4";

export const SALES_CELL_CLASSES =
  "flex min-w-0 items-center justify-between gap-4 text-right before:text-[#616874] before:content-[attr(data-label)] @min-[960px]:block @min-[960px]:px-2.5 @min-[960px]:py-6 @min-[960px]:text-left @min-[960px]:before:content-none";

export const SALES_MENU_TRIGGER_CLASSES = `${FOCUS_RING_CLASSES} inline-flex size-9 cursor-pointer items-center justify-center rounded-[8px] align-middle text-black transition-colors hover:bg-[#f0f1f0] data-[state=open]:bg-[#e8eae8] @min-[960px]:-my-1.5`;

export const SALES_MENU_CLASSES =
  "z-40 flex w-[230px] max-w-[calc(100vw-24px)] flex-col rounded-[16px] border border-[#ededf1] bg-white p-[11px] shadow-[0px_10px_25px_-5px_#00000014,0px_8px_10px_-6px_#0000000a] outline-none motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-150";

export const SALES_MENU_ITEM_CLASSES =
  "flex cursor-pointer items-center justify-between gap-2 rounded-[8px] px-3 py-2 text-[14px] leading-[1.5] font-medium whitespace-nowrap text-[#374151] transition-colors outline-none data-highlighted:bg-[#eff1ef] data-highlighted:text-[#1e2621] data-disabled:cursor-not-allowed data-disabled:opacity-45";

export const SALES_PAGE_BUTTON_CLASSES = `${POPPINS_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-10 flex-1 cursor-pointer items-center justify-center rounded-[12px] border border-[#f59e0b] px-[15px] text-[14px] font-medium text-[#a35a00] transition duration-200 enabled:hover:bg-[#fff7e8] motion-safe:enabled:active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 sm:h-[42px] sm:flex-none sm:text-[16px]`;

export const TRACKING_INPUT_CLASSES = `${FOCUS_RING_CLASSES} h-10 w-full min-w-0 rounded-[8px] border border-[#d8d8d2] bg-white px-3.5 text-[14px] text-[#222422] placeholder:text-[#6f706b] disabled:cursor-not-allowed disabled:bg-[#f5f5f2] aria-invalid:border-[#a54337]`;

export const TRACKING_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#2d4639] px-4 text-[13.5px] leading-none font-medium whitespace-nowrap text-white transition duration-200 enabled:hover:bg-[#3d5a4b] motion-safe:enabled:active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50`;
