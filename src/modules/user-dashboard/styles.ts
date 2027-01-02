import type { DashboardOrderStatus, ListingCondition } from "./types";

export const FRAUNCES_CLASSES =
  "font-[family-name:var(--font-fraunces)] font-semibold leading-[normal] [font-variation-settings:'SOFT'_0,'WONK'_1]";

export const INTER_CLASSES = "font-[family-name:var(--font-inter)]";

export const ROBOTO_CLASSES = "font-[family-name:var(--font-roboto)]";

export const POPPINS_CLASSES = "font-[family-name:var(--font-poppins)]";

export const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]";

export const SIDEBAR_FOCUS_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#f3efe4]";

export const ICON_CLASSES = "size-[18px] shrink-0 sm:size-5";

export const ENTER_ANIMATION_CLASSES =
  "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-300";

export const NAV_ICON_CLASSES = "size-[clamp(16px,2.6dvh,20px)] shrink-0";

export const NAV_HEADING_CLASSES =
  "shrink-0 pr-[18px] pl-[10px] text-[clamp(13px,1.8dvh,14px)] font-normal leading-[1.45] text-[#bababa]";

export const NAV_ITEM_BASE_CLASSES = `${INTER_CLASSES} ${SIDEBAR_FOCUS_CLASSES} flex h-full w-full cursor-pointer items-center text-[clamp(13px,2.2dvh,16px)] font-medium leading-none whitespace-nowrap transition-colors duration-200`;

export const NAV_ITEM_ACTIVE_CLASSES = `${NAV_ITEM_BASE_CLASSES} gap-[10px] rounded-[8px] border-l-4 border-[#93a396] bg-[#5a705f] pr-2 pl-3 text-[#f3efe4]`;

export const NAV_ITEM_IDLE_CLASSES = `${NAV_ITEM_BASE_CLASSES} gap-[11px] rounded-[9px] px-[10px] text-[#a6a6aa] hover:bg-[#34483a] hover:text-[#f3efe4]`;

export const BUTTON_BASE_CLASSES = `${FOCUS_RING_CLASSES} inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-[9px] border px-[15px] text-[12px] font-bold leading-[18px] whitespace-nowrap transition duration-200 motion-safe:enabled:active:scale-[0.97] disabled:cursor-not-allowed`;

export const PRIMARY_BUTTON_CLASSES = `${BUTTON_BASE_CLASSES} border-[#5e7563] bg-[#2f3d33] text-[#fefdfc] enabled:hover:bg-[#465c4b] disabled:border-[#eff1ef] disabled:bg-[#eff1ef] disabled:text-[#93a396]`;

export const SECONDARY_BUTTON_CLASSES = `${BUTTON_BASE_CLASSES} border-[#5e7563] bg-[#eff1ef] text-[#566c5b] hover:bg-[#e2e5df]`;

export const CANCEL_DIALOG_CLASSES =
  "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[484px] flex-col gap-[14px] overflow-y-auto rounded-[18px] bg-white p-5 text-[#3a3d3b] shadow-[0px_12px_32px_-8px_#00000024,0px_2px_6px_-1px_#0000000f] outline-none motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-200 sm:p-6";

export const CANCEL_DIALOG_CLOSE_CLASSES = `${FOCUS_RING_CLASSES} flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[#e3e4e2] bg-white text-[#272a28] transition-colors duration-200 hover:bg-[#f3f4f2] sm:size-[38px]`;

const CANCEL_DIALOG_BUTTON_CLASSES = `${INTER_CLASSES} ${FOCUS_RING_CLASSES} inline-flex h-9 cursor-pointer items-center justify-center rounded-[10px] border text-[13.5px] font-semibold leading-none whitespace-nowrap transition duration-200 motion-safe:active:scale-[0.97]`;

export const KEEP_ORDER_BUTTON_CLASSES = `${CANCEL_DIALOG_BUTTON_CLASSES} border-[#e2e3e1] bg-white px-4 text-[#1d201e] hover:bg-[#f3f4f2]`;

export const CONFIRM_CANCEL_BUTTON_CLASSES = `${CANCEL_DIALOG_BUTTON_CLASSES} border-transparent bg-[#a54337] px-[18px] text-white hover:bg-[#8f382d]`;

export const STATUS_BADGE_CLASSES: Readonly<
  Record<DashboardOrderStatus, string>
> = {
  paid: "bg-[#fff1d8] text-[#8b6422]",
  shipped: "bg-[#eaffd8] text-[#367400]",
  cancelled: "bg-[#ffefef] text-[#ba0404]",
  completed: "bg-[#eff1ef] text-[#566c5b]",
};

export const DETAILS_BADGE_CLASSES: Readonly<
  Record<DashboardOrderStatus, string>
