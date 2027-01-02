"use client";

import Link from "next/link";
import { ChevronDown, Funnel, Plus } from "lucide-react";
import { Select } from "@/shared/ui";
import { DASHBOARD_ICON, DASHBOARD_ROUTES } from "../constants";
import {
  PROMO_COPY,
  PROMO_IDS,
  PROMO_STATUS_FILTERS,
  PROMO_TYPE_FILTERS,
} from "../promo-constants";
import type { PromoStatusFilter, PromoTypeFilter } from "../promo-data";
import {
  PROMO_CREATE_BUTTON_CLASSES,
  PROMO_STATUS_FILTER_CLASSES,
  PROMO_TYPE_FILTER_CLASSES,
} from "../promo-styles";

interface PromoToolbarProps {
  readonly statusFilter: PromoStatusFilter;
  readonly typeFilter: PromoTypeFilter;
  readonly onStatusChange: (value: string) => void;
  readonly onTypeChange: (value: string) => void;
}

export function PromoCreateButton() {
  return (
    <Link href={`${DASHBOARD_ROUTES.PROMO}/new`} className={PROMO_CREATE_BUTTON_CLASSES}>
      <Plus
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className="size-5"
      />
      {PROMO_COPY.CREATE}
    </Link>
  );
}

export function PromoFilters({
  statusFilter,
  typeFilter,
  onStatusChange,
  onTypeChange,
}: PromoToolbarProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative w-full sm:w-[136px]">
        <Funnel
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2"
        />
        <Select
          id={PROMO_IDS.STATUS_FILTER}
          aria-label={PROMO_COPY.STATUS_FILTER_ARIA}
          value={statusFilter}
          options={PROMO_STATUS_FILTERS}
          onValueChange={onStatusChange}
          className={PROMO_STATUS_FILTER_CLASSES}
          icon={
            <ChevronDown
              aria-hidden
              strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
              className="size-4 shrink-0"
            />
          }
        />
      </div>
      <div className="relative w-full sm:w-[149px]">
        <Select
          id={PROMO_IDS.TYPE_FILTER}
          aria-label={PROMO_COPY.TYPE_FILTER_ARIA}
          value={typeFilter}
          options={PROMO_TYPE_FILTERS}
          onValueChange={onTypeChange}
          className={PROMO_TYPE_FILTER_CLASSES}
          icon={
            <ChevronDown
              aria-hidden
              strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
              className="size-4 shrink-0"
            />
          }
        />
      </div>
    </div>
  );
}
