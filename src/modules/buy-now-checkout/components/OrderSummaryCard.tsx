"use client";

import Image from "next/image";
import Link from "next/link";
import type { FormEvent } from "react";
import { ArrowRight, Tag, X } from "lucide-react";
import {
  CHECKOUT_COPY,
  CHECKOUT_COUNTS,
  CHECKOUT_IDS,
  CHECKOUT_PRICING,
  CHECKOUT_ROUTES,
} from "../constants";
import type {
  CheckoutOrderItem,
  OrderTotals,
  PromoCodeDefinition,
} from "../types";
import {
  formatCheckoutCurrency,
  formatItemUnitPrice,
  formatOrderTotalUsd,
} from "../utils";

export interface OrderSummaryCardProps {
  readonly items: readonly CheckoutOrderItem[];
  readonly totals: OrderTotals;
  readonly promoDraft: string;
  readonly appliedPromo: PromoCodeDefinition | null;
  readonly promoError: string | null;
  readonly onPromoDraftChange: (value: string) => void;
  readonly onApplyPromo: () => void;
  readonly onRemovePromo: () => void;
}

interface OrderItemRowProps {
  readonly item: CheckoutOrderItem;
}

function OrderItemRow({ item }: OrderItemRowProps) {
  return (
    <li className="flex items-center gap-[16px]">
      <div className="relative size-[72px] shrink-0 overflow-hidden rounded-[8px] bg-[#f5f2e9]">
        <Image
          src={item.imageSrc}
          alt={item.imageAlt}
          width={CHECKOUT_COUNTS.THUMBNAIL_SIZE}
          height={CHECKOUT_COUNTS.THUMBNAIL_SIZE}
          unoptimized
          className="size-full object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
        <p className="font-[family-name:var(--font-manrope)] text-[16px] font-bold leading-[1.35] text-[#1e2621]">
          {item.title}
        </p>
        <p className="flex items-center gap-[4px] font-[family-name:var(--font-public-sans)] text-[14px] leading-[20px]">
          <span className="font-normal text-[#5f6c72]">
            {item.quantity} {CHECKOUT_COPY.QTY_MULTIPLIER}
          </span>
          <span className="font-semibold text-[#5e7563]">
            {formatItemUnitPrice(item.displayPrice)}
          </span>
        </p>
      </div>
    </li>
  );
}

interface OrderPriceRowProps {
  readonly label: string;
  readonly value: string;
  readonly accent?: "default" | "discount";
}

