"use client";

import type { KeyboardEvent, RefObject } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import {
  SHOP_PREVIEW_COPY,
  SHOP_PREVIEW_COUNTS,
  SHOP_PREVIEW_IDS,
  SHOP_PREVIEW_KEYS,
} from "../constants";
import type {
  ShopPreviewActiveChip,
  ShopPreviewFilterDefinition,
  ShopPreviewFilterKey,
  ShopPreviewFilterSelections,
} from "../types";

export interface ShopPreviewFilterBarProps {
  readonly toolbarId?: string;
  readonly regionAriaLabel?: string;
  readonly definitions: readonly ShopPreviewFilterDefinition[];
  readonly selections: ShopPreviewFilterSelections;
  readonly activeChips: readonly ShopPreviewActiveChip[];
  readonly openDropdownKey: ShopPreviewFilterKey | null;
  readonly submittedQuery: string;
  readonly hasActiveFilters: boolean;
  readonly toolbarRef: RefObject<HTMLDivElement | null>;
  readonly onToggleDropdown: (key: ShopPreviewFilterKey) => void;
  readonly onToggleOption: (key: ShopPreviewFilterKey, option: string) => void;
  readonly onRemoveChip: (key: ShopPreviewFilterKey, value: string) => void;
  readonly onClearAll: () => void;
}

interface ShopFilterOptionRowProps {
  readonly option: string;
  readonly isSelected: boolean;
  readonly onSelect: () => void;
}

function ShopFilterOptionRow({
  option,
  isSelected,
  onSelect,
}: ShopFilterOptionRowProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
    if (
      event.key === SHOP_PREVIEW_KEYS.ENTER ||
      event.key === SHOP_PREVIEW_KEYS.SPACE
    ) {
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

interface ShopFilterDropdownProps {
  readonly toolbarId: string;
  readonly definition: ShopPreviewFilterDefinition;
  readonly selectedOptions: readonly string[];
  readonly isOpen: boolean;
  readonly onToggleDropdown: (key: ShopPreviewFilterKey) => void;
  readonly onToggleOption: (key: ShopPreviewFilterKey, option: string) => void;
}

function ShopFilterDropdown({
  toolbarId,
  definition,
  selectedOptions,
  isOpen,
  onToggleDropdown,
  onToggleOption,
}: ShopFilterDropdownProps) {
  const hasSelection = selectedOptions.length > SHOP_PREVIEW_COUNTS.EMPTY_COUNT;
  const listboxId = `${toolbarId}-listbox-${definition.key}`;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => onToggleDropdown(definition.key)}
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
        <ul
          id={listboxId}
          role="listbox"
          aria-label={definition.label}
          className="absolute top-full left-0 z-30 mt-1.5 max-h-[240px] min-w-[196px] overflow-y-auto rounded-[4px] border border-[#bfc3c0] bg-[#fefdfc] py-1 shadow-lg animate-in fade-in slide-in-from-top-1 duration-150"
        >
          {definition.options.map((option) => (
            <ShopFilterOptionRow
              key={option}
              option={option}
              isSelected={selectedOptions.includes(option)}
              onSelect={() => onToggleOption(definition.key, option)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

interface ShopActiveChipsRowProps {
  readonly activeChips: readonly ShopPreviewActiveChip[];
  readonly submittedQuery: string;
  readonly onRemoveChip: (key: ShopPreviewFilterKey, value: string) => void;
  readonly onClearAll: () => void;
}

function ShopActiveChipsRow({
  activeChips,
  submittedQuery,
  onRemoveChip,
  onClearAll,
}: ShopActiveChipsRowProps) {
  return (
    <div
      role="region"
      aria-label={SHOP_PREVIEW_COPY.ACTIVE_FILTERS_ARIA}
      className="flex flex-wrap items-center gap-[14px]"
    >
      {submittedQuery && (
        <span className="inline-flex items-center gap-[8px] rounded-[50px] bg-[#eaeceb] px-[16px] py-[8px] font-[family-name:var(--font-manrope)] text-[14px] font-normal leading-[1.5] text-[#1e2621] sm:text-[16px]">
          <span>&ldquo;{submittedQuery}&rdquo;</span>
        </span>
      )}

      {activeChips.map((chip) => {
        const removeLabel = `${SHOP_PREVIEW_COPY.REMOVE_FILTER_PREFIX} ${chip.value} ${SHOP_PREVIEW_COPY.REMOVE_FILTER_SUFFIX}`;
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
        {SHOP_PREVIEW_COPY.CLEAR_ALL_CTA}
      </button>
    </div>
  );
}

export function ShopPreviewFilterBar({
  toolbarId = SHOP_PREVIEW_IDS.FILTER_TOOLBAR,
  regionAriaLabel = SHOP_PREVIEW_COPY.FILTERS_REGION_ARIA,
  definitions,
  selections,
  activeChips,
  openDropdownKey,
  submittedQuery,
  hasActiveFilters,
  toolbarRef,
  onToggleDropdown,
  onToggleOption,
  onRemoveChip,
  onClearAll,
}: ShopPreviewFilterBarProps) {
  return (
    <div
      id={toolbarId}
      ref={toolbarRef}
      role="region"
      aria-label={regionAriaLabel}
      className="flex flex-col gap-[20px] sm:gap-[24px]"
    >
      <div className="flex flex-wrap items-center gap-[10px]">
        {definitions.map((definition) => (
          <ShopFilterDropdown
            key={definition.key}
            toolbarId={toolbarId}
            definition={definition}
            selectedOptions={selections[definition.key]}
            isOpen={openDropdownKey === definition.key}
            onToggleDropdown={onToggleDropdown}
            onToggleOption={onToggleOption}
          />
        ))}
      </div>

      {hasActiveFilters && (
        <ShopActiveChipsRow
          activeChips={activeChips}
          submittedQuery={submittedQuery}
          onRemoveChip={onRemoveChip}
          onClearAll={onClearAll}
        />
      )}
    </div>
  );
}
