import { cn } from "@/shared/utils/cn";
import { ORDER_STATUS_LABELS } from "../constants";
import { formatListingPrice } from "../listings-utils";
import { SALES_COPY } from "../sales-constants";
import {
  SALES_BADGE_CLASSES,
  SALES_CELL_CLASSES,
  SALES_ROW_CLASSES,
} from "../sales-styles";
import {
  ENTER_ANIMATION_CLASSES,
  INTER_CLASSES,
  ROBOTO_CLASSES,
} from "../styles";
import type {
  DashboardOrderStatus,
  SaleOrder,
  SaleStatusAction,
} from "../types";
import { SaleActionsMenu, type SaleActionsProps } from "./SaleActionsMenu";

interface SaleColumn {
  readonly label: string;
  readonly getValue: (order: SaleOrder) => string;
  readonly className: string;
}

const LEADING_COLUMNS: readonly SaleColumn[] = [
  {
    label: "Customer Name",
    getValue: (order) => order.customer.name,
    className: "text-[#0c0c0c]",
  },
  {
    label: "Email",
    getValue: (order) => order.customer.email,
    className: "text-[#373737] wrap-anywhere",
  },
  {
    label: "Items",
    getValue: (order) => String(order.itemCount),
    className: "text-[#373737]",
  },
  {
    label: "Total",
    getValue: (order) => formatListingPrice(order.totalMinor),
    className: "text-[#373737]",
  },
];

const DATE_COLUMN: SaleColumn = {
  label: "Date",
  getValue: (order) => order.purchasedAt,
  className: "text-[#525252] whitespace-nowrap",
};

const COLUMN_LABELS = [
  SALES_COPY.ORDER_ID,
  ...LEADING_COLUMNS.map((column) => column.label),
  SALES_COPY.STATUS,
  DATE_COLUMN.label,
  SALES_COPY.ACTION,
];

function SalesHead() {
  return (
    <thead
      role="rowgroup"
      className="sr-only @min-[960px]:not-sr-only @min-[960px]:block"
    >
      <tr
        role="row"
        className={cn(SALES_ROW_CLASSES, "rounded-t-[12px] bg-[#f6fbff]")}
      >
        {COLUMN_LABELS.map((label) => (
          <th
            key={label}
            role="columnheader"
            scope="col"
            className="px-2.5 py-3 text-left text-[14px] font-normal whitespace-nowrap text-black last:text-center @min-[1200px]:text-[16px]"
          >
            {label}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function SaleBadge({ status }: { readonly status: DashboardOrderStatus }) {
  return (
    <span
      className={cn(
        INTER_CLASSES,
        "inline-flex rounded-[4px] px-2 py-1 align-top text-[12px] leading-4 whitespace-nowrap transition-colors duration-200",
        SALES_BADGE_CLASSES[status]
      )}
    >
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}

function SaleCell({
  order,
  column,
}: {
  readonly order: SaleOrder;
  readonly column: SaleColumn;
}) {
  return (
    <td
      role="cell"
      data-label={column.label}
      className={cn(SALES_CELL_CLASSES, column.className)}
    >
      {column.getValue(order)}
    </td>
  );
}

function SaleRow({ order, onStatusChange }: SaleActionsProps) {
  return (
    <tr
      role="row"
      className={cn(
        "relative flex flex-col gap-2 border-b border-[#e4e4e4] p-4 transition-colors hover:bg-[#fafcfb] @min-[960px]:gap-0 @min-[960px]:py-0",
        SALES_ROW_CLASSES
      )}
    >
      <th
        role="rowheader"
        scope="row"
        className="pb-1 text-left font-medium whitespace-nowrap text-[#0c0c0c] @min-[960px]:px-2.5 @min-[960px]:py-6 @min-[960px]:font-normal"
      >
        {order.reference}
      </th>
      {LEADING_COLUMNS.map((column) => (
        <SaleCell key={column.label} order={order} column={column} />
      ))}
      <td role="cell" data-label={SALES_COPY.STATUS} className={SALES_CELL_CLASSES}>
        <SaleBadge status={order.status} />
      </td>
      <SaleCell order={order} column={DATE_COLUMN} />
      <td
        role="cell"
        className="absolute top-2.5 right-2.5 font-[family-name:var(--font-manrope)] @min-[960px]:static @min-[960px]:text-center"
      >
        <SaleActionsMenu order={order} onStatusChange={onStatusChange} />
      </td>
    </tr>
  );
}

interface SalesTableProps {
  readonly orders: readonly SaleOrder[];
  readonly viewKey: string;
  readonly onStatusChange: SaleStatusAction;
}

export function SalesTable({ orders, viewKey, onStatusChange }: SalesTableProps) {
  return (
    <table
      role="table"
      aria-label={SALES_COPY.TABLE_LABEL}
      className={cn(
        ROBOTO_CLASSES,
        "block w-full text-[15px] leading-6 @min-[1200px]:text-[16px]"
      )}
    >
      <SalesHead />
      <tbody
        key={viewKey}
        role="rowgroup"
        className={cn("block", ENTER_ANIMATION_CLASSES)}
      >
        {orders.map((order) => (
          <SaleRow key={order.id} order={order} onStatusChange={onStatusChange} />
        ))}
      </tbody>
    </table>
  );
}
