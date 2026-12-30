"use client";

import { AlertDialog } from "radix-ui";
import { DASHBOARD_IDS, ORDERS_COPY } from "../constants";
import { useReturnFocus } from "../hooks/useReturnFocus";
import {
  DANGER_BUTTON_CLASSES,
  DIALOG_CLASSES,
  DIALOG_DESCRIPTION_CLASSES,
  DIALOG_TITLE_CLASSES,
  OVERLAY_CLASSES,
  SECONDARY_BUTTON_CLASSES,
} from "../styles";
import type { DashboardOrder } from "../types";
import { formatCancelPrompt } from "../utils";

interface CancelOrderDialogProps {
  readonly order: DashboardOrder | null;
  readonly onConfirm: () => void;
  readonly onOpenChange: (isOpen: boolean) => void;
}

export function CancelOrderDialog({
  order,
  onConfirm,
  onOpenChange,
}: CancelOrderDialogProps) {
  const returnFocus = useReturnFocus(DASHBOARD_IDS.ORDERS_HEADING);

  return (
    <AlertDialog.Root open={order !== null} onOpenChange={onOpenChange}>
      <AlertDialog.Overlay className={OVERLAY_CLASSES} />
      {order && (
        <AlertDialog.Content {...returnFocus} className={DIALOG_CLASSES}>
          <AlertDialog.Title className={DIALOG_TITLE_CLASSES}>
            {ORDERS_COPY.CANCEL_TITLE}
          </AlertDialog.Title>
          <AlertDialog.Description className={DIALOG_DESCRIPTION_CLASSES}>
            {formatCancelPrompt(order.reference)}
          </AlertDialog.Description>
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <AlertDialog.Cancel className={SECONDARY_BUTTON_CLASSES}>
              {ORDERS_COPY.KEEP_CTA}
            </AlertDialog.Cancel>
            <AlertDialog.Action
              onClick={onConfirm}
              className={DANGER_BUTTON_CLASSES}
            >
              {ORDERS_COPY.CONFIRM_CANCEL_CTA}
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      )}
    </AlertDialog.Root>
  );
}
