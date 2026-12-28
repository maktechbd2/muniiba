import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { LANDING_CAROUSEL } from "../constants";
import { useCategoryCarousel } from "../hooks/useCategoryCarousel";
import { useFilteredLandingCatalog } from "../hooks/useFilteredLandingCatalog";
import { useLandingBag } from "../hooks/useLandingBag";
import { useLandingSearch } from "../hooks/useLandingSearch";
import { useLandingWishlist } from "../hooks/useLandingWishlist";
import { useMobileNav } from "../hooks/useMobileNav";
import { useSellerFollow } from "../hooks/useSellerFollow";

describe("useLandingSearch", () => {
  it("tracks draft query, committed search query, and active category filter", () => {
    const { result } = renderHook(() => useLandingSearch());

    expect(result.current.draftQuery).toBe("");
    expect(result.current.submittedQuery).toBe("");
    expect(result.current.activeCategorySlug).toBeNull();
    expect(result.current.hasActiveFilter).toBe(false);

    act(() => {
      result.current.setDraftQuery("  abayas  ");
    });
    act(() => {
      result.current.submitSearch();
    });

    expect(result.current.submittedQuery).toBe("abayas");
    expect(result.current.hasActiveFilter).toBe(true);

    act(() => {
      result.current.toggleCategory("dresses");
    });
    expect(result.current.activeCategorySlug).toBe("dresses");

    act(() => {
      result.current.toggleCategory("dresses");
    });
    expect(result.current.activeCategorySlug).toBeNull();

    act(() => {
      result.current.clearFilters();
    });
    expect(result.current.draftQuery).toBe("");
    expect(result.current.submittedQuery).toBe("");
    expect(result.current.hasActiveFilter).toBe(false);
  });
});

describe("useLandingWishlist", () => {
  it("initializes with pre-liked product ids and toggles wishlist membership", () => {
    useWishlistStore.setState({ productIds: ["prod-1", "prod-2"] });
    const { result } = renderHook(() => useLandingWishlist());

    expect(result.current.wishlistCount).toBe(2);
    expect(result.current.isWishlisted("prod-1")).toBe(true);
    expect(result.current.isWishlisted("prod-3")).toBe(false);

    act(() => {
      result.current.toggleWishlist("prod-3");
    });
    expect(result.current.isWishlisted("prod-3")).toBe(true);
    expect(result.current.wishlistCount).toBe(3);

    act(() => {
      result.current.toggleWishlist("prod-1");
    });
    expect(result.current.isWishlisted("prod-1")).toBe(false);
    expect(result.current.wishlistCount).toBe(2);
  });
});

describe("useLandingBag", () => {
  it("increments bag count, tracks quantities, and records the latest added item", () => {
    useCartStore.setState({ items: [] });
    const { result } = renderHook(() => useLandingBag());

    expect(result.current.bagCount).toBe(0);
    expect(result.current.lastAddedItemTitle).toBeNull();

    act(() => {
      result.current.addToBag("suggested-1", "Elegant Women's Dress");
    });
    expect(result.current.bagCount).toBe(1);
    expect(result.current.lastAddedItemTitle).toBe("Elegant Women's Dress");

    act(() => {
      result.current.addToBag("suggested-1", "Elegant Women's Dress");
    });
    expect(result.current.bagCount).toBe(2);

    act(() => {
      result.current.dismissNotification();
    });
    expect(result.current.lastAddedItemTitle).toBeNull();
  });
});

describe("useCategoryCarousel", () => {
  it("advances and rewinds carousel slides within boundaries", () => {
    const totalItems = 8;
    const visibleCount = LANDING_CAROUSEL.DESKTOP_VISIBLE_COUNT;
    const { result } = renderHook(() =>
      useCategoryCarousel(totalItems, visibleCount)
    );

    expect(result.current.activeIndex).toBe(0);
    expect(result.current.canGoPrev).toBe(false);
    expect(result.current.canGoNext).toBe(true);

    act(() => {
      result.current.goNext();
    });
    expect(result.current.activeIndex).toBe(1);
    expect(result.current.canGoPrev).toBe(true);

    act(() => {
      result.current.goPrev();
    });
    expect(result.current.activeIndex).toBe(0);
    expect(result.current.canGoPrev).toBe(false);
  });
});

describe("useSellerFollow", () => {
  it("toggles follow status for individual sellers", () => {
    const { result } = renderHook(() => useSellerFollow());

    expect(result.current.isFollowing("seller-1")).toBe(false);
    expect(result.current.followedCount).toBe(0);

    act(() => {
      result.current.toggleFollow("seller-1");
    });
    expect(result.current.isFollowing("seller-1")).toBe(true);
    expect(result.current.followedCount).toBe(1);

    act(() => {
      result.current.toggleFollow("seller-1");
    });
    expect(result.current.isFollowing("seller-1")).toBe(false);
    expect(result.current.followedCount).toBe(0);
  });
});

describe("useMobileNav", () => {
  it("opens, closes, toggles, and responds to Escape key", () => {
    const { result } = renderHook(() => useMobileNav());

    expect(result.current.isOpen).toBe(false);

    act(() => {
      result.current.toggle();
    });
    expect(result.current.isOpen).toBe(true);

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(result.current.isOpen).toBe(false);

    act(() => {
      result.current.open();
    });
    expect(result.current.isOpen).toBe(true);

    act(() => {
      result.current.close();
    });
    expect(result.current.isOpen).toBe(false);
  });
});

describe("useFilteredLandingCatalog", () => {
  it("derives filtered showcase sections and resolves active category label", () => {
    const { result } = renderHook(() =>
      useFilteredLandingCatalog("dress", "dresses")
    );

    expect(result.current.activeCategoryLabel).toBe("Dresses");
    expect(result.current.suggestedProducts.length).toBeGreaterThan(0);
    expect(
      result.current.suggestedProducts.every(
        (item) => item.categorySlug === "dresses"
      )
    ).toBe(true);
    expect(result.current.recentlyViewedProducts.length).toBeGreaterThan(0);
    expect(result.current.youLikesProducts.length).toBeGreaterThan(0);
  });
});
