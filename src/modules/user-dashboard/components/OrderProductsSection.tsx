import { cn } from "@/shared/utils/cn";
import { ORDER_DETAILS_COPY, ORDER_DETAILS_IDS } from "../constants";
import { formatQuantity, getLineTotal } from "../order-details-utils";
import { PRODUCT_ROW_CLASSES, ROBOTO_CLASSES } from "../styles";
import type { OrderLine } from "../types";
import { formatOrderTotal } from "../utils";
import { DetailsSectionHeading } from "./DetailsSectionHeading";

interface ProductColumn {
  readonly label: string;
  readonly getValue: (line: OrderLine) => string;
  readonly className: string;
}

const PRODUCT_COLUMN_LABEL = "Product";

const DETAIL_COLUMNS: readonly ProductColumn[] = [
  {
    label: "Category",
    getValue: (line) => line.category,
    className: "text-[#0c0c0c]",
  },
  {
    label: "Color",
    getValue: (line) => line.color,
    className: "text-[#0c0c0c]",
  },
  {
    label: "Size",
    getValue: (line) => line.size,
    className: "text-[#373737]",
  },
  {
    label: "Qty",
    getValue: (line) => formatQuantity(line.quantity),
    className: "text-[#171717]",
  },
  {
    label: "Unit",
    getValue: (line) => formatOrderTotal(line.unitMinor),
    className: "text-[#171717]",
  },
  {
    label: "Total",
    getValue: (line) => formatOrderTotal(getLineTotal(line)),
    className: "text-[#525252]",
  },
];

const COLUMN_LABELS = [
  PRODUCT_COLUMN_LABEL,
  ...DETAIL_COLUMNS.map((column) => column.label),
];

const CELL_CLASSES = "@min-[700px]:px-2.5 @min-[700px]:py-6";

function ProductsHead() {
  return (
    <thead
      role="rowgroup"
      className="sr-only @min-[700px]:not-sr-only @min-[700px]:block"
    >
      <tr role="row" className={cn(PRODUCT_ROW_CLASSES, "bg-[#f6fbff]")}>
        {COLUMN_LABELS.map((label) => (
          <th
            key={label}
            role="columnheader"
            scope="col"
            className="px-2.5 py-3 text-left text-[13px] @min-[880px]:text-[16px] font-normal whitespace-nowrap text-black uppercase"
          >
            {label}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function ProductRow({ line }: { readonly line: OrderLine }) {
  return (
    <tr
      role="row"
      className={cn(
        "flex flex-col gap-2 border-b border-[#e4e4e4] p-4 transition-colors last:border-b-0 hover:bg-[#fafcfb] @min-[700px]:gap-0 @min-[700px]:py-0 @min-[700px]:last:border-b",
        PRODUCT_ROW_CLASSES
      )}
    >
      <th
        role="rowheader"
        scope="row"
        className={cn(
          CELL_CLASSES,
          "pb-1 text-left leading-[19px] font-semibold text-black @min-[700px]:py-[23.5px]"
        )}
      >
        <span className="block @min-[1400px]:max-w-[158px]">
          {line.product}
        </span>
      </th>
      {DETAIL_COLUMNS.map((column) => (
        <td
          key={column.label}
          role="cell"
          data-label={column.label}
          className={cn(
            CELL_CLASSES,
            "flex justify-between gap-4 before:text-[#616874] before:content-[attr(data-label)] @min-[700px]:block @min-[700px]:before:content-none",
            column.className
          )}
        >
          {column.getValue(line)}
        </td>
      ))}
    </tr>
  );
}

export function OrderProductsSection({
  lines,
}: {
  readonly lines: readonly OrderLine[];
}) {
  return (
    <section
      aria-labelledby={ORDER_DETAILS_IDS.PRODUCTS_HEADING}
      className="flex flex-col gap-4 sm:gap-6"
    >
      <DetailsSectionHeading
        id={ORDER_DETAILS_IDS.PRODUCTS_HEADING}
        eyebrow={ORDER_DETAILS_COPY.PRODUCTS_EYEBROW}
        title={ORDER_DETAILS_COPY.PRODUCTS_HEADING}
      />
      <table
        role="table"
        aria-labelledby={ORDER_DETAILS_IDS.PRODUCTS_HEADING}
        className={cn(
          ROBOTO_CLASSES,
          "block w-full overflow-hidden rounded-[12px] bg-white text-[15px] leading-6 @min-[1000px]:text-[16px]"
        )}
      >
        <ProductsHead />
        <tbody role="rowgroup" className="block">
          {lines.map((line) => (
            <ProductRow key={line.id} line={line} />
          ))}
        </tbody>
      </table>
    </section>
  );
}
