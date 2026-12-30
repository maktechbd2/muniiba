import { PackageOpen } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, ORDERS_COPY } from "../constants";
import { ENTER_ANIMATION_CLASSES, PRIMARY_BUTTON_CLASSES } from "../styles";

export function OrdersEmptyState({
  onShowAll,
}: {
  readonly onShowAll: () => void;
}) {
  return (
    <div
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "flex flex-col items-center gap-4 rounded-[12px] border border-[#e2e5df] bg-white px-4 py-12 text-center"
      )}
    >
      <PackageOpen
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className="size-8 text-[#5e7563] sm:size-10"
      />
      <p className="text-[15px] text-[#4b514d] sm:text-[16px]">
        {ORDERS_COPY.EMPTY_MESSAGE}
      </p>
      <button
        type="button"
        onClick={onShowAll}
        className={PRIMARY_BUTTON_CLASSES}
      >
        {ORDERS_COPY.SHOW_ALL_CTA}
      </button>
    </div>
  );
}
