import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useAbayasBag } from "@/modules/abayas/hooks/useAbayasBag";
import { useAbayasDetailsBag } from "@/modules/abayas-details/hooks/useAbayasDetailsBag";
import { useLandingBag } from "@/modules/landing/hooks/useLandingBag";
import { useCartStore } from "../cart-store";
import { useCartBag } from "../hooks/useCartBag";

const STORAGE_KEY = "muniiba-cart-v1";
const DEMO_ITEM_COUNT = 3;
const HANDBAG_ID = "abaya-premium-handbag-1";
const HANDBAG_TITLE = "Premium Handbag";

function writeStoredItems(items: unknown) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ state: { items, couponCode: null }, version: 0 })
  );
}

describe("shared cart bag", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
  });

  it("starts with the demo items and puts a new product first", () => {
    const { result } = renderHook(() => useCartBag());
    expect(result.current.bagCount).toBe(DEMO_ITEM_COUNT);

    act(() => result.current.addProduct(HANDBAG_ID));

    expect(result.current.bagCount).toBe(DEMO_ITEM_COUNT + 1);
    expect(useCartStore.getState().items[0]?.name).toBe(HANDBAG_TITLE);
  });

  it("collects Add to bag from landing, abayas and details into one cart line", () => {
    useCartStore.setState({ items: [] });
    const landing = renderHook(() => useLandingBag());
    const abayas = renderHook(() => useAbayasBag());
    const details = renderHook(() => useAbayasDetailsBag());

    act(() => landing.result.current.addToBag("suggested-2", HANDBAG_TITLE));
    act(() => abayas.result.current.addToBag(HANDBAG_ID, HANDBAG_TITLE));
    act(() =>
      details.result.current.addToBag(`liked-${HANDBAG_ID}`, HANDBAG_TITLE)
    );

    expect(useCartStore.getState().items).toHaveLength(1);
    expect(landing.result.current.bagCount).toBe(3);
    expect(abayas.result.current.bagCount).toBe(3);
    expect(details.result.current.bagCount).toBe(3);
  });

  it("restores a valid stored cart and ignores a tampered one", async () => {
    act(() => useCartStore.getState().addItem({
      productId: "p1",
      variantId: "m",
      sku: "p1-m",
      slug: "p1",
      name: "Stored piece",
      unitPricePaisa: 100,
      quantity: 2,
    }));
    const [storedItem] = useCartStore.getState().items;

    writeStoredItems([storedItem]);
    await act(async () => useCartStore.persist.rehydrate());
    expect(useCartStore.getState().items).toEqual([storedItem]);

    writeStoredItems([{ ...storedItem, quantity: -5, unitPricePaisa: "free" }]);
    await act(async () => useCartStore.persist.rehydrate());
    expect(useCartStore.getState().items).toEqual([storedItem]);
  });
});
