import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useReviewModal } from "../hooks/useReviewModal";

describe("useReviewModal", () => {
  it("opens, closes, locks body scroll while open, and closes on Escape", () => {
    const { result, unmount } = renderHook(() => useReviewModal());

    expect(result.current.isOpen).toBe(false);
    expect(document.body.style.overflow).toBe("");

    act(() => {
      result.current.open();
    });
    expect(result.current.isOpen).toBe(true);
    expect(document.body.style.overflow).toBe("hidden");

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(result.current.isOpen).toBe(false);
    expect(document.body.style.overflow).toBe("");

    act(() => {
      result.current.open();
    });
    expect(document.body.style.overflow).toBe("hidden");

    unmount();
    expect(document.body.style.overflow).toBe("");
  });
});
