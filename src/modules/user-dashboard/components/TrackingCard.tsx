"use client";

import { Save, Truck } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON } from "../constants";
import { useTrackingForm } from "../hooks/useSaleDetails";
import { SALES_COPY, SALES_RULES } from "../sales-constants";
import {
  TRACKING_BUTTON_CLASSES,
  TRACKING_INPUT_CLASSES,
} from "../sales-styles";
import { formatEstimatedDelivery } from "../sales-utils";
import { INTER_CLASSES } from "../styles";
import type { SaleOrder } from "../types";

type TrackingForm = ReturnType<typeof useTrackingForm>;

function TrackingHeader({
  headingId,
  delivery,
}: {
  readonly headingId: string;
  readonly delivery: string | null;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[#ecece7] px-4 py-4 sm:px-6">
      <h3
        id={headingId}
        className="flex items-center gap-2.5 text-[15px] leading-[19.5px] font-semibold tracking-[-0.01em] text-[#181a18]"
      >
        <Truck
          aria-hidden
          strokeWidth={DASHBOARD_ICON.THIN_STROKE_WIDTH}
          className="size-4 shrink-0 text-[#5c5e59] sm:size-[18px]"
        />
        {SALES_COPY.TRACKING_TITLE}
      </h3>
      {delivery && (
        <p className="text-[13px] leading-[17px] text-[#6a6b66]">
          {formatEstimatedDelivery(delivery)}
        </p>
      )}
    </div>
  );
}

function TrackingField({ form }: { readonly form: TrackingForm }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <label
        htmlFor={form.inputId}
        className="text-[13px] leading-[17px] font-medium text-[#222422]"
      >
        {SALES_COPY.TRACKING_LABEL}
      </label>
      <input
        id={form.inputId}
        type="text"
        autoComplete="off"
        spellCheck={false}
        maxLength={SALES_RULES.MAX_TRACKING_LENGTH}
        placeholder={SALES_COPY.TRACKING_PLACEHOLDER}
        value={form.value}
        disabled={!form.isEditable}
        aria-invalid={form.hasError}
        aria-describedby={form.message ? form.messageId : undefined}
        onChange={form.handleChange}
        className={TRACKING_INPUT_CLASSES}
      />
    </div>
  );
}

function TrackingMessage({ form }: { readonly form: TrackingForm }) {
  return (
    <p
      id={form.messageId}
      role={form.hasError ? "alert" : "status"}
      className={cn(
        "text-[13px] leading-[18px] empty:hidden",
        form.hasError && "text-[#a54337]",
        !form.hasError && (form.isEditable ? "text-[#007a33]" : "text-[#6a6b66]")
      )}
    >
      {form.message}
    </p>
  );
}

export function TrackingCard({ order }: { readonly order: SaleOrder }) {
  const form = useTrackingForm(order.id, order.status);
  const headingId = `${form.inputId}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        INTER_CLASSES,
        "min-w-0 @min-[700px]:col-span-2 @min-[1200px]:col-span-1 @min-[1200px]:p-3"
      )}
    >
      <div className="overflow-hidden rounded-[12px] border border-[#e4e4df] bg-white shadow-[0px_1px_2px_#00000008]">
        <TrackingHeader
          headingId={headingId}
          delivery={order.status === "cancelled" ? null : order.estimatedDelivery}
        />
        <form
          noValidate
          onSubmit={form.handleSubmit}
          className="flex flex-col gap-2.5 p-4 sm:px-6 sm:py-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
            <TrackingField form={form} />
            <button
              type="submit"
              disabled={!form.isEditable}
              className={TRACKING_BUTTON_CLASSES}
            >
              <Save
                aria-hidden
                strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
                className="size-3.5 shrink-0 sm:size-[15px]"
              />
              {SALES_COPY.TRACKING_CTA}
            </button>
          </div>
          <TrackingMessage form={form} />
        </form>
      </div>
    </section>
  );
}