function OrderPriceRow({
  label,
  value,
  accent = "default",
}: OrderPriceRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 text-[14px]">
      <span className="font-[family-name:var(--font-manrope)] font-normal text-[#5f6c72]">
        {label}
      </span>
      <span
        className={`font-[family-name:var(--font-public-sans)] font-medium leading-[20px] ${
          accent === "discount" ? "text-[#5e7563]" : "text-[#191c1f]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

interface PromoCodeSectionProps {
  readonly promoDraft: string;
  readonly appliedPromo: PromoCodeDefinition | null;
  readonly promoError: string | null;
  readonly onPromoDraftChange: (value: string) => void;
  readonly onApplyPromo: () => void;
  readonly onRemovePromo: () => void;
}

function PromoCodeSection({
  promoDraft,
  appliedPromo,
  promoError,
  onPromoDraftChange,
  onApplyPromo,
  onRemovePromo,
}: PromoCodeSectionProps) {
  const handlePromoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onApplyPromo();
  };

  return (
    <div className="flex w-full flex-col gap-[8px] pb-[8px]">
      <form
        onSubmit={handlePromoSubmit}
        noValidate
        className="flex w-full items-center gap-[8px]"
      >
        <input
          id={CHECKOUT_IDS.PROMO_CODE}
          type="text"
          value={promoDraft}
          onChange={(event) => onPromoDraftChange(event.target.value)}
          placeholder={CHECKOUT_COPY.PROMO_PLACEHOLDER}
          aria-label={CHECKOUT_COPY.PROMO_INPUT_ARIA}
          aria-invalid={Boolean(promoError)}
          aria-describedby={promoError ? CHECKOUT_IDS.PROMO_ERROR : undefined}
          className="h-[48px] min-w-0 flex-1 rounded-[8px] border border-[#bdc9cc] bg-white px-[17px] font-[family-name:var(--font-manrope)] text-[14px] font-normal text-[#191c1f] placeholder:text-[#6b7280] transition-colors duration-150 focus:border-[#5e7563] focus:outline-none"
        />
        <button
          type="submit"
          className="flex h-[48px] shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-[#5e7563] px-[20px] font-[family-name:var(--font-manrope)] text-[15px] font-normal leading-[24px] text-white transition-colors duration-200 hover:bg-[#4e6353] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:px-[24px] sm:text-[16px]"
        >
          {CHECKOUT_COPY.APPLY_CTA}
        </button>
      </form>

      {appliedPromo && (
        <div className="flex items-center justify-between rounded-[6px] bg-[#eff1ef] px-3 py-1.5 text-[13px] text-[#27312a]">
          <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-manrope)] font-medium">
            <Tag aria-hidden="true" className="size-3.5 text-[#5e7563]" />
            {appliedPromo.code} ({appliedPromo.label})
          </span>
          <button
            type="button"
            onClick={onRemovePromo}
            aria-label={CHECKOUT_COPY.REMOVE_PROMO_ARIA}
            className="inline-flex size-6 cursor-pointer items-center justify-center rounded text-[#5f6c72] transition-colors hover:bg-[#dfe4e0] hover:text-[#1e2621]"
          >
            <X aria-hidden="true" className="size-3.5" />
          </button>
        </div>
      )}

      {promoError && (
        <p
          id={CHECKOUT_IDS.PROMO_ERROR}
          role="alert"
          className="font-[family-name:var(--font-public-sans)] text-[12px] font-normal leading-[16px] text-[#b42318]"
        >
          {promoError}
        </p>
      )}
    </div>
  );
}

function OrderActionButtons() {
  return (
    <div className="flex w-full flex-col gap-[12px] sm:px-[5px]">
      <button
        type="submit"
        form={CHECKOUT_IDS.BILLING_FORM}
        className="flex h-[56px] w-full cursor-pointer items-center justify-center gap-[12px] rounded-[3px] bg-[#5e7563] px-[24px] font-[family-name:var(--font-public-sans)] text-[15px] font-bold tracking-[0.012em] text-white uppercase transition-colors duration-200 hover:bg-[#4e6353] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:px-[32px] sm:text-[16px]"
      >
        <span>{CHECKOUT_COPY.PLACE_ORDER_CTA}</span>
        <ArrowRight
          aria-hidden="true"
          strokeWidth={2}
          className="size-[20px] shrink-0 sm:size-[22px]"
        />
      </button>

      <Link
        href={CHECKOUT_ROUTES.ABAYA_DETAIL_BACK}
        className="flex h-[56px] w-full cursor-pointer items-center justify-center gap-[12px] rounded-[3px] border border-[#5e7563] bg-white px-[24px] font-[family-name:var(--font-public-sans)] text-[15px] font-bold tracking-[0.012em] text-[#5e7563] uppercase transition-colors duration-200 hover:bg-[#eff1ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:px-[32px] sm:text-[16px]"
      >
        {CHECKOUT_COPY.BACK_CTA}
      </Link>
    </div>
  );
}

export function OrderSummaryCard({
  items,
  totals,
  promoDraft,
  appliedPromo,
  promoError,
  onPromoDraftChange,
  onApplyPromo,
  onRemovePromo,
}: OrderSummaryCardProps) {
  const hasDiscount = totals.discount > CHECKOUT_PRICING.ZERO_AMOUNT;

  return (
    <aside
      aria-label={CHECKOUT_COPY.ORDER_SUMMARY_HEADING}
      className="w-full rounded-[4px] border border-[#e4e7e9] bg-white px-[20px] pb-[24px] sm:px-[23px]"
    >
      <div className="py-[20px]">
        <h2 className="font-[family-name:var(--font-public-sans)] text-[18px] font-medium leading-[24px] text-[#191c1f]">
          {CHECKOUT_COPY.ORDER_SUMMARY_HEADING}
        </h2>
      </div>

      <ul className="flex flex-col gap-[16px] pb-[24px]">
        {items.map((item) => (
          <OrderItemRow key={item.id} item={item} />
        ))}
      </ul>

      <div className="flex flex-col gap-[16px] pb-[24px]">
        <div className="flex flex-col gap-[12px] pb-[4px]">
          <OrderPriceRow
            label={CHECKOUT_COPY.SUBTOTAL_LABEL}
            value={formatCheckoutCurrency(totals.subtotal)}
          />
          <OrderPriceRow
            label={CHECKOUT_COPY.SHIPPING_LABEL}
            value={formatCheckoutCurrency(totals.shipping)}
          />
          {hasDiscount && appliedPromo && (
            <OrderPriceRow
              label={`${CHECKOUT_COPY.DISCOUNT_LABEL_PREFIX} (${appliedPromo.code})`}
              value={`-${formatCheckoutCurrency(totals.discount)}`}
              accent="discount"
            />
          )}
        </div>

        <PromoCodeSection
          promoDraft={promoDraft}
          appliedPromo={appliedPromo}
          promoError={promoError}
          onPromoDraftChange={onPromoDraftChange}
          onApplyPromo={onApplyPromo}
          onRemovePromo={onRemovePromo}
        />

        <hr className="w-full border-t border-[#e4e7e9]" />

        <div className="flex items-center justify-between gap-4 font-[family-name:var(--font-manrope)] font-medium text-[#191c1f]">
          <span className="text-[16px] leading-[1.5]">
            {CHECKOUT_COPY.TOTAL_LABEL}
          </span>
          <span className="text-[18px] leading-[28px] sm:text-[20px] sm:leading-[32px]">
            {formatOrderTotalUsd(totals.total)}
          </span>
        </div>
      </div>

      <OrderActionButtons />
    </aside>
  );
}
