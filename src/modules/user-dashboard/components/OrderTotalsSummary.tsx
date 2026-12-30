import { cn } from "@/shared/utils/cn";
import { ORDER_DETAILS_COPY } from "../constants";
import { buildSubtotalRows } from "../order-details-utils";
import { ROBOTO_CLASSES } from "../styles";
import type { OrderTotals } from "../types";
import { formatOrderTotal } from "../utils";

interface TotalRowProps {
  readonly label: string;
  readonly value: string;
  readonly className?: string;
}

function TotalRow({ label, value, className }: TotalRowProps) {
  return (
    <div
      className={cn(
        "col-span-2 grid grid-cols-subgrid items-center",
        className
      )}
    >
      <dt
        className={cn(
          ROBOTO_CLASSES,
          "text-[15px] leading-[normal] text-[#5c5e63] sm:text-[16px]"
        )}
      >
        {label}
      </dt>
      <dd className="text-right text-[20px] leading-[normal] text-[#5e7563] sm:text-[24px]">
        {value}
      </dd>
    </div>
  );
}

export function OrderTotalsSummary({
  totals,
}: {
  readonly totals: OrderTotals;
}) {
  return (
    <dl className="grid w-full grid-cols-[1fr_auto] gap-x-[17px] gap-y-1.5 font-medium whitespace-nowrap @min-[700px]:w-auto @min-[700px]:min-w-[213px] @min-[700px]:self-end">
      {buildSubtotalRows(totals).map((row) => (
        <TotalRow key={row.label} label={row.label} value={row.value} />
      ))}
      <TotalRow
        label={ORDER_DETAILS_COPY.TOTAL_LABEL}
        value={formatOrderTotal(totals.totalMinor)}
        className="mt-2 border-t border-black pt-[11px]"
      />
    </dl>
  );
}