> = {
  ...STATUS_BADGE_CLASSES,
  paid: "bg-[#ffedd4] text-[#c53a00]",
};

export const DETAILS_TITLE_CLASSES = `${INTER_CLASSES} text-[22px] leading-[1.18] font-semibold tracking-[-0.025em] wrap-anywhere text-[#161614] sm:text-[28px] sm:leading-[33px]`;

export const DETAILS_BODY_CLASSES = `${ROBOTO_CLASSES} text-[15px] leading-6 text-[#2d3036] sm:text-[16px]`;

export const PRODUCT_ROW_CLASSES =
  "@min-[700px]:grid @min-[700px]:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1.1fr)] @min-[700px]:items-center @min-[700px]:px-2 @min-[1400px]:grid-cols-[minmax(0,240.5fr)_repeat(5,minmax(0,237.5fr))_minmax(0,100fr)] @min-[1400px]:px-4";

export const OVERLAY_CLASSES =
  "fixed inset-0 z-50 bg-[#1e2621]/50 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-200";


export const PRIMARY_LINK_CLASSES = `${PRIMARY_BUTTON_CLASSES} hover:bg-[#465c4b] motion-safe:active:scale-[0.97]`;

export const LIKE_PRICE_CLASSES =
  "font-[family-name:var(--font-fraunces)] text-black [font-variation-settings:'SOFT'_0,'WONK'_1]";

