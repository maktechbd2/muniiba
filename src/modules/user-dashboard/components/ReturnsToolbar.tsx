"use client";

import type { ChangeEvent } from "react";
import Image from "next/image";
import {
  RETURNS_ASSETS,
  RETURNS_COPY,
  RETURNS_FILTERS,
  RETURNS_IDS,
  RETURNS_SIZES,
} from "../returns-constants";
import type { DisputeFilter, DisputeTab } from "../returns-data";
import {
  PLEX_CLASSES,
  RETURNS_FILTER_CLASSES,
  RETURNS_CUSTOMER_TAB_RADIUS_CLASSES,
  RETURNS_MY_TAB_RADIUS_CLASSES,
  RETURNS_NEW_BUTTON_CLASSES,
  RETURNS_TAB_ACTIVE_CLASSES,
  RETURNS_TAB_IDLE_CLASSES,
} from "../returns-styles";

interface ReturnsToolbarProps {
  readonly tab: DisputeTab;
  readonly filter: DisputeFilter;
  readonly onTabChange: (tab: DisputeTab) => void;
  readonly onFilterChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  readonly onCreate: () => void;
}

export function ReturnsToolbar({
  tab,
  filter,
  onTabChange,
  onFilterChange,
  onCreate,
}: ReturnsToolbarProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dispute requests">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "mine"}
          className={`${
            tab === "mine" ? RETURNS_TAB_ACTIVE_CLASSES : RETURNS_TAB_IDLE_CLASSES
          } ${RETURNS_MY_TAB_RADIUS_CLASSES}`}
          onClick={() => onTabChange("mine")}
        >
          {RETURNS_COPY.MY_REQUEST}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "customer"}
          className={`${
            tab === "customer"
              ? RETURNS_TAB_ACTIVE_CLASSES
              : RETURNS_TAB_IDLE_CLASSES
          } ${RETURNS_CUSTOMER_TAB_RADIUS_CLASSES}`}
          onClick={() => onTabChange("customer")}
        >
          {RETURNS_COPY.CUSTOMER_REQUEST}
        </button>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <div className="flex items-center gap-4">
          <label
            htmlFor={RETURNS_IDS.FILTER}
            className={`${PLEX_CLASSES} text-[12px] leading-4 font-semibold tracking-normal text-[#757575] uppercase`}
          >
            {RETURNS_COPY.SORT_BY}
          </label>
          <div className="relative">
            <select
              id={RETURNS_IDS.FILTER}
              aria-label={RETURNS_COPY.FILTER_ARIA}
              value={filter}
              onChange={onFilterChange}
              className={RETURNS_FILTER_CLASSES}
            >
              {RETURNS_FILTERS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <Image
              src={RETURNS_ASSETS.CHEVRON}
              alt=""
              width={RETURNS_SIZES.CHEVRON_PX}
              height={RETURNS_SIZES.CHEVRON_PX}
              unoptimized
              className="pointer-events-none absolute top-1/2 right-2 size-[21px] -translate-y-1/2"
            />
          </div>
        </div>
        {tab === "mine" ? (
          <button
            type="button"
            onClick={onCreate}
            className={RETURNS_NEW_BUTTON_CLASSES}
          >
            {RETURNS_COPY.NEW_DISPUTE}
            <Image
              src={RETURNS_ASSETS.PLUS}
              alt=""
              width={RETURNS_SIZES.PLUS_PX}
              height={RETURNS_SIZES.PLUS_PX}
              unoptimized
              className="size-6"
            />
          </button>
        ) : null}
      </div>
    </div>
  );
}
