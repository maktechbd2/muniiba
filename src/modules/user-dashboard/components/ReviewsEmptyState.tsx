import { MessageSquareText } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, REVIEWS_COPY } from "../constants";
import { ENTER_ANIMATION_CLASSES } from "../styles";

export function ReviewsEmptyState() {
  return (
    <div
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "flex flex-col items-center gap-4 rounded-[12px] border border-[#e2e5df] bg-white px-4 py-12 text-center"
      )}
    >
      <MessageSquareText
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className="size-8 text-[#5e7563] sm:size-10"
      />
      <p className="text-[15px] text-[#4b514d] sm:text-[16px]">
        {REVIEWS_COPY.EMPTY_MESSAGE}
      </p>
    </div>
  );
}
