"use client";

import { cn } from "@/shared/utils/cn";
import { ORDERS_COPY } from "../constants";
import { useSales } from "../hooks/useSales";
import { SALES_COPY, SALES_IDS } from "../sales-constants";
import { DEMO_SALES } from "../sales-data";
import { ENTER_ANIMATION_CLASSES } from "../styles";
import type { SaleOrder } from "../types";
import { ConfirmDialog } from "./ConfirmDialog";
import { OrdersEmptyState } from "./OrdersEmptyState";
import { SalesHeader } from "./SalesHeader";
import { SalesPagination } from "./SalesPagination";
import { SalesStats } from "./SalesStats";
import { SalesTable } from "./SalesTable";

function SalesContent({ state }: { readonly state: ReturnType<typeof useSales> }) {
  if (!state.hasResults) {
    return <OrdersEmptyState onShowAll={state.showAll} />;
  }
  return (
    <div className={cn(ENTER_ANIMATION_CLASSES, "rounded-[12px] bg-white")}>
      <SalesTable
        orders={state.result.items}
        viewKey={state.viewKey}
        onStatusChange={state.changeStatus}
      />
      <SalesPagination
        result={state.result}
        onPrevious={state.goPrevious}
        onNext={state.goNext}
      />
    </div>
  );
}

export function SalesPage({
  orders = DEMO_SALES,
}: {
  readonly orders?: readonly SaleOrder[];
}) {
  const state = useSales(orders);

  return (
    <div className="@container flex flex-col gap-5 sm:gap-8">
      <SalesHeader filter={state.filter} onFilterChange={state.selectFilter} />
      <SalesStats stats={state.stats} />
      <p role="status" className="sr-only">
        {state.announcement}
      </p>
      <SalesContent state={state} />
      <ConfirmDialog
        isOpen={state.cancelTarget !== null}
        fallbackFocusId={SALES_IDS.HEADING}
        title={ORDERS_COPY.CANCEL_TITLE}
        description={SALES_COPY.CANCEL_DESCRIPTION}
        keepLabel={ORDERS_COPY.KEEP_CTA}
        confirmLabel={ORDERS_COPY.CONFIRM_CANCEL_CTA}
        onConfirm={state.confirmCancel}
        onClose={state.closeCancel}
        onOpenChange={state.handleCancelOpenChange}
      />
    </div>
  );
}
