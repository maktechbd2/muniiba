"use client";

import { useCallback, useState } from "react";
import { SHOP_PREVIEW_TABS } from "../constants";
import type { ShopPreviewTab } from "../types";

export interface UseShopPreviewTabsResult {
  readonly activeTab: ShopPreviewTab;
  readonly selectTab: (tab: ShopPreviewTab) => void;
}

export function useShopPreviewTabs(): UseShopPreviewTabsResult {
  const [activeTab, setActiveTab] = useState<ShopPreviewTab>(
    SHOP_PREVIEW_TABS.SHOP
  );

  const selectTab = useCallback((tab: ShopPreviewTab) => {
    setActiveTab(tab);
  }, []);

  return { activeTab, selectTab };
}
