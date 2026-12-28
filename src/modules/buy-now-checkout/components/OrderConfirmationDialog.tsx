"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { CHECKOUT_COPY, CHECKOUT_IDS, CHECKOUT_ROUTES } from "../constants";
import type { PlacedOrderSummary } from "../types";

export interface OrderConfirmationDialogProps {
  readonly order: PlacedOrderSummary | null;
  readonly onClose: () => void;
}

function isBackdropClick(event: MouseEvent<HTMLDivElement>): boolean {
  return (
    event.target instanceof HTMLElement &&
    event.target.id === CHECKOUT_IDS.CONFIRMATION_BACKDROP
  );
}

interface SummaryDetailRowProps {
  readonly label: string;
  readonly value: string;
  readonly emphasize?: boolean;
}

function SummaryDetailRow({
  label,
  value,
  emphasize = false,
}: SummaryDetailRowProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 text-[14px]">
      <span className="font-[family-name:var(--font-manrope)] text-[#5f6c72]">
        {label}
      </span>
      <span
        className={`text-right font-[family-name:var(--font-manrope)] ${
          emphasize
            ? "text-[16px] font-bold text-[#27312a]"
            : "font-medium text-[#1e2621]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export function OrderConfirmationDialog({
  order,
  onClose,
}: OrderConfirmationDialogProps) {
  if (!order) {
    return null;
  }

  return (
    <div
      id={CHECKOUT_IDS.CONFIRMATION_BACKDROP}
      role="dialog"
      aria-modal="true"
      aria-labelledby={CHECKOUT_IDS.CONFIRMATION_HEADING}
      onClick={(event) => {
        if (isBackdropClick(event)) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1b13]/45 p-4 backdrop-blur-[2px] animate-in fade-in duration-150"
    >
      <div className="relative flex w-full max-w-[480px] flex-col gap-[20px] rounded-[12px] border border-[#e4e7e9] bg-white p-[24px] shadow-xl sm:p-[28px]">
        <button
          type="button"
          onClick={onClose}
          aria-label={CHECKOUT_COPY.CONFIRMATION_CLOSE_ARIA}
          className="absolute right-[16px] top-[16px] flex size-[36px] cursor-pointer items-center justify-center rounded-full text-[#5f6c72] transition-colors hover:bg-[#eff1ef] hover:text-[#1e2621]"
        >
          <X aria-hidden="true" className="size-[18px]" />
        </button>

        <div className="flex flex-col items-start gap-[10px] pr-8">
          <div className="flex size-[44px] items-center justify-center rounded-full bg-[#eff1ef] text-[#5e7563]">
            <CheckCircle2 aria-hidden="true" className="size-[24px]" />
          </div>
          <h2
            id={CHECKOUT_IDS.CONFIRMATION_HEADING}
            className="font-[family-name:var(--font-fraunces)] text-[24px] font-semibold leading-[1.2] text-[#1e2621]"
            style={FRAUNCES_VARIATION_STYLE}
          >
            {CHECKOUT_COPY.CONFIRMATION_HEADING}
          </h2>
          <p className="font-[family-name:var(--font-manrope)] text-[14px] leading-[1.6] text-[#5f6c72]">
            {CHECKOUT_COPY.CONFIRMATION_SUBTITLE}
          </p>
        </div>

        <div className="flex flex-col gap-[10px] rounded-[8px] bg-[#f8f9f8] p-[16px]">
          <SummaryDetailRow
            label={CHECKOUT_COPY.CONFIRMATION_ORDER_LABEL}
            value={order.orderReference}
          />
          <SummaryDetailRow
            label={CHECKOUT_COPY.CONFIRMATION_CUSTOMER_LABEL}
            value={order.customerName}
          />
          <SummaryDetailRow
            label={CHECKOUT_COPY.CONFIRMATION_EMAIL_LABEL}
            value={order.email}
          />
          <SummaryDetailRow
            label={CHECKOUT_COPY.CONFIRMATION_SHIPPING_LABEL}
            value={order.shippingDestination}
          />
          <hr className="my-1 border-t border-[#e4e7e9]" />
          <SummaryDetailRow
            label={CHECKOUT_COPY.CONFIRMATION_TOTAL_LABEL}
            value={order.totalFormatted}
            emphasize
          />
        </div>

        <Link
          href={CHECKOUT_ROUTES.ABAYAS}
          className="flex h-[48px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-[6px] bg-[#5e7563] px-[20px] font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#4e6353]"
        >
          <span>{CHECKOUT_COPY.CONFIRMATION_CONTINUE_CTA}</span>
          <ArrowRight aria-hidden="true" className="size-[18px]" />
        </Link>
      </div>
    </div>
  );
}
