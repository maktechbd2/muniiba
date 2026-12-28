import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SHOP_PREVIEW_COUNTS, SHOP_PREVIEW_TABS } from "../constants";
import { useShopPreviewFilters } from "../hooks/useShopPreviewFilters";
import { useShopPreviewFollow } from "../hooks/useShopPreviewFollow";
import { useShopPreviewTabs } from "../hooks/useShopPreviewTabs";

describe("useShopPreviewFollow", () => {
  it("toggles following state and updates follower count between 970 and 971", () => {
    const { result } = renderHook(() =>
      useShopPreviewFollow(SHOP_PREVIEW_COUNTS.INITIAL_FOLLOWERS)
    );

    expect(result.current.isFollowing).toBe(false);
    expect(result.current.followerCount).toBe(970);

    act(() => {
      result.current.toggleFollow();
    });
    expect(result.current.isFollowing).toBe(true);
    expect(result.current.followerCount).toBe(971);

    act(() => {
      result.current.toggleFollow();
    });
    expect(result.current.isFollowing).toBe(false);
    expect(result.current.followerCount).toBe(970);
  });
});

describe("useShopPreviewTabs", () => {
  it("defaults to Shop tab and switches between Shop, Likes, and Reviews", () => {
    const { result } = renderHook(() => useShopPreviewTabs());

    expect(result.current.activeTab).toBe(SHOP_PREVIEW_TABS.SHOP);

    act(() => {
      result.current.selectTab(SHOP_PREVIEW_TABS.LIKES);
    });
    expect(result.current.activeTab).toBe(SHOP_PREVIEW_TABS.LIKES);

    act(() => {
      result.current.selectTab(SHOP_PREVIEW_TABS.REVIEWS);
    });
    expect(result.current.activeTab).toBe(SHOP_PREVIEW_TABS.REVIEWS);
  });
});

describe("useShopPreviewFilters", () => {
  it("starts with Supreme chip, toggles dropdowns, closes on Escape, and clears all filters", () => {
    const { result } = renderHook(() => useShopPreviewFilters());

    expect(result.current.activeChips).toHaveLength(1);
    expect(result.current.filteredProducts).toHaveLength(
      SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL
    );

    act(() => {
      result.current.toggleDropdown("category");
    });
    expect(result.current.openDropdownKey).toBe("category");

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(result.current.openDropdownKey).toBeNull();

    act(() => {
      result.current.toggleOption("category", "Dresses");
    });
    expect(result.current.filteredProducts.length).toBeLessThan(
      SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL
    );

    act(() => {
      result.current.clearAllFilters();
    });
    expect(result.current.activeChips).toHaveLength(0);
    expect(result.current.filteredProducts).toHaveLength(
      SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL
    );
  });
});
