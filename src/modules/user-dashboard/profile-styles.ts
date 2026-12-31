import { JAKARTA_CLASSES } from "./messages-styles";
import {
  ENTER_ANIMATION_CLASSES,
  FOCUS_RING_CLASSES,
  INTER_CLASSES,
} from "./styles";

export const PROFILE_CARD_CLASSES = `${ENTER_ANIMATION_CLASSES} rounded-[18px] border border-[#e8e6e2] bg-white p-5`;

export const PROFILE_TITLE_CLASSES = `${INTER_CLASSES} text-[24px] leading-[normal] font-medium text-[#121212]`;

export const PROFILE_SUBTITLE_CLASSES = `${INTER_CLASSES} pt-1 text-[16px] leading-[normal] text-[#6f6f76]`;

export const PROFILE_LABEL_CLASSES = `${INTER_CLASSES} text-[14px] leading-[normal] text-[#121212]`;

export const PROFILE_INPUT_CLASSES = `${JAKARTA_CLASSES} ${FOCUS_RING_CLASSES} h-[42px] w-full rounded-[10px] border border-[#e8e6e2] bg-white px-3 text-[14px] leading-[15px] font-medium text-[#121212] placeholder:text-[#696969]`;

export const PROFILE_PASSWORD_CLASSES = `${PROFILE_INPUT_CLASSES} font-bold placeholder:text-[#12121280]`;

export const PROFILE_DISABLED_INPUT_CLASSES = `${JAKARTA_CLASSES} ${FOCUS_RING_CLASSES} h-[42px] w-full cursor-not-allowed rounded-[10px] border border-[#e8e6e2] bg-[#f4f4f2] px-3 text-[14px] leading-[15px] font-bold text-[#999]`;

export const PROFILE_BIO_CLASSES = `${JAKARTA_CLASSES} ${FOCUS_RING_CLASSES} min-h-[91px] w-full resize-none rounded-[10px] border border-[#e8e6e2] bg-white px-3 py-[7px] text-[14px] leading-[15px] font-medium text-[#121212] placeholder:text-[#696969]`;

export const PROFILE_ERROR_CLASSES = `${INTER_CLASSES} text-[12px] leading-[16px] text-[#a54337]`;

export const PROFILE_BUTTON_CLASSES = `${JAKARTA_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-10 cursor-pointer items-center justify-center rounded-[10px] bg-[#5e7563] px-[15px] text-[12px] leading-[18px] font-bold text-white transition duration-200 hover:bg-[#546858] motion-safe:active:scale-[0.97]`;

export const PROFILE_AVATAR_CLASSES = `${INTER_CLASSES} flex size-[72px] items-center justify-center rounded-full bg-[#d5dbd3] text-[22px] leading-[22px] font-semibold tracking-[-0.22px] text-[#1e231f]`;

export const PROFILE_PREVIEW_CLASSES = `${ENTER_ANIMATION_CLASSES} flex w-full flex-col items-center gap-[15px] rounded-[16px] border border-[#e4e4df] bg-white px-[29px] py-[33px] shadow-[0px_1px_1.5px_#00000008] xl:mt-14 xl:min-h-[554px] xl:w-[342px] xl:shrink-0`;

export const PROFILE_FOLLOW_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-10 min-w-[92px] cursor-pointer items-center justify-center rounded-[10px] bg-[#546858] px-6 text-[13.5px] leading-[13.5px] font-semibold text-white transition duration-200 hover:bg-[#46584a] motion-safe:active:scale-[0.97]`;
