import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { ABAYAS_TIMING } from "../constants";
import { useAbayasBag } from "../hooks/useAbayasBag";
import { useAbayasFilters } from "../hooks/useAbayasFilters";
import { useAbayasMobileNav } from "../hooks/useAbayasMobileNav";
import { useAbayasWishlist } from "../hooks/useAbayasWishlist";

describe("useAbayasFilters", () => {
  it("starts with no chips, toggles options, keeps brand open, and clears all", () => {
    const { result } = renderHook(() => useAbayasFilters());

    expect(result.current.activeChips).toEqual([]);
    expect(result.current.hasActiveFilters).toBe(false);

    act(() => {
      result.current.toggleDropdown("size");
    });
    expect(result.current.openDropdownKey).toBe("size");

    act(() => {
      result.current.toggleFilterOption("size", "M");
    });
    expect(result.current.activeChips).toContainEqual({
      filterKey: "size",
      value: "M",
    });
    expect(result.current.openDropdownKey).toBeNull();

    act(() => {
      result.current.toggleDropdown("brand");
    });
    act(() => {
      result.current.toggleFilterOption("brand", "Supreme");
    });
    expect(result.current.openDropdownKey).toBe("brand");
    expect(result.current.activeChips).toContainEqual({
      filterKey: "brand",
      value: "Supreme",
    });

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(result.current.openDropdownKey).toBeNull();

    act(() => {
      result.current.removeChip("brand", "Supreme");
    });
    expect(result.current.activeChips).toEqual([
      { filterKey: "size", value: "M" },
    ]);

    act(() => {
      result.current.setDraftQuery("<b>Handbag</b>  ");
    });
    act(() => {
      result.current.submitSearch();
    });
    expect(result.current.submittedQuery).toBe("Handbag");

    act(() => {
      result.current.clearAllFilters();
    });
    expect(result.current.activeChips).toEqual([]);
    expect(result.current.submittedQuery).toBe("");
    expect(result.current.hasActiveFilters).toBe(false);
  });
});

describe("useAbayasWishlist, useAbayasBag & useAbayasMobileNav", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("toggles wishlist IDs and updates wishlistCount", () => {
    useWishlistStore.setState({ productIds: [] });
    const { result } = renderHook(() => useAbayasWishlist());

    expect(result.current.wishlistCount).toBe(0);
    act(() => {
      result.current.toggleWishlist("abaya-1");
    });
    expect(result.current.wishlistCount).toBe(1);
    expect(result.current.isWishlisted("abaya-1")).toBe(true);

    act(() => {
      result.current.toggleWishlist("abaya-1");
    });
    expect(result.current.wishlistCount).toBe(0);
  });

  it("increments bag count and auto-dismisses the toast notification", () => {
    vi.useFakeTimers();
    useCartStore.setState({ items: [] });
    const { result } = renderHook(() => useAbayasBag());

    act(() => {
      result.current.addToBag("abaya-elegant-womens-dress-1", "Elegant Women's Dress");
    });
    expect(result.current.bagCount).toBe(1);
    expect(result.current.lastAddedItemTitle).toBe("Elegant Women's Dress");

    act(() => {
      vi.advanceTimersByTime(ABAYAS_TIMING.BAG_TOAST_DURATION_MS);
    });
    expect(result.current.lastAddedItemTitle).toBeNull();
  });

  it("closes mobile navigation drawer when Escape is pressed", () => {
    const { result } = renderHook(() => useAbayasMobileNav());

    act(() => {
      result.current.toggle();
    });
    expect(result.current.isOpen).toBe(true);

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(result.current.isOpen).toBe(false);
  });
});
