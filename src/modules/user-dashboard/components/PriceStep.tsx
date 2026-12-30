import { cn } from "@/shared/utils/cn";
import { ADD_LISTING_COPY } from "../add-listing-constants";
import {
  buildEarningsRows,
  estimateEarnings,
  formatEarningsNote,
} from "../add-listing-utils";
import {
  WIZARD_ASIDE_CLASSES,
  WIZARD_ASIDE_TITLE_CLASSES,
  WIZARD_INPUT_CLASSES,
} from "../styles";
import type { CommissionTier } from "../types";
import { formatOrderTotal } from "../utils";
import {
  buildDraftControlProps,
  DraftFieldShell,
  type DraftFieldProps,
  type DraftStepProps,
} from "./DraftField";

function PriceField({ form }: DraftStepProps) {
  const control: DraftFieldProps = {
    form,
    field: "price",
    label: ADD_LISTING_COPY.PRICE_LABEL,
    isRequired: true,
  };

  return (
    <div className="min-w-0 @min-[720px]:py-3.5">
      <DraftFieldShell
        {...control}
        labelClassName="min-h-0 text-[12px] leading-[15px] font-bold"
        badge={
          <span
            aria-hidden
            className="text-[10px] leading-[12px] font-bold text-[#5e7563] uppercase"
          >
            {ADD_LISTING_COPY.REQUIRED}
          </span>
        }
      >
        <div className="flex">
          <span
            aria-hidden
            className="flex w-10 shrink-0 items-center justify-center rounded-l-[8px] border border-r-0 border-[#e2e5df] bg-[#f7f8f5] text-[14px] leading-[21px] font-bold"
          >
            {ADD_LISTING_COPY.CURRENCY_SYMBOL}
          </span>
          <input
            {...buildDraftControlProps(control)}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder={ADD_LISTING_COPY.PRICE_PLACEHOLDER}
            className={cn(WIZARD_INPUT_CLASSES, "rounded-l-none")}
          />
        </div>
      </DraftFieldShell>
    </div>
  );
}

interface EarningsPanelProps {
  readonly price: string;
  readonly tier: CommissionTier;
}

function EarningsPanel({ price, tier }: EarningsPanelProps) {
  const estimate = estimateEarnings(price, tier.percent);

  return (
    <aside className={cn(WIZARD_ASIDE_CLASSES, "self-start rounded-[10px]")}>
      <h3 className={WIZARD_ASIDE_TITLE_CLASSES}>
        {ADD_LISTING_COPY.EARNINGS_TITLE}
      </h3>
      <dl className="pt-[13px] text-[12px] leading-[18px]">
        {buildEarningsRows(estimate, tier).map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-3 py-[7px]">
            <dt>{label}</dt>
            <dd className="text-right font-medium tabular-nums">{value}</dd>
          </div>
        ))}
        <div
          aria-live="polite"
          className="flex justify-between gap-3 border-t border-[#d7d0c3] py-[7px] text-[13px] leading-[19.5px] font-bold"
        >
          <dt>{ADD_LISTING_COPY.ESTIMATED_EARNINGS}</dt>
          <dd className="tabular-nums">
            {formatOrderTotal(estimate.earningsMinor)}
          </dd>
        </div>
      </dl>
      <p className="pt-[9px] text-[13px] leading-5 text-[#59645c] sm:text-[14px]">
        {formatEarningsNote(tier)}
      </p>
    </aside>
  );
}

export function PriceStep({
  form,
  tier,
}: DraftStepProps & { readonly tier: CommissionTier }) {
  return (
    <div className="grid gap-5 @min-[720px]:grid-cols-[minmax(0,1fr)_320px] @min-[720px]:gap-8 @min-[1100px]:grid-cols-[minmax(0,1fr)_428.5px]">
      <PriceField form={form} />
      <EarningsPanel price={form.draft.price} tier={tier} />
    </div>
  );
}
