"use client";

import { Check, Copy, X, type LucideIcon } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { COPY_STATUS_LABELS, DASHBOARD_ICON } from "../constants";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { FOCUS_RING_CLASSES, INTER_CLASSES } from "../styles";
import type { CopyStatus } from "../types";

const COPY_ICONS: Readonly<Record<CopyStatus, LucideIcon>> = {
  idle: Copy,
  copied: Check,
  failed: X,
};

export function CopyTrackIdButton({
  trackingId,
  idleLabel = COPY_STATUS_LABELS.idle,
}: {
  readonly trackingId: string;
  readonly idleLabel?: string;
}) {
  const { status, copy } = useCopyToClipboard(trackingId);
  const Icon = COPY_ICONS[status];
  const label = status === "idle" ? idleLabel : COPY_STATUS_LABELS[status];

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={cn(
          INTER_CLASSES,
          FOCUS_RING_CLASSES,
          "inline-flex h-8 cursor-pointer items-center gap-2 rounded-[8px] border border-[#e2e2de] bg-white px-[14px] text-[13px] leading-none font-medium whitespace-nowrap text-[#1c1c1a] shadow-[0px_1px_2px_#0000000a] transition duration-200 hover:bg-[#f3f4f2] motion-safe:active:scale-[0.97]"
        )}
      >
        <Icon
          aria-hidden
          strokeWidth={DASHBOARD_ICON.SMALL_STROKE_WIDTH}
          className="size-[14px] shrink-0 text-[#52524e]"
        />
        {label}
      </button>
      <span role="status" className="sr-only">
        {status === "idle" ? "" : label}
      </span>
    </>
  );
}
