"use client";

import { X } from "lucide-react";
import { AlertDialog } from "radix-ui";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, DASHBOARD_IDS, ORDERS_COPY } from "../constants";
import { useReturnFocus } from "../hooks/useReturnFocus";
import {
  CANCEL_DIALOG_CLASSES,
  CANCEL_DIALOG_CLOSE_CLASSES,
  CONFIRM_CANCEL_BUTTON_CLASSES,
  INTER_CLASSES,
  KEEP_ORDER_BUTTON_CLASSES,
  OVERLAY_CLASSES,
} from "../styles";
import type { DashboardOrder } from "../types";
import { formatOrderTotal } from "../utils";

function CancelDialogHeader({ onClose }: { readonly onClose: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <AlertDialog.Title
        className={cn(
          INTER_CLASSES,
          "pt-px text-[19px] leading-[1.25] font-semibold tracking-[-0.02em] text-[#1d201e] sm:text-[21px]"
        )}
      >
        {ORDERS_COPY.CANCEL_TITLE}
      </AlertDialog.Title>
      <button
        type="button"
        aria-label={ORDERS_COPY.CLOSE_ARIA}
        onClick={onClose}
        className={CANCEL_DIALOG_CLOSE_CLASSES}
      >
        <X
          aria-hidden
          strokeWidth={DASHBOARD_ICON.CLOSE_STROKE_WIDTH}
          className="size-4 sm:size-[18px]"
        />
      </button>
    </div>
  );
}

function RefundSummary({ order }: { readonly order: DashboardOrder }) {
  return (
    <p
      className={cn(
        INTER_CLASSES,
        "flex flex-wrap items-start gap-x-1 text-[14px] leading-[20px]"
      )}
    >
      <span className="mr-1 font-semibold text-[#1d201e]">
        {formatOrderTotal(order.totalMinor)}
      </span>
      <span aria-hidden className="text-[#6b6f6c]">
        {ORDERS_COPY.SEPARATOR}
      </span>
      <span>{order.paymentMethod}</span>
    </p>
  );
}

function CancelDialogBody({ order }: { readonly order: DashboardOrder }) {
  return (
    <div className="flex flex-col gap-[11.5px]">
      <AlertDialog.Description className="text-[15px] leading-[1.375] sm:text-[16px]">
        {ORDERS_COPY.CANCEL_DESCRIPTION}
      </AlertDialog.Description>
      <RefundSummary order={order} />
    </div>
  );
}

function CancelDialogActions({ onConfirm }: { readonly onConfirm: () => void }) {
  return (
    <div className="flex flex-col-reverse gap-[10px] pt-1.5 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-end">
      <AlertDialog.Cancel className={KEEP_ORDER_BUTTON_CLASSES}>
        {ORDERS_COPY.KEEP_CTA}
      </AlertDialog.Cancel>
      <AlertDialog.Action
        onClick={onConfirm}
        className={CONFIRM_CANCEL_BUTTON_CLASSES}
      >
        {ORDERS_COPY.CONFIRM_CANCEL_CTA}
      </AlertDialog.Action>
    </div>
  );
}

interface CancelOrderDialogProps {
  readonly order: DashboardOrder | null;
  readonly onConfirm: () => void;
  readonly onClose: () => void;
  readonly onOpenChange: (isOpen: boolean) => void;
}

export function CancelOrderDialog({
  order,
  onConfirm,
  onClose,
  onOpenChange,
}: CancelOrderDialogProps) {
  const returnFocus = useReturnFocus(DASHBOARD_IDS.ORDERS_HEADING);

  return (
    <AlertDialog.Root open={order !== null} onOpenChange={onOpenChange}>
      <AlertDialog.Overlay className={OVERLAY_CLASSES} />
      {order && (
        <AlertDialog.Content {...returnFocus} className={CANCEL_DIALOG_CLASSES}>
          <CancelDialogHeader onClose={onClose} />
          <CancelDialogBody order={order} />
          <CancelDialogActions onConfirm={onConfirm} />
        </AlertDialog.Content>
      )}
    </AlertDialog.Root>
  );
}
