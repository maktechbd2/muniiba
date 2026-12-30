import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TERMS_SECTIONS } from "../data";
import { useBackToTop } from "../hooks/useBackToTop";
import { formatSectionNumber, getScrollBehavior } from "../utils";

const TARGET_ID = "target";

function stubEnvironment(prefersReducedMotion = false) {
  const scrollTo = vi.fn();
  vi.stubGlobal("scrollTo", scrollTo);
  vi.stubGlobal("matchMedia", () => ({ matches: prefersReducedMotion }));
  return scrollTo;
}

function addTarget() {
  const target = document.createElement("main");
  target.id = TARGET_ID;
  target.tabIndex = -1;
  document.body.append(target);
  return target;
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

describe("terms utils", () => {
  it("pads section numbers to two digits", () => {
    expect(formatSectionNumber(0)).toBe("01");
    expect(formatSectionNumber(11)).toBe("12");
  });

  it("skips smooth scrolling for reduced motion", () => {
    expect(getScrollBehavior(false)).toBe("smooth");
    expect(getScrollBehavior(true)).toBe("auto");
  });

  it("gives every section a unique id and some content", () => {
    const ids = TERMS_SECTIONS.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const { intro, rules } of TERMS_SECTIONS) {
      expect(Boolean(intro) || Boolean(rules?.length)).toBe(true);
    }
  });
});

describe("useBackToTop", () => {
  it("scrolls up smoothly and moves focus to the target", () => {
    const scrollTo = stubEnvironment();
    const target = addTarget();
    const focus = vi.spyOn(target, "focus");
    const { result } = renderHook(() => useBackToTop(TARGET_ID));

    act(() => result.current());

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(target).toHaveFocus();
  });

  it("jumps without animation for reduced motion", () => {
    const scrollTo = stubEnvironment(true);
    const { result } = renderHook(() => useBackToTop(TARGET_ID));
    act(() => result.current());
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" });
  });
});
