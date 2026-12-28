"use client";

import { Breadcrumb, type BreadcrumbItem } from "@/shared/ui";
import {
  SELLERS_FRAUNCES_STYLE,
  SELLERS_PAGE_COPY,
  SELLERS_PAGE_COUNTS,
  SELLERS_PAGE_IDS,
  SELLERS_PAGE_ROUTES,
} from "../constants";
import type { SellerDirectoryEntry } from "../types";
import { buildActiveSellerFilterSummary } from "../utils";
import { SellerCard } from "./SellerCard";

export interface SellerDirectoryGridProps {
  readonly sellers: readonly SellerDirectoryEntry[];
  readonly submittedQuery: string;
  readonly activeCategoryLabel: string | null;
  readonly hasActiveFilter: boolean;
  readonly isFollowing: (sellerId: string) => boolean;
  readonly onToggleFollow: (seller: SellerDirectoryEntry) => void;
  readonly onClearFilters: () => void;
}

interface ActiveSellerFilterBannerProps {
  readonly summary: string;
  readonly onClearFilters: () => void;
}

function ActiveSellerFilterBanner({
  summary,
  onClearFilters,
}: ActiveSellerFilterBannerProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#e3e6e3] bg-[#f7f4ed]/70 px-4 py-3">
      <p className="font-[family-name:var(--font-manrope)] text-[15px] text-[#36413a]">
        {SELLERS_PAGE_COPY.FILTER_RESULTS_PREFIX}{" "}
        <span className="font-semibold text-[#1e2621]">{summary}</span>
      </p>
      <button
        type="button"
        onClick={onClearFilters}
        className="cursor-pointer rounded-[6px] border border-[#5e7563] bg-[#eff1ef] px-3.5 py-1.5 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-[#27312a] transition-colors hover:bg-[#e1e7e2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563]"
      >
        {SELLERS_PAGE_COPY.CLEAR_FILTERS_CTA}
      </button>
    </div>
  );
}

function EmptySellersState({
  onClearFilters,
}: {
  readonly onClearFilters: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[8px] bg-[#f7f4ed] px-6 py-16 text-center">
      <p className="font-[family-name:var(--font-manrope)] text-[16px] text-[#4b514d] sm:text-[18px]">
        {SELLERS_PAGE_COPY.EMPTY_STATE_MESSAGE}
      </p>
      <button
        type="button"
        onClick={onClearFilters}
        className="cursor-pointer rounded-[8px] border border-[#5e7563] bg-[#5e7563] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-medium text-white transition-colors hover:bg-[#4e6353] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563] focus-visible:ring-offset-2"
      >
        {SELLERS_PAGE_COPY.CLEAR_FILTERS_CTA}
      </button>
    </div>
  );
}

function buildSellerBreadcrumbs(
  activeCategoryLabel: string | null,
  onClearFilters: () => void
): readonly BreadcrumbItem[] {
  if (!activeCategoryLabel) {
    return [
      { label: SELLERS_PAGE_COPY.BREADCRUMB_HOME, href: SELLERS_PAGE_ROUTES.HOME },
      { label: SELLERS_PAGE_COPY.HEADING },
    ];
  }

  return [
    { label: SELLERS_PAGE_COPY.BREADCRUMB_HOME, href: SELLERS_PAGE_ROUTES.HOME },
    { label: SELLERS_PAGE_COPY.HEADING, onClick: onClearFilters },
    { label: activeCategoryLabel },
  ];
}

function SellerDirectoryHeader({
  breadcrumbs,
}: {
  readonly breadcrumbs: readonly BreadcrumbItem[];
}) {
  return (
    <div className="flex flex-col gap-[12px] sm:gap-[16px]">
      <Breadcrumb items={breadcrumbs} />
      <h1
        id={SELLERS_PAGE_IDS.HEADING}
        className="font-[family-name:var(--font-fraunces)] text-[32px] font-semibold leading-tight text-[#1e2621] sm:text-[40px] xl:text-[48px] xl:leading-normal"
        style={SELLERS_FRAUNCES_STYLE}
      >
        {SELLERS_PAGE_COPY.HEADING}
      </h1>
      <p className="font-[family-name:var(--font-manrope)] text-[16px] font-normal leading-[1.6] text-[#4b514d] sm:text-[18px] xl:text-[20px] xl:leading-[32px]">
        {SELLERS_PAGE_COPY.SUBTITLE}
      </p>
    </div>
  );
}

export function SellerDirectoryGrid({
  sellers,
  submittedQuery,
  activeCategoryLabel,
  hasActiveFilter,
  isFollowing,
  onToggleFollow,
  onClearFilters,
}: SellerDirectoryGridProps) {
  const isEmpty = sellers.length === SELLERS_PAGE_COUNTS.EMPTY_COUNT;
  const filterSummary = buildActiveSellerFilterSummary(
    submittedQuery,
    activeCategoryLabel
  );
  const breadcrumbs = buildSellerBreadcrumbs(
    activeCategoryLabel,
    onClearFilters
  );

  return (
    <section
      id={SELLERS_PAGE_IDS.DIRECTORY_SECTION}
      aria-labelledby={SELLERS_PAGE_IDS.HEADING}
      className="mx-auto flex w-full max-w-[1536px] flex-col gap-[28px] px-4 pt-[28px] pb-[64px] sm:px-6 sm:pt-[36px] md:pb-[88px] xl:gap-[40px] xl:px-10 xl:pt-[48px] xl:pb-[116px] 2xl:px-0"
      data-node-id="81:6993"
    >
      <SellerDirectoryHeader breadcrumbs={breadcrumbs} />

      {hasActiveFilter && (
        <ActiveSellerFilterBanner
          summary={filterSummary}
          onClearFilters={onClearFilters}
        />
      )}

      {isEmpty ? (
        <EmptySellersState onClearFilters={onClearFilters} />
      ) : (
        <div className="grid grid-cols-1 gap-x-[20px] gap-y-[24px] sm:grid-cols-2 sm:gap-y-[32px] lg:grid-cols-4 xl:gap-y-[40px]">
          {sellers.map((seller) => (
            <SellerCard
              key={seller.id}
              seller={seller}
              isFollowing={isFollowing(seller.id)}
              onToggleFollow={onToggleFollow}
            />
          ))}
        </div>
      )}
    </section>
  );
}
