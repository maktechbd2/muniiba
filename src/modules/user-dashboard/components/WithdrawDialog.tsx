"use client";

import type { ChangeEvent, FormEvent } from "react";
import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, ORDERS_COPY } from "../constants";
import { EARNINGS_COPY, EARNINGS_IDS } from "../earnings-constants";
import {
  EARNINGS_AMOUNT_INPUT_CLASSES,
  EARNINGS_DIALOG_CLASSES,
  EARNINGS_DIALOG_CLOSE_CLASSES,
  EARNINGS_WITHDRAW_BUTTON_CLASSES,
  MANROPE_CLASSES,
} from "../earnings-styles";
import { useReturnFocus } from "../hooks/useReturnFocus";
import {
  KEEP_ORDER_BUTTON_CLASSES,
  OVERLAY_CLASSES,
} from "../styles";

interface WithdrawDialogProps {
  readonly isOpen: boolean;
  readonly amount: string;
  readonly error: string | null;
  readonly availableLabel: string;
  readonly onAmountChange: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  readonly onOpenChange: (isOpen: boolean) => void;
}

export function WithdrawDialog({
  isOpen,
  amount,
  error,
  availableLabel,
  onAmountChange,
  onSubmit,
  onOpenChange,
}: WithdrawDialogProps) {
  const returnFocus = useReturnFocus(EARNINGS_IDS.HEADING);

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Overlay className={OVERLAY_CLASSES} />
      {isOpen && (
        <Dialog.Content
          {...returnFocus}
          className={cn(EARNINGS_DIALOG_CLASSES, "max-w-[484px]")}
        >
          <div className="flex items-start justify-between gap-3">
            <Dialog.Title className="text-[20px] font-semibold text-[#1d201e]">
              {EARNINGS_COPY.WITHDRAW_TITLE}
            </Dialog.Title>
            <Dialog.Close
              aria-label={ORDERS_COPY.CLOSE_ARIA}
              className={EARNINGS_DIALOG_CLOSE_CLASSES}
            >
              <X
                aria-hidden
                strokeWidth={DASHBOARD_ICON.CLOSE_STROKE_WIDTH}
                className="size-4"
              />
            </Dialog.Close>
          </div>
          <Dialog.Description className={cn(MANROPE_CLASSES, "text-[15px] leading-6")}>
            {EARNINGS_COPY.WITHDRAW_DESCRIPTION} Available: {availableLabel}.
          </Dialog.Description>
          <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={EARNINGS_IDS.AMOUNT}
                className="text-[13px] font-semibold text-[#1d201e]"
              >
                {EARNINGS_COPY.AMOUNT_LABEL}
              </label>
              <input
                id={EARNINGS_IDS.AMOUNT}
                name="amount"
                inputMode="decimal"
                value={amount}
                onChange={onAmountChange}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? EARNINGS_IDS.AMOUNT_ERROR : undefined}
                className={EARNINGS_AMOUNT_INPUT_CLASSES}
              />
              {error && (
                <p
                  id={EARNINGS_IDS.AMOUNT_ERROR}
                  role="alert"
                  className="text-[12px] text-[#a54337]"
                >
                  {error}
                </p>
              )}
            </div>
            <div className="flex flex-col-reverse gap-2 min-[400px]:flex-row min-[400px]:justify-end">
              <Dialog.Close className={KEEP_ORDER_BUTTON_CLASSES}>
                {EARNINGS_COPY.WITHDRAW_KEEP}
              </Dialog.Close>
              <button type="submit" className={EARNINGS_WITHDRAW_BUTTON_CLASSES}>
                {EARNINGS_COPY.WITHDRAW_CONFIRM}
              </button>
            </div>
          </form>
        </Dialog.Content>
      )}
    </Dialog.Root>
  );
}
