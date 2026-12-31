"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { DASHBOARD_ICON, ORDERS_COPY } from "../constants";
import {
  RETURNS_COPY,
  RETURNS_IDS,
  RETURNS_STATUS_LABELS,
} from "../returns-constants";
import type { DisputeRecord, DisputeTab } from "../returns-data";
import { RETURNS_DIALOG_CLASSES, MANROPE_CLASSES } from "../returns-styles";
import { useReturnFocus } from "../hooks/useReturnFocus";
import {
  FOCUS_RING_CLASSES,
  KEEP_ORDER_BUTTON_CLASSES,
  OVERLAY_CLASSES,
} from "../styles";

interface ReturnDetailsDialogProps {
  readonly dispute: DisputeRecord | null;
  readonly tab: DisputeTab;
  readonly onOpenChange: (isOpen: boolean) => void;
}

export function ReturnDetailsDialog({
  dispute,
  tab,
  onOpenChange,
}: ReturnDetailsDialogProps) {
  const returnFocus = useReturnFocus(RETURNS_IDS.HEADING);
  const partyLabel =
    tab === "mine" ? RETURNS_COPY.SUPPLIER : RETURNS_COPY.CUSTOMER;

  return (
    <Dialog.Root open={dispute !== null} onOpenChange={onOpenChange}>
      <Dialog.Overlay className={OVERLAY_CLASSES} />
      {dispute ? (
        <Dialog.Content {...returnFocus} className={RETURNS_DIALOG_CLASSES}>
          <div className="flex items-start justify-between gap-3">
            <Dialog.Title className="text-[20px] font-semibold text-[#1d201e]">
              {RETURNS_COPY.DETAILS_TITLE} {dispute.id}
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
            {dispute.issue}
          </Dialog.Description>
          <dl className={`${MANROPE_CLASSES} grid gap-2 text-[14px] leading-6`}>
            <div className="flex justify-between gap-4">
              <dt>{RETURNS_COPY.ORDER_ID}</dt>
              <dd>{dispute.orderId}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{partyLabel}</dt>
              <dd>{dispute.party}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{RETURNS_COPY.STATUS}</dt>
              <dd>{RETURNS_STATUS_LABELS[dispute.status]}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{RETURNS_COPY.REGISTERED}</dt>
              <dd>{dispute.registeredAt}</dd>
            </div>
          </dl>
          <Dialog.Close className={KEEP_ORDER_BUTTON_CLASSES}>
            {RETURNS_COPY.CLOSE}
          </Dialog.Close>
        </Dialog.Content>
      ) : null}
    </Dialog.Root>
  );
}
