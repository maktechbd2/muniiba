"use client";

import { notFound } from "next/navigation";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ROUTES } from "../constants";
import { useSaleDetails } from "../hooks/useSaleDetails";
import { SALES_COPY } from "../sales-constants";
import { SALES_BADGE_CLASSES } from "../sales-styles";
import { ENTER_ANIMATION_CLASSES } from "../styles";
import { CopyTrackIdButton } from "./CopyTrackIdButton";
import { OrderCustomerSection } from "./OrderCustomerSection";
import { OrderDetailsHeader } from "./OrderDetailsHeader";
import { OrderProductsSection } from "./OrderProductsSection";
import { OrderTotalsSummary } from "./OrderTotalsSummary";
import { TrackingCard } from "./TrackingCard";

export function SalesDetailsPage({ orderId }: { readonly orderId: string }) {
  const details = useSaleDetails(orderId);

  if (!details) {
    notFound();
  }

  const { order, totals } = details;

  return (
    <div className={cn("@container flex flex-col", ENTER_ANIMATION_CLASSES)}>
      <OrderDetailsHeader
        order={order}
        backHref={DASHBOARD_ROUTES.SALES}
        badgeClasses={SALES_BADGE_CLASSES}
        aside={
          <div className="flex shrink-0 self-start @min-[880px]:self-end">
            <CopyTrackIdButton
              trackingId={order.reference}
              idleLabel={SALES_COPY.COPY_ORDER_ID}
            />
          </div>
        }
      />
      <div className="mt-8 @min-[700px]:mt-[30px]">
        <OrderCustomerSection
          customer={order.customer}
          aside={<TrackingCard order={order} />}
        />
      </div>
      <div className="mt-8 @min-[700px]:mt-[30px]">
        <OrderProductsSection lines={order.lines} />
      </div>
      <div className="mt-5 flex flex-col">
        <OrderTotalsSummary totals={totals} />
      </div>
    </div>
  );
}
