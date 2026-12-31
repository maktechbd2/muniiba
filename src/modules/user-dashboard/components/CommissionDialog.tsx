"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, ORDERS_COPY } from "../constants";
import {
  COMMISSION_EXAMPLE,
  COMMISSION_RATES,
  EARNINGS_COPY,
  EARNINGS_IDS,
} from "../earnings-constants";
import {
  EARNINGS_DIALOG_CLASSES,
  EARNINGS_DIALOG_CLOSE_CLASSES,
  MANROPE_CLASSES,
} from "../earnings-styles";
import { useReturnFocus } from "../hooks/useReturnFocus";
import { FRAUNCES_CLASSES, OVERLAY_CLASSES } from "../styles";

interface CommissionDialogProps {
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
}

function CommissionSection({
  title,
  children,
  titleClassName,
}: {
  readonly title: string;
  readonly children: ReactNode;
  readonly titleClassName?: string;
}) {
  return (
    <section className="flex flex-col gap-2">
      <h3
        className={cn(
          MANROPE_CLASSES,
          "text-[18px] leading-8 font-medium text-[#2f3d33] sm:text-[20px]",
          titleClassName
        )}
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

export function CommissionDialog({
  isOpen,
  onOpenChange,
}: CommissionDialogProps) {
  const returnFocus = useReturnFocus(EARNINGS_IDS.HEADING);

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Overlay className={OVERLAY_CLASSES} />
      {isOpen && (
        <Dialog.Content
          {...returnFocus}
          className={EARNINGS_DIALOG_CLASSES}
        >
          <div className="flex items-start justify-between gap-3">
            <Dialog.Title
              className={cn(
                FRAUNCES_CLASSES,
                "text-[20px] text-black sm:text-[24px]"
              )}
            >
              {EARNINGS_COPY.COMMISSION_TITLE}
            </Dialog.Title>
            <Dialog.Close
              aria-label={ORDERS_COPY.CLOSE_ARIA}
              className={EARNINGS_DIALOG_CLOSE_CLASSES}
            >
              <X
                aria-hidden
                strokeWidth={DASHBOARD_ICON.CLOSE_STROKE_WIDTH}
                className="size-4"
              />
            </Dialog.Close>
          </div>
          <CommissionSection title={EARNINGS_COPY.COMMISSION_INTRO}>
            <Dialog.Description
              className={cn(MANROPE_CLASSES, "text-[15px] leading-6 sm:text-[16px]")}
            >
              {EARNINGS_COPY.COMMISSION_BODY}
            </Dialog.Description>
          </CommissionSection>
          <CommissionSection title={EARNINGS_COPY.RATE_HEADING}>
            <ul className={cn(MANROPE_CLASSES, "list-disc pl-6 text-[15px] leading-6 sm:text-[16px]")}>
              {COMMISSION_RATES.map((rate) => (
                <li key={rate.label}>
                  <strong>{rate.label}</strong>
                  {rate.detail}
                </li>
              ))}
            </ul>
          </CommissionSection>
          <CommissionSection title={EARNINGS_COPY.HOW_HEADING}>
            <p className={cn(MANROPE_CLASSES, "text-[15px] leading-6 sm:text-[16px]")}>
              {EARNINGS_COPY.HOW_BODY}
            </p>
          </CommissionSection>
          <CommissionSection
            title={EARNINGS_COPY.EXAMPLE_HEADING}
            titleClassName="font-bold"
          >
            <p className={cn(MANROPE_CLASSES, "text-[15px] leading-6 sm:text-[16px]")}>
              {EARNINGS_COPY.EXAMPLE_BODY}
            </p>
            <ul className={cn(MANROPE_CLASSES, "list-disc pl-6 text-[15px] leading-6 font-bold sm:text-[16px]")}>
              {COMMISSION_EXAMPLE.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </CommissionSection>
          <p className={cn(MANROPE_CLASSES, "text-[15px] leading-6 sm:text-[16px]")}>
            {EARNINGS_COPY.COMMISSION_NOTE}
          </p>
        </Dialog.Content>
      )}
    </Dialog.Root>
  );
}
