import { cn } from "@/shared/utils/cn";
import { EARNINGS_COPY } from "../earnings-constants";
import type { PaymentRecord } from "../earnings-data";
import {
  EARNINGS_HISTORY_ROW_CLASSES,
  EARNINGS_PAGE_BUTTON_CLASSES,
  MANROPE_CLASSES,
} from "../earnings-styles";
import {
  formatEarningsMoney,
  formatPaymentDate,
  type PaymentPageResult,
} from "../earnings-utils";
import { ENTER_ANIMATION_CLASSES, FRAUNCES_CLASSES } from "../styles";

const COLUMNS = [
  EARNINGS_COPY.DATE,
  EARNINGS_COPY.TYPE,
  EARNINGS_COPY.ACCOUNT_TYPE,
  EARNINGS_COPY.ACCOUNT_NUMBER,
  EARNINGS_COPY.AMOUNT,
  EARNINGS_COPY.STATUS,
] as const;

const CELL_CLASSES =
  "flex min-w-0 items-center justify-between gap-3 text-right before:text-[#616874] before:content-[attr(data-label)] @min-[900px]:block @min-[900px]:px-2 @min-[900px]:py-2 @min-[900px]:text-left @min-[900px]:before:content-none";

function paymentValues(payment: PaymentRecord): readonly string[] {
  return [
    formatPaymentDate(payment.dateIso),
    payment.type,
    payment.accountType,
    payment.accountNumber,
    formatEarningsMoney(payment.amountMinor),
    payment.status,
  ];
}

function PaymentRow({ payment }: { readonly payment: PaymentRecord }) {
  const values = paymentValues(payment);

  return (
    <tr
      role="row"
      className={cn(
        "flex flex-col gap-2 px-3 py-3 @min-[900px]:grid @min-[900px]:grid-cols-6 @min-[900px]:items-center @min-[900px]:gap-0 @min-[900px]:px-2",
        EARNINGS_HISTORY_ROW_CLASSES
      )}
    >
      {COLUMNS.map((label, index) => (
        <td
          key={label}
          role="cell"
          data-label={label}
          className={cn(
            CELL_CLASSES,
            MANROPE_CLASSES,
            "text-[14px] text-black sm:text-[16px]",
            label === EARNINGS_COPY.STATUS &&
              (payment.status === "Approved"
                ? "text-[#1f8a4c]"
                : "text-[#a35a00]")
          )}
        >
          {values[index]}
        </td>
      ))}
    </tr>
  );
}

interface PaymentHistoryProps {
  readonly result: PaymentPageResult;
  readonly viewKey: string;
  readonly onPrevious: () => void;
  readonly onNext: () => void;
}

export function PaymentHistory({
  result,
  viewKey,
  onPrevious,
  onNext,
}: PaymentHistoryProps) {
  return (
    <section className={cn(ENTER_ANIMATION_CLASSES, "flex flex-col gap-5")}>
      <h2 className={cn(FRAUNCES_CLASSES, "text-[20px] text-black sm:text-[24px]")}>
        {EARNINGS_COPY.HISTORY_HEADING}
      </h2>
      <div className="overflow-hidden rounded-[8px] bg-white">
        <table
          role="table"
          aria-label={EARNINGS_COPY.TABLE_LABEL}
          className="block w-full"
        >
          <thead role="rowgroup" className="hidden @min-[900px]:block">
            <tr role="row" className="grid grid-cols-6 px-2">
              {COLUMNS.map((label) => (
                <th
                  key={label}
                  role="columnheader"
                  className={cn(
                    MANROPE_CLASSES,
                    "px-2 py-2 text-left text-[16px] font-normal text-black sm:text-[18px]"
                  )}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody key={viewKey} role="rowgroup" className="block">
            {result.items.map((payment) => (
              <PaymentRow key={payment.id} payment={payment} />
            ))}
          </tbody>
        </table>
        <nav
          aria-label={EARNINGS_COPY.PAGINATION_LABEL}
          className="flex flex-col items-center justify-between gap-3 px-3 py-4 sm:flex-row"
        >
          <p
            aria-live="polite"
            className={cn(MANROPE_CLASSES, "text-[14px] text-[#5c6560]")}
          >
            {result.summary}
          </p>
          <div className="flex w-full gap-2 sm:w-auto">
            <button
              type="button"
              disabled={!result.hasPrevious}
              onClick={onPrevious}
              className={EARNINGS_PAGE_BUTTON_CLASSES}
            >
              {EARNINGS_COPY.PREVIOUS}
            </button>
            <button
              type="button"
              disabled={!result.hasNext}
              onClick={onNext}
              className={EARNINGS_PAGE_BUTTON_CLASSES}
            >
              {EARNINGS_COPY.NEXT}
            </button>
          </div>
        </nav>
      </div>
    </section>
  );
}
