"use client";

import {
  useMemo,
  useState,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { Check, ChevronDown, X } from "lucide-react";
import {
  ABAYAS_COPY,
  ABAYAS_COUNTS,
  ABAYAS_IDS,
  ABAYAS_KEYS,
} from "../constants";
import type {
  AbayaActiveFilterChip,
  AbayaFilterDefinition,
  AbayaFilterKey,
  AbayaFilterSelections,
} from "../types";

export interface AbayasFilterBarProps {
  readonly definitions: readonly AbayaFilterDefinition[];
  readonly selections: AbayaFilterSelections;
  readonly minPrice: string;
  readonly maxPrice: string;
  readonly activeChips: readonly AbayaActiveFilterChip[];
  readonly openDropdownKey: AbayaFilterKey | null;
  readonly submittedQuery: string;
  readonly hasActiveFilters: boolean;
  readonly toolbarRef: RefObject<HTMLDivElement | null>;
  readonly regionLabel?: string;
  readonly onToggleDropdown: (key: AbayaFilterKey) => void;
  readonly onToggleOption: (key: AbayaFilterKey, option: string) => void;
  readonly onMinPriceChange: (value: string) => void;
  readonly onMaxPriceChange: (value: string) => void;
  readonly onRemoveChip: (key: AbayaFilterKey, value: string) => void;
  readonly onClearAll: () => void;
}

interface FilterOptionRowProps {
  readonly option: string;
  readonly isSelected: boolean;
  readonly onSelect: () => void;
}

function FilterOptionRow({
  option,
  isSelected,
  onSelect,
}: FilterOptionRowProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
    if (event.key === ABAYAS_KEYS.ENTER || event.key === ABAYAS_KEYS.SPACE) {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <li
      role="option"
      aria-selected={isSelected}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className={`flex cursor-pointer items-center justify-between gap-3 px-3.5 py-2 font-[family-name:var(--font-manrope)] text-[14px] transition-colors ${
        isSelected
          ? "bg-[#eff1ef] font-semibold text-[#2f3d33]"
          : "font-normal text-[#1e2621] hover:bg-[#f7f4ed]"
      }`}
    >
      <span>{option}</span>
      {isSelected && (
        <Check
          aria-hidden="true"
          strokeWidth={2}
          className="size-[14px] shrink-0 text-[#5e7563] sm:size-[16px]"
        />
      )}
    </li>
  );
}

interface FilterDropdownItemProps {
  readonly definition: AbayaFilterDefinition;
  readonly selectedOptions: readonly string[];
  readonly minPrice: string;
  readonly maxPrice: string;
  readonly isOpen: boolean;
  readonly onToggleDropdown: (key: AbayaFilterKey) => void;
  readonly onToggleOption: (key: AbayaFilterKey, option: string) => void;
  readonly onMinPriceChange: (value: string) => void;
  readonly onMaxPriceChange: (value: string) => void;
}

function FilterDropdownItem({
  definition,
  selectedOptions,
  minPrice,
  maxPrice,
  isOpen,
  onToggleDropdown,
  onToggleOption,
  onMinPriceChange,
  onMaxPriceChange,
}: FilterDropdownItemProps) {
  const [brandQuery, setBrandQuery] = useState("");
  const hasPriceBound = Boolean(minPrice.trim() || maxPrice.trim());
  const hasSelection =
    selectedOptions.length > ABAYAS_COUNTS.EMPTY_COUNT ||
    (definition.key === "price" && hasPriceBound);
  const listboxId = `abayas-filter-listbox-${definition.key}`;
  const isBrand = definition.key === "brand";
  const isPrice = definition.key === "price";

  const handleToggleDropdown = () => {
    setBrandQuery("");
    onToggleDropdown(definition.key);
  };

  const visibleOptions = useMemo(() => {
    if (!isBrand) {
      return definition.options;
    }
    const normalizedQuery = brandQuery.trim().toLowerCase();
    if (!normalizedQuery) {
      return definition.options;
    }
    return definition.options.filter((option) =>
      option.toLowerCase().includes(normalizedQuery)
    );
  }, [brandQuery, definition.options, isBrand]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleToggleDropdown}
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        className={`inline-flex cursor-pointer items-center justify-center gap-[12px] rounded-[2px] border px-[14px] py-[7px] font-[family-name:var(--font-manrope)] text-[14px] font-medium leading-[1.5] whitespace-nowrap text-[#1e2621] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:px-[16px] sm:py-[8px] sm:text-[15px] xl:gap-[17px] xl:text-[16px] ${
          isOpen || hasSelection
            ? "border-[#5e7563] bg-[#f7f9f7]"
            : "border-[#bfc3c0] bg-[#fefdfc] hover:border-[#5e7563] hover:bg-[#f7f4ed]"
        }`}
      >
        <span>{definition.label}</span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className={`size-[16px] shrink-0 text-[#1e2621] transition-transform duration-200 sm:size-[18px] xl:size-[20px] ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          id={listboxId}
          className="absolute top-full left-0 z-30 mt-1.5 min-w-[196px] rounded-[4px] border border-[#bfc3c0] bg-[#fefdfc] py-1 shadow-lg animate-in fade-in slide-in-from-top-1 duration-150"
        >
          {isBrand && (
            <div className="px-2 pb-1">
              <input
                type="search"
                value={brandQuery}
                onChange={(event) => setBrandQuery(event.target.value)}
                placeholder={ABAYAS_COPY.BRAND_SEARCH_PLACEHOLDER}
                aria-label={ABAYAS_COPY.BRAND_SEARCH_ARIA}
                className="w-full cursor-text rounded-[2px] border border-[#bfc3c0] bg-white px-2.5 py-1.5 font-[family-name:var(--font-manrope)] text-[14px] text-[#1e2621] outline-none focus-visible:border-[#5e7563]"
              />
            </div>
          )}
          <ul
            role="listbox"
            aria-label={definition.label}
            aria-multiselectable={isBrand || undefined}
            className="max-h-[240px] overflow-y-auto"
          >
            {visibleOptions.length === ABAYAS_COUNTS.EMPTY_COUNT ? (
              <li className="px-3.5 py-2 font-[family-name:var(--font-manrope)] text-[14px] text-[#4b514d]">
                {isBrand && definition.options.length === ABAYAS_COUNTS.EMPTY_COUNT
                  ? ABAYAS_COPY.BRAND_EMPTY
                  : ABAYAS_COPY.BRAND_NO_MATCH}
              </li>
            ) : (
              visibleOptions.map((option) => (
                <FilterOptionRow
                  key={option}
                  option={option}
                  isSelected={selectedOptions.includes(option)}
                  onSelect={() => onToggleOption(definition.key, option)}
                />
              ))
            )}
          </ul>
          {isPrice && (
            <div className="flex flex-col gap-2 border-t border-[#eff1ef] px-2 py-2">
              <input
                type="number"
                min={0}
                inputMode="decimal"
                value={minPrice}
                onChange={(event) => onMinPriceChange(event.target.value)}
                placeholder={ABAYAS_COPY.PRICE_MIN_PLACEHOLDER}
                aria-label={ABAYAS_COPY.PRICE_MIN_PLACEHOLDER}
                className="w-full cursor-text rounded-[2px] border border-[#bfc3c0] bg-white px-2.5 py-1.5 font-[family-name:var(--font-manrope)] text-[14px] text-[#1e2621] outline-none focus-visible:border-[#5e7563]"
              />
              <input
                type="number"
                min={0}
                inputMode="decimal"
                value={maxPrice}
                onChange={(event) => onMaxPriceChange(event.target.value)}
                placeholder={ABAYAS_COPY.PRICE_MAX_PLACEHOLDER}
                aria-label={ABAYAS_COPY.PRICE_MAX_PLACEHOLDER}
                className="w-full cursor-text rounded-[2px] border border-[#bfc3c0] bg-white px-2.5 py-1.5 font-[family-name:var(--font-manrope)] text-[14px] text-[#1e2621] outline-none focus-visible:border-[#5e7563]"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface ActiveChipsRowProps {
  readonly activeChips: readonly AbayaActiveFilterChip[];
  readonly submittedQuery: string;
  readonly onRemoveChip: (key: AbayaFilterKey, value: string) => void;
  readonly onClearAll: () => void;
}

function ActiveChipsRow({
  activeChips,
  submittedQuery,
  onRemoveChip,
  onClearAll,
}: ActiveChipsRowProps) {
  return (
    <div
      role="region"
      aria-label={ABAYAS_COPY.ACTIVE_FILTERS_ARIA}
      className="flex flex-wrap items-center gap-[14px]"
    >
      {submittedQuery && (
        <span className="inline-flex items-center gap-[8px] rounded-[50px] bg-[#eaeceb] px-[16px] py-[8px] font-[family-name:var(--font-manrope)] text-[14px] font-normal leading-[1.5] text-[#1e2621] sm:text-[16px]">
          <span>&ldquo;{submittedQuery}&rdquo;</span>
        </span>
      )}

      {activeChips.map((chip) => {
        const removeLabel = `${ABAYAS_COPY.REMOVE_FILTER_PREFIX} ${chip.value} ${ABAYAS_COPY.REMOVE_FILTER_SUFFIX}`;
        return (
          <span
            key={`${chip.filterKey}-${chip.value}`}
            className="inline-flex items-center gap-[8px] rounded-[50px] bg-[#eaeceb] px-[16px] py-[8px] font-[family-name:var(--font-manrope)] text-[14px] font-normal leading-[1.5] text-[#1e2621] sm:text-[16px]"
          >
            <span>{chip.value}</span>
            <button
              type="button"
              onClick={() => onRemoveChip(chip.filterKey, chip.value)}
              aria-label={removeLabel}
              className="inline-flex cursor-pointer items-center justify-center rounded-full p-0.5 text-[#1e2621] transition-colors hover:bg-[#d8dcd9] hover:text-[#2f3d33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]"
            >
              <X
                aria-hidden="true"
                strokeWidth={2}
                className="size-[14px] shrink-0 sm:size-[16px]"
              />
            </button>
          </span>
        );
      })}

      <button
        type="button"
        onClick={onClearAll}
        className="cursor-pointer font-[family-name:var(--font-manrope)] text-[14px] font-medium leading-[1.5] text-[#1e2621] underline decoration-from-font underline-offset-4 transition-colors hover:text-[#5e7563] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:text-[16px]"
      >
        {ABAYAS_COPY.CLEAR_ALL_CTA}
      </button>
    </div>
  );
}

export function AbayasFilterBar({
  definitions,
  selections,
  minPrice,
  maxPrice,
  activeChips,
  openDropdownKey,
  submittedQuery,
  hasActiveFilters,
  toolbarRef,
  regionLabel = ABAYAS_COPY.FILTERS_REGION_ARIA,
  onToggleDropdown,
  onToggleOption,
  onMinPriceChange,
  onMaxPriceChange,
  onRemoveChip,
  onClearAll,
}: AbayasFilterBarProps) {
  return (
    <div
      id={ABAYAS_IDS.FILTER_TOOLBAR}
      ref={toolbarRef}
      role="region"
      aria-label={regionLabel}
      className="flex flex-col gap-[20px] sm:gap-[24px]"
    >
      <div className="flex flex-wrap items-center gap-[10px]">
        {definitions.map((definition) => (
          <FilterDropdownItem
            key={definition.key}
            definition={definition}
            selectedOptions={selections[definition.key] ?? []}
            minPrice={minPrice}
            maxPrice={maxPrice}
            isOpen={openDropdownKey === definition.key}
            onToggleDropdown={onToggleDropdown}
            onToggleOption={onToggleOption}
            onMinPriceChange={onMinPriceChange}
            onMaxPriceChange={onMaxPriceChange}
          />
        ))}
      </div>

      {hasActiveFilters && (
        <ActiveChipsRow
          activeChips={activeChips}
          submittedQuery={submittedQuery}
          onRemoveChip={onRemoveChip}
          onClearAll={onClearAll}
        />
      )}
    </div>
  );
}
