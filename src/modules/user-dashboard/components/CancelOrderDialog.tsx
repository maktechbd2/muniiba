"use client";

import { cn } from "@/shared/utils/cn";
import { DASHBOARD_IDS, ORDERS_COPY } from "../constants";
import { INTER_CLASSES } from "../styles";
import type { DashboardOrder } from "../types";
import { formatOrderTotal } from "../utils";
import { ConfirmDialog, type ConfirmDialogHandlers } from "./ConfirmDialog";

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

interface CancelOrderDialogProps extends ConfirmDialogHandlers {
  readonly order: DashboardOrder | null;
}

export function CancelOrderDialog({ order, ...handlers }: CancelOrderDialogProps) {
  return (
    <ConfirmDialog
      {...handlers}
      isOpen={order !== null}
      fallbackFocusId={DASHBOARD_IDS.ORDERS_HEADING}
      title={ORDERS_COPY.CANCEL_TITLE}
      description={ORDERS_COPY.CANCEL_DESCRIPTION}
      keepLabel={ORDERS_COPY.KEEP_CTA}
      confirmLabel={ORDERS_COPY.CONFIRM_CANCEL_CTA}
    >
      {order && <RefundSummary order={order} />}
    </ConfirmDialog>
  );
}
