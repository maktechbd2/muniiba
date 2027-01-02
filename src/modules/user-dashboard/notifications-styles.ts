import {
  ENTER_ANIMATION_CLASSES,
  FOCUS_RING_CLASSES,
  INTER_CLASSES,
} from "./styles";

export const JAKARTA_CLASSES = "font-[family-name:var(--font-jakarta)]";

export const NOTIFICATIONS_PAGE_CLASSES = "flex flex-col gap-[30px]";

export const NOTIFICATIONS_HEADING_CLASSES = `${INTER_CLASSES} text-[24px] leading-[normal] font-medium text-[#111827] outline-none`;

export const NOTIFICATIONS_SUBTITLE_CLASSES = `${INTER_CLASSES} pt-[7px] text-[16px] leading-[normal] text-[#6b7280]`;

export const NOTIFICATIONS_CARD_CLASSES = `${ENTER_ANIMATION_CLASSES} overflow-hidden rounded-[14px] border border-[#e9e9ec] bg-white`;

export const NOTIFICATIONS_ROW_CLASSES = `${FOCUS_RING_CLASSES} flex w-full cursor-pointer items-start gap-3 border-b border-[#e9e9ec] p-[18px] text-left transition-colors duration-200`;

export const NOTIFICATIONS_ROW_UNREAD_CLASSES = `${NOTIFICATIONS_ROW_CLASSES} bg-[#eff1ef] hover:bg-[#e7ebe7]`;

export const NOTIFICATIONS_ROW_READ_CLASSES = `${NOTIFICATIONS_ROW_CLASSES} bg-white hover:bg-[#f7f7f4]`;

export const NOTIFICATIONS_DOT_WRAP_CLASSES = "flex items-start pt-[15px]";

export const NOTIFICATIONS_DOT_CLASSES =
  "size-[7px] shrink-0 rounded-[3.5px] bg-[#5e7563]";

export const NOTIFICATIONS_ICON_CLASSES =
  "grid size-9 shrink-0 place-items-center rounded-[9px] bg-[#cdd4cf]";

export const NOTIFICATIONS_TITLE_CLASSES = `${JAKARTA_CLASSES} text-[14px] leading-[21px] font-bold text-[#121212]`;

export const NOTIFICATIONS_BODY_CLASSES = `${JAKARTA_CLASSES} py-[5px] text-[12px] leading-[18px] text-[#555]`;

export const NOTIFICATIONS_TIME_CLASSES = `${JAKARTA_CLASSES} text-[10px] leading-[15px] text-[#6d6f78]`;
