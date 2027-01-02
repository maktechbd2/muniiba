import { cn } from "@/shared/utils/cn";
import { PROMO_COPY, PROMO_STATUS_LABELS } from "../promo-constants";
import type { PromoCodeRecord } from "../promo-data";
import {
  INTER_CLASSES,
  PROMO_BADGE_CLASSES,
  PROMO_CELL_CLASSES,
  PROMO_ROW_CLASSES,
  ROBOTO_CLASSES,
} from "../promo-styles";
import { ENTER_ANIMATION_CLASSES } from "../styles";
import {
  formatPromoDiscountValue,
  formatPromoExpiry,
  formatPromoMinOrder,
  formatPromoTypeLabel,
  formatPromoUsageLimit,
  formatPromoUsedCount,
} from "../promo-utils";
import { PromoActionsMenu } from "./PromoActionsMenu";

interface PromoTableProps {
  readonly codes: readonly PromoCodeRecord[];
  readonly viewKey: string;
  readonly onView: (promo: PromoCodeRecord) => void;
  readonly onToggle: (promo: PromoCodeRecord) => void;
  readonly onDelete: (promo: PromoCodeRecord) => void;
}

const HEADERS = [
  PROMO_COPY.CODE,
  PROMO_COPY.DISCOUNT_TYPE,
  PROMO_COPY.DISCOUNT_VALUE,
  PROMO_COPY.MIN_ORDER,
  PROMO_COPY.USAGE_LIMIT,
  PROMO_COPY.USED_COUNT,
  PROMO_COPY.STATUS,
  PROMO_COPY.EXPIRY_DATE,
  PROMO_COPY.ACTION,
] as const;

function PromoHead() {
  return (
    <thead
      role="rowgroup"
      className="sr-only @min-[1000px]:not-sr-only @min-[1000px]:block"
    >
      <tr
        role="row"
        className={cn(PROMO_ROW_CLASSES, "rounded-t-[12px] bg-[#f6fbff]")}
      >
        {HEADERS.map((label) => (
          <th
            key={label}
            role="columnheader"
            scope="col"
            className={`${ROBOTO_CLASSES} px-2.5 py-3 text-left text-[16px] leading-6 font-normal whitespace-nowrap text-black last:text-center`}
          >
            {label}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function PromoBadge({ status }: { readonly status: PromoCodeRecord["status"] }) {
  return (
    <span
      className={cn(
        INTER_CLASSES,
        "inline-flex h-[22px] items-center justify-center rounded-[55px] px-[9px] py-[3px] text-[12px] leading-4 font-medium capitalize whitespace-nowrap",
        PROMO_BADGE_CLASSES[status]
      )}
    >
      {PROMO_STATUS_LABELS[status]}
    </span>
  );
}

function PromoRow({
  promo,
  onView,
  onToggle,
  onDelete,
}: {
  readonly promo: PromoCodeRecord;
  readonly onView: (promo: PromoCodeRecord) => void;
  readonly onToggle: (promo: PromoCodeRecord) => void;
  readonly onDelete: (promo: PromoCodeRecord) => void;
}) {
  const used = formatPromoUsedCount(promo);
  return (
    <tr
      role="row"
      className={cn(
        "relative flex flex-col gap-2 border-b border-[#e4e4e4] p-4 transition-colors hover:bg-[#fafcfb] @min-[1000px]:gap-0 @min-[1000px]:py-0",
        PROMO_ROW_CLASSES
      )}
    >
      <th
        role="rowheader"
        scope="row"
        className={`${ROBOTO_CLASSES} pb-1 text-left text-[16px] leading-6 font-normal whitespace-nowrap text-[#0c0c0c] @min-[1000px]:px-2.5 @min-[1000px]:py-6`}
      >
        {promo.code}
      </th>
      <td
        role="cell"
        data-label={PROMO_COPY.DISCOUNT_TYPE}
        className={cn(PROMO_CELL_CLASSES, ROBOTO_CLASSES, "text-[16px] leading-6 text-[#0c0c0c]")}
      >
        {formatPromoTypeLabel(promo.discountType)}
      </td>
      <td
        role="cell"
        data-label={PROMO_COPY.DISCOUNT_VALUE}
        className={cn(PROMO_CELL_CLASSES, ROBOTO_CLASSES, "text-[16px] leading-6 text-black")}
      >
        {formatPromoDiscountValue(promo)}
      </td>
      <td
        role="cell"
        data-label={PROMO_COPY.MIN_ORDER}
        className={cn(PROMO_CELL_CLASSES, ROBOTO_CLASSES, "text-[16px] leading-6 text-[#373737]")}
      >
        {formatPromoMinOrder(promo)}
      </td>
      <td
        role="cell"
        data-label={PROMO_COPY.USAGE_LIMIT}
        className={cn(PROMO_CELL_CLASSES, ROBOTO_CLASSES, "text-[16px] leading-6 text-[#373737]")}
      >
        {formatPromoUsageLimit(promo)}
      </td>
      <td
        role="cell"
        data-label={PROMO_COPY.USED_COUNT}
        className={cn(PROMO_CELL_CLASSES, ROBOTO_CLASSES, "text-[16px] leading-6 text-[#373737]")}
      >
        <span className="sr-only">{`${used.used}${used.limit}`}</span>
        <span aria-hidden="true">
          {used.used}
          <span className="text-[#6c6969]">{used.limit}</span>
        </span>
      </td>
      <td role="cell" data-label={PROMO_COPY.STATUS} className={PROMO_CELL_CLASSES}>
        <PromoBadge status={promo.status} />
      </td>
      <td
        role="cell"
        data-label={PROMO_COPY.EXPIRY_DATE}
        className={cn(PROMO_CELL_CLASSES, INTER_CLASSES, "text-[16px] leading-6 text-[#364153]")}
      >
        {formatPromoExpiry(promo.expiryDate)}
      </td>
      <td
        role="cell"
        className="absolute top-2.5 right-2.5 @min-[1000px]:static @min-[1000px]:text-center"
      >
        <PromoActionsMenu
          promo={promo}
          onView={onView}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      </td>
    </tr>
  );
}

export function PromoTable({
  codes,
  viewKey,
  onView,
  onToggle,
  onDelete,
}: PromoTableProps) {
  return (
    <table
      role="table"
      aria-label={PROMO_COPY.TABLE_LABEL}
      className="block w-full text-[16px] leading-6"
    >
      <PromoHead />
      <tbody
        key={viewKey}
        role="rowgroup"
        className={cn("block", ENTER_ANIMATION_CLASSES)}
      >
        {codes.map((promo) => (
          <PromoRow
            key={promo.id}
            promo={promo}
            onView={onView}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </table>
  );
}
