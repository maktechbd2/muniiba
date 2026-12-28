import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ABAYA_DETAILS_COUNTS } from "../constants";
import {
  ABAYA_DETAIL_COLORS,
  ABAYA_DETAIL_GALLERY,
  ABAYA_DETAIL_SIZES,
} from "../data";
import { useAbayaGallery } from "../hooks/useAbayaGallery";
import { useAbayaPurchaseOptions } from "../hooks/useAbayaPurchaseOptions";
import { useSellerMessageModal } from "../hooks/useSellerMessageModal";

describe("useAbayaGallery", () => {
  it("initializes with the first image and swaps cleanly when selecting thumbnails", () => {
    const { result } = renderHook(() => useAbayaGallery(ABAYA_DETAIL_GALLERY));

    expect(result.current.activeIndex).toBe(0);
    expect(result.current.activeImage.src).toBe(ABAYA_DETAIL_GALLERY[0]?.src);

    act(() => {
      result.current.selectImage(2);
    });
    expect(result.current.activeIndex).toBe(2);
    expect(result.current.activeImage.src).toBe(ABAYA_DETAIL_GALLERY[2]?.src);

    act(() => {
      result.current.selectImage(99);
    });
    expect(result.current.activeIndex).toBe(2);
  });
});

describe("useAbayaPurchaseOptions", () => {
  it("defaults to Midnight Black, size M, quantity 01, ignores unavailable XXL, and clamps quantity", () => {
    const { result } = renderHook(() =>
      useAbayaPurchaseOptions(ABAYA_DETAIL_COLORS, ABAYA_DETAIL_SIZES)
    );

    expect(result.current.selectedColor.name).toBe("Midnight Black");
    expect(result.current.selectedSize.code).toBe("M");
    expect(result.current.quantity).toBe(ABAYA_DETAILS_COUNTS.MIN_QUANTITY);
    expect(result.current.formattedQuantity).toBe("01");

    act(() => {
      result.current.selectColor("rich-olive");
    });
    expect(result.current.selectedColor.name).toBe("Rich Olive");

    act(() => {
      result.current.selectSize("L");
    });
    expect(result.current.selectedSize.code).toBe("L");

    act(() => {
      result.current.selectSize("XXL");
    });
    expect(result.current.selectedSize.code).toBe("L");

    act(() => {
      result.current.incrementQuantity();
    });
    expect(result.current.quantity).toBe(2);
    expect(result.current.formattedQuantity).toBe("02");

    act(() => {
      result.current.decrementQuantity();
      result.current.decrementQuantity();
    });
    expect(result.current.quantity).toBe(ABAYA_DETAILS_COUNTS.MIN_QUANTITY);
  });
});

describe("useSellerMessageModal", () => {
  it("opens, validates, sanitizes submission, and closes on Escape", () => {
    const { result } = renderHook(() => useSellerMessageModal());

    expect(result.current.isOpen).toBe(false);

    act(() => {
      result.current.open();
    });
    expect(result.current.isOpen).toBe(true);

    act(() => {
      result.current.setDraftMessage("hi");
    });
    act(() => {
      result.current.submit();
    });
    expect(result.current.errorMessage).not.toBeNull();
    expect(result.current.submittedMessage).toBeNull();

    act(() => {
      result.current.setDraftMessage("<b>Hello Amina!</b> Is this available?");
    });
    act(() => {
      result.current.submit();
    });
    expect(result.current.errorMessage).toBeNull();
    expect(result.current.submittedMessage).toBe(
      "Hello Amina! Is this available?"
    );

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(result.current.isOpen).toBe(false);
  });
});
