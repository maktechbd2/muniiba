"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import { FAVOURITES_COPY } from "../constants";

const ACTION_CLASSES =
  "cursor-pointer rounded-[8px] border border-[#5e7563] bg-[#5e7563] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-medium text-white transition-colors hover:bg-[#4e6353] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]";

interface MessagePanelProps {
  readonly message: string;
  readonly children: ReactNode;
}

function MessagePanel({ message, children }: MessagePanelProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[8px] border border-[#eff1ef] bg-[#fafaf9] px-6 py-16 text-center">
      <Heart
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-7 shrink-0 text-[#5e7563] sm:size-8"
      />
      <p className="font-[family-name:var(--font-manrope)] text-[16px] text-[#4b514d]">
        {message}
      </p>
      {children}
    </div>
  );
}

export function NoFavouritesState() {
  return (
    <MessagePanel message={FAVOURITES_COPY.EMPTY_MESSAGE}>
      <Link href={LANDING_ROUTES.ABAYAS} className={ACTION_CLASSES}>
        {FAVOURITES_COPY.EXPLORE_CTA}
      </Link>
    </MessagePanel>
  );
}

interface NoMatchingFavouritesStateProps {
  readonly onClearFilters: () => void;
}

export function NoMatchingFavouritesState({
  onClearFilters,
}: NoMatchingFavouritesStateProps) {
  return (
    <MessagePanel message={FAVOURITES_COPY.NO_MATCH_MESSAGE}>
      <button type="button" onClick={onClearFilters} className={ACTION_CLASSES}>
        {FAVOURITES_COPY.CLEAR_FILTERS_CTA}
      </button>
    </MessagePanel>
  );
}
