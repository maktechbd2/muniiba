"use client";

import { SHOP_PREVIEW_COPY, SHOP_PREVIEW_TABS } from "../constants";
import type { ShopPreviewTab } from "../types";

export interface ShopPreviewTabsProps {
  readonly activeTab: ShopPreviewTab;
  readonly onSelectTab: (tab: ShopPreviewTab) => void;
}

interface TabDescriptor {
  readonly id: ShopPreviewTab;
  readonly label: string;
}

const TAB_ITEMS: readonly TabDescriptor[] = [
  { id: SHOP_PREVIEW_TABS.SHOP, label: SHOP_PREVIEW_COPY.TAB_SHOP },
  { id: SHOP_PREVIEW_TABS.LIKES, label: SHOP_PREVIEW_COPY.TAB_LIKES },
  { id: SHOP_PREVIEW_TABS.REVIEWS, label: SHOP_PREVIEW_COPY.TAB_REVIEWS },
];

export function ShopPreviewTabs({
  activeTab,
  onSelectTab,
}: ShopPreviewTabsProps) {
  return (
    <div
      role="tablist"
      aria-label={SHOP_PREVIEW_COPY.TABS_ARIA_LABEL}
      className="inline-flex w-fit max-w-full flex-wrap items-center rounded-[100px] bg-[#e9e9e9] p-[2px]"
    >
      {TAB_ITEMS.map((tab) => {
        const isSelected = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectTab(tab.id)}
            className={`cursor-pointer rounded-[100px] px-[20px] py-[6px] font-[family-name:var(--font-inter)] text-[15px] font-medium leading-[26px] tracking-[-0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:px-[26px] sm:text-[16px] ${
              isSelected
                ? "bg-[#5e7563] text-white"
                : "text-[#1e2621] hover:text-[#5e7563]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
