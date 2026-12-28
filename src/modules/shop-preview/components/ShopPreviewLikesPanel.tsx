"use client";

import { SHOP_PREVIEW_COPY, SHOP_PREVIEW_IDS } from "../constants";
import type { UseShopPreviewFiltersResult } from "../hooks/useShopPreviewFilters";
import { ShopCatalogPanel } from "./ShopCatalogPanel";

export interface ShopPreviewLikesPanelProps {
  readonly filters: UseShopPreviewFiltersResult;
  readonly isLiked: (productId: string) => boolean;
  readonly onToggleLike: (productId: string) => void;
  readonly onAddToBag: (productId: string, title: string) => void;
}

export function ShopPreviewLikesPanel({
  filters,
  isLiked,
  onToggleLike,
  onAddToBag,
}: ShopPreviewLikesPanelProps) {
  return (
    <ShopCatalogPanel
      panelId={SHOP_PREVIEW_IDS.LIKES_PANEL}
      toolbarId={SHOP_PREVIEW_IDS.LIKES_FILTER_TOOLBAR}
      regionAriaLabel={SHOP_PREVIEW_COPY.LIKES_FILTERS_REGION_ARIA}
      gridId={SHOP_PREVIEW_IDS.LIKES_GRID}
      filters={filters}
      isWishlisted={isLiked}
      onToggleWishlist={onToggleLike}
      onAddToBag={onAddToBag}
    />
  );
}
