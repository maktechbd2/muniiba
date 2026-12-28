"use client";

import { SHOP_PREVIEW_FILTER_DEFINITIONS } from "../data";
import type { UseShopPreviewFiltersResult } from "../hooks/useShopPreviewFilters";
import { ShopPreviewFilterBar } from "./ShopPreviewFilterBar";
import { ShopProductGrid } from "./ShopProductGrid";

export interface ShopCatalogPanelProps {
  readonly panelId?: string;
  readonly toolbarId: string;
  readonly regionAriaLabel: string;
  readonly gridId: string;
  readonly filters: UseShopPreviewFiltersResult;
  readonly isWishlisted: (productId: string) => boolean;
  readonly onToggleWishlist: (productId: string) => void;
  readonly onAddToBag: (productId: string, title: string) => void;
}

export function ShopCatalogPanel({
  panelId,
  toolbarId,
  regionAriaLabel,
  gridId,
  filters,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
}: ShopCatalogPanelProps) {
  return (
    <div
      id={panelId}
      role="tabpanel"
      className="flex flex-col gap-[32px] sm:gap-[42px]"
    >
      <ShopPreviewFilterBar
        toolbarId={toolbarId}
        regionAriaLabel={regionAriaLabel}
        definitions={SHOP_PREVIEW_FILTER_DEFINITIONS}
        selections={filters.selections}
        activeChips={filters.activeChips}
        openDropdownKey={filters.openDropdownKey}
        submittedQuery={filters.submittedQuery}
        hasActiveFilters={filters.hasActiveFilters}
        toolbarRef={filters.toolbarRef}
        onToggleDropdown={filters.toggleDropdown}
        onToggleOption={filters.toggleOption}
        onRemoveChip={filters.removeChip}
        onClearAll={filters.clearAllFilters}
      />

      <ShopProductGrid
        gridId={gridId}
        products={filters.filteredProducts}
        isWishlisted={isWishlisted}
        onToggleWishlist={onToggleWishlist}
        onAddToBag={onAddToBag}
        onResetFilters={filters.clearAllFilters}
      />
    </div>
  );
}
