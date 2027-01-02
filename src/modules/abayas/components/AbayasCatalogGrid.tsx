"use client";

import type { RefObject } from "react";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { Breadcrumb } from "@/shared/ui";
import {
  ABAYAS_COPY,
  ABAYAS_COUNTS,
  ABAYAS_IDS,
  ABAYAS_ROUTES,
} from "../constants";
import type {
  AbayaActiveFilterChip,
  AbayaCatalogProduct,
  AbayaFilterDefinition,
  AbayaFilterKey,
  AbayaFilterSelections,
} from "../types";
import { AbayasFilterBar } from "./AbayasFilterBar";
import { AbayasProductCard } from "./AbayasProductCard";

export interface AbayasCatalogGridProps {
  readonly definitions: readonly AbayaFilterDefinition[];
  readonly products: readonly AbayaCatalogProduct[];
  readonly selections: AbayaFilterSelections;
  readonly minPrice: string;
  readonly maxPrice: string;
  readonly activeChips: readonly AbayaActiveFilterChip[];
  readonly openDropdownKey: AbayaFilterKey | null;
  readonly submittedQuery: string;
  readonly hasActiveFilters: boolean;
  readonly toolbarRef: RefObject<HTMLDivElement | null>;
  readonly isWishlisted: (productId: string) => boolean;
  readonly onToggleDropdown: (key: AbayaFilterKey) => void;
  readonly onToggleOption: (key: AbayaFilterKey, option: string) => void;
  readonly onMinPriceChange: (value: string) => void;
  readonly onMaxPriceChange: (value: string) => void;
  readonly onRemoveChip: (key: AbayaFilterKey, value: string) => void;
  readonly onClearAll: () => void;
  readonly onToggleWishlist: (productId: string) => void;
  readonly onAddToBag: (productId: string, title: string) => void;
}

const ABAYAS_BREADCRUMB_ITEMS = [
  { label: ABAYAS_COPY.BREADCRUMB_HOME, href: ABAYAS_ROUTES.HOME },
  { label: ABAYAS_COPY.BREADCRUMB_CURRENT },
] as const;

interface EmptyAbayasStateProps {
  readonly onClearAll: () => void;
}

function EmptyAbayasState({ onClearAll }: EmptyAbayasStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[8px] border border-[#eff1ef] bg-[#fafaf9] px-6 py-16 text-center">
      <p className="font-[family-name:var(--font-manrope)] text-[16px] text-[#4b514d]">
        {ABAYAS_COPY.EMPTY_STATE_MESSAGE}
      </p>
      <button
        type="button"
        onClick={onClearAll}
        className="cursor-pointer rounded-[8px] border border-[#5e7563] bg-[#eff1ef] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-medium text-[#27312a] transition-colors hover:bg-[#e1e7e2]"
      >
        {ABAYAS_COPY.CLEAR_ALL_CTA}
      </button>
    </div>
  );
}

export function AbayasCatalogGrid({
  definitions,
  products,
  selections,
  minPrice,
  maxPrice,
  activeChips,
  openDropdownKey,
  submittedQuery,
  hasActiveFilters,
  toolbarRef,
  isWishlisted,
  onToggleDropdown,
  onToggleOption,
  onMinPriceChange,
  onMaxPriceChange,
  onRemoveChip,
  onClearAll,
  onToggleWishlist,
  onAddToBag,
}: AbayasCatalogGridProps) {
  return (
    <section
      id={ABAYAS_IDS.CATALOG_SECTION}
      aria-labelledby={ABAYAS_IDS.CATALOG_HEADING}
      className="mx-auto w-full max-w-[1536px] px-4 pt-[24px] pb-[64px] sm:px-6 sm:pt-[32px] sm:pb-[84px] xl:px-10 xl:pt-[40px] xl:pb-[104px] 2xl:px-0"
    >
      <Breadcrumb items={ABAYAS_BREADCRUMB_ITEMS} className="mb-4 sm:mb-5" />

      <div className="flex flex-col gap-[8px]">
        <h1
          id={ABAYAS_IDS.CATALOG_HEADING}
          className="font-[family-name:var(--font-fraunces)] text-[30px] font-semibold leading-[1.2] text-[#1e2621] sm:text-[36px] xl:text-[40px]"
          style={FRAUNCES_VARIATION_STYLE}
        >
          {ABAYAS_COPY.HEADING}
        </h1>
        <p className="font-[family-name:var(--font-manrope)] text-[16px] font-normal leading-[1.6] text-[#4b514d] sm:text-[18px] xl:text-[20px]">
          {ABAYAS_COPY.SUBTITLE}
        </p>
      </div>

      <div className="mt-[24px] sm:mt-[32px]">
        <AbayasFilterBar
          definitions={definitions}
          selections={selections}
          minPrice={minPrice}
          maxPrice={maxPrice}
          activeChips={activeChips}
          openDropdownKey={openDropdownKey}
          submittedQuery={submittedQuery}
          hasActiveFilters={hasActiveFilters}
          toolbarRef={toolbarRef}
          onToggleDropdown={onToggleDropdown}
          onToggleOption={onToggleOption}
          onMinPriceChange={onMinPriceChange}
          onMaxPriceChange={onMaxPriceChange}
          onRemoveChip={onRemoveChip}
          onClearAll={onClearAll}
        />
      </div>

      <div className="mt-[28px] sm:mt-[36px] xl:mt-[44px]">
        {products.length === ABAYAS_COUNTS.EMPTY_COUNT ? (
          <EmptyAbayasState onClearAll={onClearAll} />
        ) : (
          <div className="grid grid-cols-1 gap-x-[20px] gap-y-[30px] min-[425px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => (
              <AbayasProductCard
                key={product.id}
                product={product}
                isWishlisted={isWishlisted(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
