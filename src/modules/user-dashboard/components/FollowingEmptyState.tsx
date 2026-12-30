import Link from "next/link";
import { UsersRound } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import {
  DASHBOARD_ICON,
  DASHBOARD_ROUTES,
  FOLLOWING_COPY,
} from "../constants";
import { ENTER_ANIMATION_CLASSES, PRIMARY_LINK_CLASSES } from "../styles";

export function FollowingEmptyState() {
  return (
    <div
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "flex flex-col items-center gap-4 rounded-[12px] border border-[#e2e5df] bg-white px-4 py-12 text-center"
      )}
    >
      <UsersRound
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className="size-8 text-[#5e7563] sm:size-10"
      />
      <p className="text-[15px] text-[#4b514d] sm:text-[16px]">
        {FOLLOWING_COPY.EMPTY_MESSAGE}
      </p>
      <Link href={DASHBOARD_ROUTES.SELLERS} className={PRIMARY_LINK_CLASSES}>
        {FOLLOWING_COPY.EXPLORE_CTA}
      </Link>
    </div>
  );
}