export const LIKE_REMOVE_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} absolute top-2.5 right-2.5 flex size-7 cursor-pointer items-center justify-center rounded-full bg-white text-[#5e7563] transition duration-200 hover:text-[#2f3d33] motion-safe:hover:scale-110 motion-safe:active:scale-90 @min-[260px]:top-[21px] @min-[260px]:right-[21px] @min-[260px]:size-[30px]`;

export const LIKE_BAG_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} absolute inset-x-2.5 bottom-2.5 flex cursor-pointer items-center justify-center gap-1.5 rounded-[4px] bg-[#fefdfc] px-2 py-1.5 text-[13px] font-medium leading-[1.5] whitespace-nowrap text-[#1e2621] transition duration-300 ease-out hover:bg-[#5e7563] hover:text-white motion-safe:active:scale-[0.98] @min-[260px]:inset-x-4 @min-[260px]:bottom-4 @min-[260px]:gap-[10px] @min-[260px]:px-4 @min-[260px]:py-2 @min-[260px]:text-[16px] [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-has-[:focus-visible]:translate-y-0 [@media(hover:hover)]:group-has-[:focus-visible]:opacity-100`;

export const SELLER_NAME_CLASSES =
  "font-[family-name:var(--font-fraunces)] font-normal [font-variation-settings:'SOFT'_0,'WONK'_1]";

const SELLER_ACTION_CLASSES = "min-w-0 flex-1 px-2";

export const SELLER_FOLLOWING_BUTTON_CLASSES = `${SECONDARY_BUTTON_CLASSES} ${SELLER_ACTION_CLASSES}`;

export const SELLER_FOLLOW_BUTTON_CLASSES = `${PRIMARY_BUTTON_CLASSES} ${SELLER_ACTION_CLASSES}`;

export const SELLER_SHOP_LINK_CLASSES = `${BUTTON_BASE_CLASSES} ${SELLER_ACTION_CLASSES} border-transparent text-[#566c5b] hover:bg-[#eff1ef]`;

export const REVIEW_PANEL_CLASSES = `${ENTER_ANIMATION_CLASSES} min-w-0 rounded-[14px] border border-[#e5e5e5] bg-white p-4 sm:p-6`;

export const REVIEW_STAR_FILLED_CLASSES = "fill-[#fdc700] text-[#fdc700]";

export const REVIEW_STAR_EMPTY_CLASSES = "text-[#d4d4d4]";

const REVIEW_ACTION_CLASSES = `${INTER_CLASSES} inline-flex items-center justify-center rounded-[8px] px-3.5 py-1.5 text-[14px] leading-[1.5] font-medium whitespace-nowrap text-white shadow-[0px_1px_2px_#0000000d] sm:px-4 sm:py-2 sm:text-[16px]`;

export const REVIEW_STATUS_CLASSES = `${REVIEW_ACTION_CLASSES} bg-[#5e7563]`;

export const REVIEW_DELETE_BUTTON_CLASSES = `${REVIEW_ACTION_CLASSES} ${FOCUS_RING_CLASSES} cursor-pointer bg-[#222423] transition duration-200 hover:bg-[#3d403e] motion-safe:active:scale-[0.97]`;

export const LISTING_CONDITION_CLASSES: Readonly<
  Record<ListingCondition, string>
> = {
  brandNew: "bg-[#15803d]",
  likeNew: "bg-[#b45309]",
  usedExcellent: "bg-[#dc2626]",
  usedGood: "bg-[#2563eb]",
  usedFair: "bg-[#5600bf]",
};

const LISTING_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} inline-flex min-w-0 flex-1 cursor-pointer items-center justify-center rounded-[8px] px-2 py-1.5 text-[16px] leading-[28px] font-medium whitespace-nowrap transition duration-200 motion-safe:active:scale-[0.97] @min-[300px]:py-2 @min-[300px]:text-[20px] @min-[300px]:leading-[32px]`;

export const LISTING_EDIT_BUTTON_CLASSES = `${LISTING_BUTTON_CLASSES} bg-[#5e7563] text-[#fefdfc] hover:bg-[#4e6353]`;

export const LISTING_DELETE_BUTTON_CLASSES = `${LISTING_BUTTON_CLASSES} bg-[#2f3d33] text-[#f3efe4] hover:bg-[#465c4b]`;

export const LISTING_FILTER_CLASSES = `${FOCUS_RING_CLASSES} h-10 w-full cursor-pointer appearance-none rounded-[4px] border border-[#00000033] bg-white pr-9 pl-[10px] text-[14px] text-[#697076] transition-colors hover:border-[#5e7563]`;

export const FORM_INPUT_CLASSES = `${FOCUS_RING_CLASSES} h-10 w-full rounded-[8px] border border-[#d5d8d3] bg-white px-3 text-[14px] text-[#1d201e] aria-invalid:border-[#a54337]`;

export const FORM_SAVE_BUTTON_CLASSES = `${CANCEL_DIALOG_BUTTON_CLASSES} border-transparent bg-[#2f3d33] px-[18px] text-white hover:bg-[#465c4b]`;

export const WIZARD_NEXT_BUTTON_CLASSES = `${BUTTON_BASE_CLASSES} ml-auto border-transparent bg-[#5e7563] px-[14px] text-white hover:bg-[#4e6353]`;

export const WIZARD_BACK_BUTTON_CLASSES = `${BUTTON_BASE_CLASSES} border-[#e2e5df] bg-white px-[14px] text-[#1e2621] hover:bg-[#f7f8f5]`;

export const WIZARD_INPUT_CLASSES = `${FOCUS_RING_CLASSES} block h-10 w-full min-w-0 rounded-[8px] border border-[#e2e5df] bg-white px-[11px] text-[14px] leading-[18px] text-[#1e2621] transition-colors placeholder:text-[#6f776f] hover:border-[#aab4ac] aria-invalid:border-[#a54337] sm:text-[13px]`;

export const WIZARD_LABEL_CLASSES =
  "min-h-[22px] text-[14px] leading-[1.5] font-medium text-[#1e2621]";

export const WIZARD_HINT_CLASSES = "text-[11px] leading-[14px] text-[#6a726a]";

export const WIZARD_ERROR_CLASSES = "text-[12px] leading-[16px] text-[#a54337]";

export const WIZARD_ASIDE_CLASSES =
  "flex min-w-0 flex-col rounded-[11px] bg-[#f3efe4] p-4 text-[#1e2621] sm:p-5";

export const WIZARD_ASIDE_TITLE_CLASSES = `${SELLER_NAME_CLASSES} text-[15px] leading-[21px] sm:text-[14px]`;

export const DROPZONE_CLASSES =
  "flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[12px] border border-dashed border-[#aab4ac] bg-[#f7f8f5] px-4 text-center transition-colors duration-200 hover:border-[#5e7563] hover:bg-[#eff1ef] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#5e7563] data-dragging:border-[#5e7563] data-dragging:bg-[#e2e5df]";

export const CATEGORY_OPTION_CLASSES =
  "flex min-h-12 cursor-pointer items-center gap-[9px] rounded-[9px] border border-[#e2e5df] px-3 py-2 text-[14px] leading-[21px] text-[#1e2621] transition-colors duration-200 hover:border-[#aab4ac] hover:bg-[#f7f8f5] has-checked:border-[#5e7563] has-checked:bg-[#eff1ef] has-checked:font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#5e7563] sm:min-h-[58px] sm:px-[14px]";

export const PHOTO_REMOVE_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} absolute top-2 right-2 flex size-7 cursor-pointer items-center justify-center rounded-full bg-white text-[#1e2621] shadow-sm transition duration-200 hover:text-[#a54337] motion-safe:hover:scale-110`;

export const PHOTO_COVER_BUTTON_CLASSES = `${FOCUS_RING_CLASSES} absolute bottom-2 left-2 cursor-pointer rounded-[6px] bg-white px-2 py-1 text-[11px] leading-[16px] font-bold whitespace-nowrap text-[#1e2621] shadow-sm transition-colors duration-200 hover:bg-[#5e7563] hover:text-white`;
