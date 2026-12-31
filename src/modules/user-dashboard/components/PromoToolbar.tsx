"use client";

import type { ChangeEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { DASHBOARD_ROUTES } from "../constants";
import {
  PROMO_ASSETS,
  PROMO_COPY,
  PROMO_IDS,
  PROMO_SIZES,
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
  readonly onStatusChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  readonly onTypeChange: (event: ChangeEvent<HTMLSelectElement>) => void;
}

export function PromoCreateButton() {
  return (
    <Link href={`${DASHBOARD_ROUTES.PROMO}/new`} className={PROMO_CREATE_BUTTON_CLASSES}>
      <Image
        src={PROMO_ASSETS.PLUS}
        alt=""
        width={PROMO_SIZES.PLUS_PX}
        height={PROMO_SIZES.PLUS_PX}
        unoptimized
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
        <Image
          src={PROMO_ASSETS.FILTER}
          alt=""
          width={PROMO_SIZES.FILTER_PX}
          height={PROMO_SIZES.FILTER_PX}
          unoptimized
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
        />
        <select
          id={PROMO_IDS.STATUS_FILTER}
          aria-label={PROMO_COPY.STATUS_FILTER_ARIA}
          value={statusFilter}
          onChange={onStatusChange}
          className={PROMO_STATUS_FILTER_CLASSES}
        >
          {PROMO_STATUS_FILTERS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <Image
          src={PROMO_ASSETS.CHEVRON}
          alt=""
          width={PROMO_SIZES.CHEVRON_PX}
          height={PROMO_SIZES.CHEVRON_PX}
          unoptimized
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
        />
      </div>
      <div className="relative w-full sm:w-[149px]">
        <select
          id={PROMO_IDS.TYPE_FILTER}
          aria-label={PROMO_COPY.TYPE_FILTER_ARIA}
          value={typeFilter}
          onChange={onTypeChange}
          className={PROMO_TYPE_FILTER_CLASSES}
        >
          {PROMO_TYPE_FILTERS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <Image
          src={PROMO_ASSETS.CHEVRON_ALT}
          alt=""
          width={PROMO_SIZES.CHEVRON_PX}
          height={PROMO_SIZES.CHEVRON_PX}
          unoptimized
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
        />
      </div>
    </div>
  );
}
