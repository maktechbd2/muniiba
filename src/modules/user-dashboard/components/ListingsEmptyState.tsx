import type { ReactNode } from "react";
import Link from "next/link";
import { Tag } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import {
  DASHBOARD_ICON,
  DASHBOARD_ROUTES,
  LISTINGS_COPY,
} from "../constants";
import {
  ENTER_ANIMATION_CLASSES,
  PRIMARY_BUTTON_CLASSES,
  PRIMARY_LINK_CLASSES,
} from "../styles";

function EmptyPanel({
  message,
  children,
}: {
  readonly message: string;
  readonly children: ReactNode;
}) {
  return (
    <div
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "flex flex-col items-center gap-4 rounded-[12px] border border-[#e2e5df] bg-white px-4 py-12 text-center"
      )}
    >
      <Tag
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className="size-8 text-[#5e7563] sm:size-10"
      />
      <p className="text-[15px] text-[#4b514d] sm:text-[16px]">{message}</p>
      {children}
    </div>
  );
}

export function NoListingsState() {
  return (
    <EmptyPanel message={LISTINGS_COPY.EMPTY_MESSAGE}>
      <Link
        href={DASHBOARD_ROUTES.ADD_LISTING}
        className={PRIMARY_LINK_CLASSES}
      >
        {LISTINGS_COPY.ADD_CTA}
      </Link>
    </EmptyPanel>
  );
}

export function NoMatchingListingsState({
  onShowAll,
}: {
  readonly onShowAll: () => void;
}) {
  return (
    <EmptyPanel message={LISTINGS_COPY.NO_MATCH_MESSAGE}>
      <button
        type="button"
        onClick={onShowAll}
        className={PRIMARY_BUTTON_CLASSES}
      >
        {LISTINGS_COPY.SHOW_ALL_CTA}
      </button>
    </EmptyPanel>
  );
}
