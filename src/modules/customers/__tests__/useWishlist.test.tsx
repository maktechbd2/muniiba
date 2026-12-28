import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useAbayasWishlist } from "@/modules/abayas/hooks/useAbayasWishlist";
import { useLandingWishlist } from "@/modules/landing/hooks/useLandingWishlist";
import { useWishlist } from "../use-wishlist";
import { DEFAULT_WISHLIST_IDS } from "../wishlist-seed";
import { useWishlistStore } from "../wishlist-store";

const STORAGE_KEY = "muniiba-wishlist-v1";
const FIGMA_FAVOURITE_COUNT = 20;

describe("useWishlist", () => {
  beforeEach(() => {
    localStorage.clear();
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
  });

  it("starts with the 20 unique favourites shown in Figma 99:18478", () => {
    const { result } = renderHook(() => useWishlist());

    expect(new Set(DEFAULT_WISHLIST_IDS).size).toBe(FIGMA_FAVOURITE_COUNT);
    expect(result.current.wishlistCount).toBe(FIGMA_FAVOURITE_COUNT);
    expect(result.current.productIds).toEqual(DEFAULT_WISHLIST_IDS);
  });

  it("puts a newly liked product first and removes it when toggled again", () => {
    const { result } = renderHook(() => useWishlist());

    act(() => result.current.toggleWishlist("suggested-1"));
    expect(result.current.productIds[0]).toBe("suggested-1");
    expect(result.current.isWishlisted("suggested-1")).toBe(true);

    act(() => result.current.toggleWishlist("suggested-1"));
    expect(result.current.isWishlisted("suggested-1")).toBe(false);
    expect(result.current.wishlistCount).toBe(FIGMA_FAVOURITE_COUNT);
  });

  it("shares one wishlist between the landing and abayas pages", () => {
    const landing = renderHook(() => useLandingWishlist());
    const abayas = renderHook(() => useAbayasWishlist());

    act(() => landing.result.current.toggleWishlist("suggested-2"));

    expect(abayas.result.current.isWishlisted("suggested-2")).toBe(true);
    expect(abayas.result.current.wishlistCount).toBe(
      landing.result.current.wishlistCount
    );
  });

  it("persists the wishlist so it survives a page reload", () => {
    const { result } = renderHook(() => useWishlist());

    act(() => result.current.toggleWishlist("suggested-3"));

    expect(localStorage.getItem(STORAGE_KEY)).toContain("suggested-3");
  });

  it("restores a valid stored wishlist and ignores a tampered one", async () => {
    const store = (productIds: unknown) =>
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ state: { productIds }, version: 0 })
      );
    const { result } = renderHook(() => useWishlist());

    store(["recent-1"]);
    await act(async () => useWishlistStore.persist.rehydrate());
    expect(result.current.productIds).toEqual(["recent-1"]);

    store({ length: 1, evil: "<img onerror=alert(1)>" });
    await act(async () => useWishlistStore.persist.rehydrate());
    expect(result.current.productIds).toEqual(["recent-1"]);
  });
});
