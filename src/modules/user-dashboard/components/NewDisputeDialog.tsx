"use client";

import type { ChangeEvent, FormEvent } from "react";
import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { DASHBOARD_ICON, ORDERS_COPY } from "../constants";
import { RETURNS_COPY, RETURNS_IDS } from "../returns-constants";
import type { DisputeTab } from "../returns-data";
import {
  MANROPE_CLASSES,
  RETURNS_DIALOG_CLASSES,
  RETURNS_INPUT_CLASSES,
  RETURNS_NEW_BUTTON_CLASSES,
} from "../returns-styles";
import { useReturnFocus } from "../hooks/useReturnFocus";
import { FOCUS_RING_CLASSES, OVERLAY_CLASSES } from "../styles";

interface NewDisputeDialogProps {
  readonly isOpen: boolean;
  readonly tab: DisputeTab;
  readonly draft: {
    readonly orderId: string;
    readonly party: string;
    readonly issue: string;
  };
  readonly error: string | null;
  readonly onDraftChange: (
    field: "orderId" | "party" | "issue"
  ) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  readonly onOpenChange: (isOpen: boolean) => void;
}

export function NewDisputeDialog({
  isOpen,
  tab,
  draft,
  error,
  onDraftChange,
  onSubmit,
  onOpenChange,
}: NewDisputeDialogProps) {
  const returnFocus = useReturnFocus(RETURNS_IDS.HEADING);
  const partyLabel =
    tab === "mine" ? RETURNS_COPY.SUPPLIER : RETURNS_COPY.CUSTOMER;

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Overlay className={OVERLAY_CLASSES} />
      {isOpen ? (
        <Dialog.Content {...returnFocus} className={RETURNS_DIALOG_CLASSES}>
          <div className="flex items-start justify-between gap-3">
            <Dialog.Title className="text-[20px] font-semibold text-[#1d201e]">
              {RETURNS_COPY.NEW_TITLE}
            </Dialog.Title>
            <Dialog.Close
              aria-label={ORDERS_COPY.CLOSE_ARIA}
              className={`${FOCUS_RING_CLASSES} flex size-6 cursor-pointer items-center justify-center rounded-[12px] bg-[#eff1ef] text-[#2f3d33]`}
            >
              <X
                aria-hidden
                strokeWidth={DASHBOARD_ICON.CLOSE_STROKE_WIDTH}
                className="size-4"
              />
            </Dialog.Close>
          </div>
          <Dialog.Description className={`${MANROPE_CLASSES} text-[15px] leading-6`}>
            {RETURNS_COPY.NEW_DESCRIPTION}
          </Dialog.Description>
          <form noValidate onSubmit={onSubmit} className="flex flex-col gap-3">
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor={RETURNS_IDS.ORDER}>
              {RETURNS_COPY.ORDER_ID}
              <input
                id={RETURNS_IDS.ORDER}
                value={draft.orderId}
                onChange={onDraftChange("orderId")}
                className={RETURNS_INPUT_CLASSES}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor={RETURNS_IDS.PARTY}>
              {partyLabel}
              <input
                id={RETURNS_IDS.PARTY}
                value={draft.party}
                onChange={onDraftChange("party")}
                className={RETURNS_INPUT_CLASSES}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor={RETURNS_IDS.ISSUE}>
              {RETURNS_COPY.ISSUE}
              <textarea
                id={RETURNS_IDS.ISSUE}
                value={draft.issue}
                onChange={onDraftChange("issue")}
                className={`${RETURNS_INPUT_CLASSES} min-h-20 py-2`}
              />
            </label>
            {error ? (
              <p role="alert" className="text-[12px] text-[#a54337]">
                {error}
              </p>
            ) : null}
            <button type="submit" className={RETURNS_NEW_BUTTON_CLASSES}>
              {RETURNS_COPY.SUBMIT}
            </button>
          </form>
        </Dialog.Content>
      ) : null}
    </Dialog.Root>
  );
}
