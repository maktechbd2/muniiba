import Link from "next/link";
import { X } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, DASHBOARD_ROUTES, LIKES_COPY } from "../constants";
import {
  ENTER_ANIMATION_CLASSES,
  ICON_CLASSES,
  SIDEBAR_FOCUS_CLASSES,
} from "../styles";
import { formatAddedToBagMessage } from "../utils";

interface AddedToBagToastProps {
  readonly title: string | null;
  readonly onDismiss: () => void;
}

function ToastContent({
  title,
  onDismiss,
}: {
  readonly title: string;
  readonly onDismiss: () => void;
}) {
  return (
    <div
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "flex max-w-full items-center gap-3 rounded-[8px] bg-[#2f3d33] px-4 py-3 text-[13px] font-medium text-[#f3efe4] shadow-lg sm:text-[14px]"
      )}
    >
      <span className="min-w-0">{formatAddedToBagMessage(title)}</span>
      <Link
        href={DASHBOARD_ROUTES.CART}
        className={cn(
          SIDEBAR_FOCUS_CLASSES,
          "shrink-0 cursor-pointer font-bold whitespace-nowrap underline underline-offset-4 hover:text-white"
        )}
      >
        {LIKES_COPY.VIEW_BAG_CTA}
      </Link>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={LIKES_COPY.DISMISS_ARIA}
        className={cn(
          SIDEBAR_FOCUS_CLASSES,
          "shrink-0 cursor-pointer rounded-[4px] p-1 transition-colors hover:bg-white/10"
        )}
      >
        <X
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className={ICON_CLASSES}
        />
      </button>
    </div>
  );
}

export function AddedToBagToast({ title, onDismiss }: AddedToBagToastProps) {
  return (
    <div
      role="status"
      className="fixed right-4 bottom-4 left-4 z-50 flex justify-end"
    >
      {title && <ToastContent title={title} onDismiss={onDismiss} />}
    </div>
  );
}
