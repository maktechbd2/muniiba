"use client";

import { X } from "lucide-react";
import { PRODUCT_SECTION_COPY } from "@/modules/landing/constants";

export interface FavouritesBagToastProps {
  readonly itemTitle: string | null;
  readonly onDismiss: () => void;
}

export function FavouritesBagToast({
  itemTitle,
  onDismiss,
}: FavouritesBagToastProps) {
  if (!itemTitle) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-[8px] bg-[#2f3d33] px-4 py-3 text-[#f3efe4] shadow-lg animate-in fade-in slide-in-from-bottom-3 duration-200"
    >
      <span className="font-[family-name:var(--font-manrope)] text-[14px] font-medium">
        {PRODUCT_SECTION_COPY.BAG_TOAST_PREFIX} {itemTitle}{" "}
        {PRODUCT_SECTION_COPY.BAG_TOAST_SUFFIX}
      </span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={PRODUCT_SECTION_COPY.DISMISS_TOAST_ARIA}
        className="cursor-pointer rounded p-1 text-[#f3efe4]/80 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
