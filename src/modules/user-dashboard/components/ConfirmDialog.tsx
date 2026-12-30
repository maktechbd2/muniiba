"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";
import { AlertDialog } from "radix-ui";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, ORDERS_COPY } from "../constants";
import { useReturnFocus } from "../hooks/useReturnFocus";
import {
  CANCEL_DIALOG_CLASSES,
  CANCEL_DIALOG_CLOSE_CLASSES,
  CONFIRM_CANCEL_BUTTON_CLASSES,
  INTER_CLASSES,
  KEEP_ORDER_BUTTON_CLASSES,
  OVERLAY_CLASSES,
} from "../styles";

export interface ConfirmDialogHandlers {
  readonly onConfirm: () => void;
  readonly onClose: () => void;
  readonly onOpenChange: (isOpen: boolean) => void;
}

interface ConfirmDialogCopy {
  readonly title: string;
  readonly description: string;
  readonly keepLabel: string;
  readonly confirmLabel: string;
}

interface ConfirmDialogProps extends ConfirmDialogHandlers, ConfirmDialogCopy {
  readonly isOpen: boolean;
  readonly fallbackFocusId: string;
  readonly children?: ReactNode;
}

function ConfirmDialogHeader({
  title,
  onClose,
}: {
  readonly title: string;
  readonly onClose: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <AlertDialog.Title
        className={cn(
          INTER_CLASSES,
          "pt-px text-[19px] leading-[1.25] font-semibold tracking-[-0.02em] text-[#1d201e] sm:text-[21px]"
        )}
      >
        {title}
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

function ConfirmDialogBody({
  description,
  children,
}: {
  readonly description: string;
  readonly children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[11.5px]">
      <AlertDialog.Description className="text-[15px] leading-[1.375] sm:text-[16px]">
        {description}
      </AlertDialog.Description>
      {children}
    </div>
  );
}

function ConfirmDialogActions({
  keepLabel,
  confirmLabel,
  onConfirm,
}: Pick<ConfirmDialogProps, "keepLabel" | "confirmLabel" | "onConfirm">) {
  return (
    <div className="flex flex-col-reverse gap-[10px] pt-1.5 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-end">
      <AlertDialog.Cancel className={KEEP_ORDER_BUTTON_CLASSES}>
        {keepLabel}
      </AlertDialog.Cancel>
      <AlertDialog.Action
        onClick={onConfirm}
        className={CONFIRM_CANCEL_BUTTON_CLASSES}
      >
        {confirmLabel}
      </AlertDialog.Action>
    </div>
  );
}

export function ConfirmDialog({
  isOpen,
  fallbackFocusId,
  title,
  description,
  children,
  onClose,
  onOpenChange,
  ...actions
}: ConfirmDialogProps) {
  const returnFocus = useReturnFocus(fallbackFocusId);

  return (
    <AlertDialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialog.Overlay className={OVERLAY_CLASSES} />
      {isOpen && (
        <AlertDialog.Content {...returnFocus} className={CANCEL_DIALOG_CLASSES}>
          <ConfirmDialogHeader title={title} onClose={onClose} />
          <ConfirmDialogBody description={description}>
            {children}
          </ConfirmDialogBody>
          <ConfirmDialogActions {...actions} />
        </AlertDialog.Content>
      )}
    </AlertDialog.Root>
  );
}
