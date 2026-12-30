"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, DASHBOARD_IDS, ORDERS_COPY } from "../constants";
import { useReturnFocus } from "../hooks/useReturnFocus";
import {
  DIALOG_CLASSES,
  DIALOG_DESCRIPTION_CLASSES,
  DIALOG_TITLE_CLASSES,
  FOCUS_RING_CLASSES,
  ICON_CLASSES,
  OVERLAY_CLASSES,
} from "../styles";
import type { DashboardOrder } from "../types";
import { buildOrderDetailRows } from "../utils";
import { OrderStatusBadge } from "./OrderStatusBadge";

const DETAIL_ROW_CLASSES =
  "flex items-center justify-between gap-4 py-2.5 text-[14px] sm:text-[15px]";

function OrderDetailsList({ order }: { readonly order: DashboardOrder }) {
  return (
    <dl className="mt-4 divide-y divide-[#e2e5df] border-t border-[#e2e5df]">
      {buildOrderDetailRows(order).map((row) => (
        <div key={row.label} className={DETAIL_ROW_CLASSES}>
          <dt className="text-[#6a726a]">{row.label}</dt>
          <dd className="text-right font-semibold">{row.value}</dd>
        </div>
      ))}
      <div className={DETAIL_ROW_CLASSES}>
        <dt className="text-[#6a726a]">{ORDERS_COPY.STATUS_LABEL}</dt>
        <dd>
          <OrderStatusBadge status={order.status} />
        </dd>
      </div>
    </dl>
  );
}

interface OrderDetailsDialogProps {
  readonly order: DashboardOrder | null;
  readonly onOpenChange: (isOpen: boolean) => void;
}

export function OrderDetailsDialog({
  order,
  onOpenChange,
}: OrderDetailsDialogProps) {
  const returnFocus = useReturnFocus(DASHBOARD_IDS.ORDERS_HEADING);

  return (
    <Dialog.Root open={order !== null} onOpenChange={onOpenChange}>
      <Dialog.Overlay className={OVERLAY_CLASSES} />
      {order && (
        <Dialog.Content {...returnFocus} className={DIALOG_CLASSES}>
          <Dialog.Title className={cn(DIALOG_TITLE_CLASSES, "pr-10")}>
            {ORDERS_COPY.DETAILS_TITLE}
          </Dialog.Title>
          <Dialog.Description className={DIALOG_DESCRIPTION_CLASSES}>
            {ORDERS_COPY.DETAILS_DESCRIPTION}
          </Dialog.Description>
          <p className="mt-4 text-[16px] font-semibold wrap-anywhere">
            {order.title}
          </p>
          <OrderDetailsList order={order} />
          <Dialog.Close
            aria-label={ORDERS_COPY.CLOSE_ARIA}
            className={cn(
              FOCUS_RING_CLASSES,
              "absolute top-4 right-4 flex size-9 cursor-pointer items-center justify-center rounded-full text-[#4b514d] transition-colors hover:bg-[#eff1ef]"
            )}
          >
            <X
              aria-hidden
              strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
              className={ICON_CLASSES}
            />
          </Dialog.Close>
        </Dialog.Content>
      )}
    </Dialog.Root>
  );
}
