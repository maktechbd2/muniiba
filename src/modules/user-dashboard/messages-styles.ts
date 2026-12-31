import { ENTER_ANIMATION_CLASSES, FOCUS_RING_CLASSES, INTER_CLASSES } from "./styles";

export const JAKARTA_CLASSES = "font-[family-name:var(--font-jakarta)]";

export const MESSAGES_PAGE_CLASSES = `${ENTER_ANIMATION_CLASSES} -mx-4 -mt-6 -mb-10 flex h-[calc(100dvh-4.5rem)] min-h-[520px] overflow-hidden bg-white sm:-mx-6 sm:-mt-8 lg:mx-0 lg:mt-0 lg:mb-0 xl:h-[calc(100dvh-5rem)]`;

export const MESSAGES_LIST_CLASSES =
  "flex h-full w-full shrink-0 flex-col border-[#e2e8f0] bg-white lg:w-[320px] lg:border-r";

export const MESSAGES_SCROLLBAR_CLASSES = "messages-scrollbar";

export const MESSAGES_THREAD_CLASSES =
  "relative flex h-full min-w-0 flex-1 flex-col bg-[#f8fafc]";

export const MESSAGES_SEARCH_CLASSES = `${JAKARTA_CLASSES} ${FOCUS_RING_CLASSES} h-[42px] w-full rounded-[11px] border border-[#e8e6e2] bg-white pr-3 pl-10 text-[14px] leading-[normal] text-[#121212] placeholder:text-[#12121280]`;

export const MESSAGES_ROW_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} flex w-full cursor-pointer items-center gap-3 border-b border-[#f8fafc] px-4 py-[14px] text-left transition-colors duration-200 hover:bg-[#f8fafc]`;

export const MESSAGES_ROW_ACTIVE_CLASSES = `${MESSAGES_ROW_CLASSES} bg-[#ebf5ff] hover:bg-[#ebf5ff]`;

export const MESSAGES_COMPOSER_INPUT_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} h-[42px] w-full rounded-full border border-[#e2e8f0] bg-[#f4f6f9] px-4 text-[14px] leading-[normal] text-[#1a2240] placeholder:text-[#1a224080]`;

export const MESSAGES_ICON_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[12px] transition-colors duration-200 hover:bg-[#f4f6f9]`;

export const MESSAGES_SEND_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#e2e8f0] text-[16px] leading-6 text-[#94a3b8] transition-colors duration-200 enabled:bg-[#9d192e] enabled:text-white enabled:hover:bg-[#861526] disabled:cursor-not-allowed`;

export const MESSAGES_BACK_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-[#1a2240] lg:hidden`;

export const INCOMING_BUBBLE_CLASSES =
  "rounded-[16px] rounded-bl-[4px] bg-white px-4 py-[10px] text-[14px] leading-[22.75px] text-[#1a2240] shadow-[0px_1px_1px_#0000000f]";

export const OUTGOING_BUBBLE_CLASSES =
  "rounded-[16px] rounded-br-[4px] bg-[#9d192e] px-4 py-[10px] text-[14px] leading-[22.75px] text-white shadow-[0px_1px_1px_#0000000f]";
