import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SELLER_DIRECTORY_LIST } from "../data";
import { useSellerDirectoryFollow } from "../hooks/useSellerDirectoryFollow";
import { useSellerDirectorySearch } from "../hooks/useSellerDirectorySearch";
import { useSellerMobileNav } from "../hooks/useSellerMobileNav";

describe("useSellerDirectorySearch", () => {
  it("sanitizes submitted queries, toggles categories, and clears active filters", () => {
    const { result } = renderHook(() => useSellerDirectorySearch());

    expect(result.current.hasActiveFilter).toBe(false);

    act(() => {
      result.current.setDraftQuery("<b>London</b>  ");
    });
    act(() => {
      result.current.submitSearch();
    });

    expect(result.current.submittedQuery).toBe("London");
    expect(result.current.hasActiveFilter).toBe(true);

    act(() => {
      result.current.toggleCategory("abayas");
    });
    expect(result.current.activeCategorySlug).toBe("abayas");

    act(() => {
      result.current.toggleCategory("abayas");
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

describe("useSellerDirectoryFollow", () => {
  it("tracks followed sellers and emits accessible follow/unfollow announcements", () => {
    const { result } = renderHook(() => useSellerDirectoryFollow());
    const firstSeller = SELLER_DIRECTORY_LIST[0];
    expect(firstSeller).toBeDefined();
    if (!firstSeller) {
      throw new Error("Expected at least one seller in SELLER_DIRECTORY_LIST.");
    }

    expect(result.current.followedCount).toBe(0);
    expect(result.current.isFollowing(firstSeller.id)).toBe(false);

    act(() => {
      result.current.toggleFollow(firstSeller);
    });
    expect(result.current.followedCount).toBe(1);
    expect(result.current.isFollowing(firstSeller.id)).toBe(true);
    expect(result.current.lastAnnouncement).toEqual({
      sellerName: firstSeller.name,
      isNowFollowing: true,
    });

    act(() => {
      result.current.toggleFollow(firstSeller);
    });
    expect(result.current.followedCount).toBe(0);
    expect(result.current.isFollowing(firstSeller.id)).toBe(false);
    expect(result.current.lastAnnouncement).toEqual({
      sellerName: firstSeller.name,
      isNowFollowing: false,
    });
  });
});

describe("useSellerMobileNav", () => {
  it("toggles drawer state and closes on Escape key", () => {
    const { result } = renderHook(() => useSellerMobileNav());

    expect(result.current.isOpen).toBe(false);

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
