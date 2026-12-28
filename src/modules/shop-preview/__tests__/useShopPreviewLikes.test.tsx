import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SHOP_PREVIEW_COUNTS } from "../constants";
import { SHOP_PREVIEW_LIKED_PRODUCTS } from "../data";
import { useShopPreviewLikes } from "../hooks/useShopPreviewLikes";

describe("useShopPreviewLikes", () => {
  it("initializes all 20 liked items as active and toggles individual items cleanly", () => {
    const { result } = renderHook(() =>
      useShopPreviewLikes(SHOP_PREVIEW_LIKED_PRODUCTS)
    );

    const firstProduct = SHOP_PREVIEW_LIKED_PRODUCTS[0];
    expect(firstProduct).toBeDefined();
    if (!firstProduct) {
      return;
    }

    expect(result.current.likedCount).toBe(SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL);
    expect(result.current.isLiked(firstProduct.id)).toBe(true);

    act(() => {
      result.current.toggleLike(firstProduct.id);
    });
    expect(result.current.isLiked(firstProduct.id)).toBe(false);
    expect(result.current.likedCount).toBe(
      SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL - SHOP_PREVIEW_COUNTS.FOLLOWER_DELTA
    );

    act(() => {
      result.current.toggleLike(firstProduct.id);
    });
    expect(result.current.isLiked(firstProduct.id)).toBe(true);
    expect(result.current.likedCount).toBe(SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL);
  });
});
