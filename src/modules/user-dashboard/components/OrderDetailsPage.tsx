"use client";

import { notFound } from "next/navigation";
import { cn } from "@/shared/utils/cn";
import { useOrderDetails } from "../hooks/useOrderDetails";
import { ENTER_ANIMATION_CLASSES } from "../styles";
import { OrderCustomerSection } from "./OrderCustomerSection";
import { OrderDetailsHeader } from "./OrderDetailsHeader";
import { OrderProductsSection } from "./OrderProductsSection";
import { OrderTotalsSummary } from "./OrderTotalsSummary";

export function OrderDetailsPage({ orderId }: { readonly orderId: string }) {
  const details = useOrderDetails(orderId);

  if (!details) {
    notFound();
  }

  const { order, totals } = details;

  return (
    <div className={cn("@container flex flex-col", ENTER_ANIMATION_CLASSES)}>
      <OrderDetailsHeader order={order} />
      <div className="mt-8 @min-[700px]:mt-[30px]">
        <OrderCustomerSection customer={order.customer} />
      </div>
      <div className="mt-10 @min-[700px]:mt-[66px]">
        <OrderProductsSection lines={order.lines} />
      </div>
      <div className="mt-5 flex flex-col">
        <OrderTotalsSummary totals={totals} />
      </div>
    </div>
  );
}
