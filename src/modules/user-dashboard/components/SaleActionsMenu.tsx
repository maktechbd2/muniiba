"use client";

import Link from "next/link";
import { Check, EllipsisVertical } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { DASHBOARD_ICON, ORDER_STATUS_LABELS } from "../constants";
import { useSaleMenu } from "../hooks/useSaleMenu";
import {
  SALES_COPY,
  SALES_MENU_STATUSES,
  SALES_RULES,
} from "../sales-constants";
import {
  SALES_MENU_CLASSES,
  SALES_MENU_ITEM_CLASSES,
  SALES_MENU_TRIGGER_CLASSES,
} from "../sales-styles";
import {
  buildSaleActionsLabel,
  buildSaleDetailsPath,
  canChangeSaleStatus,
} from "../sales-utils";
import type { SaleOrder, SaleStatusAction } from "../types";

export interface SaleActionsProps {
  readonly order: SaleOrder;
  readonly onStatusChange: SaleStatusAction;
}

function StatusItems({ order, onStatusChange }: SaleActionsProps) {
  return SALES_MENU_STATUSES.map((status) => (
    <DropdownMenu.Item
      key={status}
      disabled={!canChangeSaleStatus(order.status, status)}
      onSelect={() => onStatusChange(order, status)}
      className={SALES_MENU_ITEM_CLASSES}
    >
      {ORDER_STATUS_LABELS[status]}
      {order.status === status && (
        <Check
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className="size-3.5 sm:size-4"
        />
      )}
    </DropdownMenu.Item>
  ));
}

export function SaleActionsMenu({ order, onStatusChange }: SaleActionsProps) {
  const { isOpen, setIsOpen, triggerRef, selectStatus } =
    useSaleMenu(onStatusChange);

  return (
    <DropdownMenu.Root open={isOpen} onOpenChange={setIsOpen} modal={false}>
      <DropdownMenu.Trigger
        ref={triggerRef}
        aria-label={buildSaleActionsLabel(order.reference)}
        className={SALES_MENU_TRIGGER_CLASSES}
      >
        <EllipsisVertical
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className="size-5 sm:size-6"
        />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content
        align="end"
        sideOffset={SALES_RULES.MENU_OFFSET}
        collisionPadding={SALES_RULES.MENU_PADDING}
        className={SALES_MENU_CLASSES}
      >
        <DropdownMenu.Item asChild className={SALES_MENU_ITEM_CLASSES}>
          <Link href={buildSaleDetailsPath(order.id)}>
            {SALES_COPY.VIEW_ORDER}
          </Link>
        </DropdownMenu.Item>
        <StatusItems order={order} onStatusChange={selectStatus} />
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
