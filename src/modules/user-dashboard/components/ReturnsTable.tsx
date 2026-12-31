import { cn } from "@/shared/utils/cn";
import {
  RETURNS_COPY,
  RETURNS_STATUS_LABELS,
} from "../returns-constants";
import type { DisputeRecord, DisputeTab } from "../returns-data";
import {
  MANROPE_CLASSES,
  RETURNS_BADGE_CLASSES,
  RETURNS_CELL_CLASSES,
  RETURNS_ROW_CLASSES,
  ROBOTO_CLASSES,
} from "../returns-styles";
import { ENTER_ANIMATION_CLASSES, INTER_CLASSES } from "../styles";
import { ReturnActionsMenu } from "./ReturnActionsMenu";

interface ReturnsTableProps {
  readonly disputes: readonly DisputeRecord[];
  readonly tab: DisputeTab;
  readonly viewKey: string;
  readonly onView: (dispute: DisputeRecord) => void;
  readonly onCancel: (dispute: DisputeRecord) => void;
  readonly onDelete: (dispute: DisputeRecord) => void;
}

function partyLabel(tab: DisputeTab): string {
  return tab === "mine" ? RETURNS_COPY.SUPPLIER : RETURNS_COPY.CUSTOMER;
}

function ReturnsHead({ tab }: { readonly tab: DisputeTab }) {
  const labels = [
    RETURNS_COPY.DISPUTE_ID,
    RETURNS_COPY.ORDER_ID,
    partyLabel(tab),
    RETURNS_COPY.ISSUE,
    RETURNS_COPY.STATUS,
    RETURNS_COPY.REGISTERED,
    RETURNS_COPY.ACTION,
  ];
  return (
    <thead
      role="rowgroup"
      className="sr-only @min-[960px]:not-sr-only @min-[960px]:block"
    >
      <tr
        role="row"
        className={cn(RETURNS_ROW_CLASSES, "rounded-t-[12px] bg-[#f6fbff]")}
      >
        {labels.map((label) => (
          <th
            key={label}
            role="columnheader"
            scope="col"
            className="px-2.5 py-3 text-left text-[16px] font-normal whitespace-nowrap text-black last:text-center"
          >
            {label}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function DisputeBadge({
  status,
}: {
  readonly status: DisputeRecord["status"];
}) {
  return (
    <span
      className={cn(
        INTER_CLASSES,
        "inline-flex rounded-full px-2.5 py-0.5 text-[12px] leading-4 whitespace-nowrap",
        RETURNS_BADGE_CLASSES[status]
      )}
    >
      {RETURNS_STATUS_LABELS[status]}
    </span>
  );
}

function DisputeRow({
  dispute,
  tab,
  onView,
  onCancel,
  onDelete,
}: {
  readonly dispute: DisputeRecord;
  readonly tab: DisputeTab;
  readonly onView: (dispute: DisputeRecord) => void;
  readonly onCancel: (dispute: DisputeRecord) => void;
  readonly onDelete: (dispute: DisputeRecord) => void;
}) {
  return (
    <tr
      role="row"
      className={cn(
        "relative flex flex-col gap-2 border-b border-[#e4e4e4] p-4 transition-colors hover:bg-[#fafcfb] @min-[960px]:gap-0 @min-[960px]:py-0",
        RETURNS_ROW_CLASSES
      )}
    >
      <th
        role="rowheader"
        scope="row"
        className="pb-1 text-left font-normal whitespace-nowrap text-[#0c0c0c] @min-[960px]:px-2.5 @min-[960px]:py-6"
      >
        {dispute.id}
      </th>
      <td
        role="cell"
        data-label={RETURNS_COPY.ORDER_ID}
        className={cn(
          RETURNS_CELL_CLASSES,
          MANROPE_CLASSES,
          "font-medium leading-[normal] text-[#1b1d0e]"
        )}
      >
        {dispute.orderId}
      </td>
      <td
        role="cell"
        data-label={partyLabel(tab)}
        className={cn(RETURNS_CELL_CLASSES, "text-[#171717]")}
      >
        {dispute.party}
      </td>
      <td
        role="cell"
        data-label={RETURNS_COPY.ISSUE}
        className={cn(RETURNS_CELL_CLASSES, "text-[#171717]")}
      >
        {dispute.issue}
      </td>
      <td
        role="cell"
        data-label={RETURNS_COPY.STATUS}
        className={RETURNS_CELL_CLASSES}
      >
        <DisputeBadge status={dispute.status} />
      </td>
      <td
        role="cell"
        data-label={RETURNS_COPY.REGISTERED}
        className={cn(RETURNS_CELL_CLASSES, "text-[#525252]")}
      >
        {dispute.registeredAt}
      </td>
      <td
        role="cell"
        className="absolute top-2.5 right-2.5 @min-[960px]:static @min-[960px]:text-center"
      >
        <ReturnActionsMenu
          dispute={dispute}
          onView={onView}
          onCancel={onCancel}
          onDelete={onDelete}
        />
      </td>
    </tr>
  );
}

export function ReturnsTable({
  disputes,
  tab,
  viewKey,
  onView,
  onCancel,
  onDelete,
}: ReturnsTableProps) {
  return (
    <table
      role="table"
      aria-label={RETURNS_COPY.TABLE_LABEL}
      className={cn(ROBOTO_CLASSES, "block w-full text-[16px] leading-6")}
    >
      <ReturnsHead tab={tab} />
      <tbody
        key={viewKey}
        role="rowgroup"
        className={cn("block", ENTER_ANIMATION_CLASSES)}
      >
        {disputes.map((dispute) => (
          <DisputeRow
            key={dispute.id}
            dispute={dispute}
            tab={tab}
            onView={onView}
            onCancel={onCancel}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </table>
  );
}
