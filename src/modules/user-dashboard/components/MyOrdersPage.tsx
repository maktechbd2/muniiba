"use client";

import { cn } from "@/shared/utils/cn";
import { DASHBOARD_IDS, DASHBOARD_RULES, ORDERS_COPY } from "../constants";
import { DEMO_ORDERS } from "../data";
import { useMyOrders } from "../hooks/useMyOrders";
import {
  ENTER_ANIMATION_CLASSES,
  FRAUNCES_CLASSES,
  INTER_CLASSES,
} from "../styles";
import type { DashboardOrder, OrderAction } from "../types";
import { getOrderImageLoading } from "../utils";
import { CancelOrderDialog } from "./CancelOrderDialog";
import { OrderCard } from "./OrderCard";
import { OrderDetailsDialog } from "./OrderDetailsDialog";
import { OrderFilters } from "./OrderFilters";
import { OrdersEmptyState } from "./OrdersEmptyState";

function OrdersHeader() {
  return (
    <header className={ENTER_ANIMATION_CLASSES}>
      <h1
        id={DASHBOARD_IDS.ORDERS_HEADING}
        tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
        className={cn(
          "outline-none text-[26px] text-[#121212] sm:text-[32px]",
          FRAUNCES_CLASSES
        )}
      >
        {ORDERS_COPY.HEADING}
      </h1>
      <p
        className={cn(
          INTER_CLASSES,
          "flex flex-col justify-end pt-[7px] text-[14px] leading-[normal] text-[#6d6f78] sm:min-h-7 sm:text-[16px]"
        )}
      >
        {ORDERS_COPY.SUBTITLE}
      </p>
    </header>
  );
}

interface OrderListProps {
  readonly orders: readonly DashboardOrder[];
  readonly onViewDetails: OrderAction;
  readonly onCancel: OrderAction;
}

function OrderList({ orders, onViewDetails, onCancel }: OrderListProps) {
  return (
    <div className="@container flex flex-col gap-4 sm:gap-5">
      {orders.map((order, index) => (
        <OrderCard
          key={order.id}
          order={order}
          imageLoading={getOrderImageLoading(index)}
          onViewDetails={onViewDetails}
          onCancel={onCancel}
        />
      ))}
    </div>
  );
}

interface MyOrdersPageProps {
  readonly orders?: readonly DashboardOrder[];
}

export function MyOrdersPage({ orders = DEMO_ORDERS }: MyOrdersPageProps) {
  const myOrders = useMyOrders(orders);

  return (
    <>
      <OrdersHeader />
      <div className="mt-5 mb-5 sm:mt-[30px] sm:mb-[24.5px]">
        <OrderFilters
          activeFilter={myOrders.activeFilter}
          onSelect={myOrders.selectFilter}
        />
      </div>
      {myOrders.hasVisibleOrders ? (
        <OrderList
          key={myOrders.activeFilter}
          orders={myOrders.visibleOrders}
          onViewDetails={myOrders.openDetails}
          onCancel={myOrders.requestCancel}
        />
      ) : (
        <OrdersEmptyState onShowAll={myOrders.showAllOrders} />
      )}
      <p role="status" className="sr-only">
        {myOrders.announcement}
      </p>
      <OrderDetailsDialog
        order={myOrders.detailsOrder}
        onOpenChange={myOrders.handleDialogOpenChange}
      />
      <CancelOrderDialog
        order={myOrders.cancelTarget}
        onConfirm={myOrders.confirmCancel}
        onClose={myOrders.closeDialog}
        onOpenChange={myOrders.handleDialogOpenChange}
      />
    </>
  );
}
