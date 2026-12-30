import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PRIVACY_SECTIONS } from "../data";
import { useBackToTop } from "../hooks/useBackToTop";
import {
  formatSectionNumber,
  getScrollBehavior,
  getSectionIds,
  hasBlockContent,
} from "../utils";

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

describe("privacy utils", () => {
  it("pads section numbers to two digits", () => {
    expect(formatSectionNumber(0)).toBe("01");
    expect(formatSectionNumber(8)).toBe("09");
    expect(formatSectionNumber(11)).toBe("12");
  });

  it("builds stable ids for a section and its blocks", () => {
    expect(getSectionIds("collect")).toEqual({
      sectionId: "privacy-collect",
      headingId: "privacy-collect-heading",
    });
  });

  it("skips smooth scrolling for reduced motion", () => {
    expect(getScrollBehavior(false)).toBe("smooth");
    expect(getScrollBehavior(true)).toBe("auto");
  });

  it("rejects empty blocks and accepts every content shape", () => {
    expect(hasBlockContent({ kind: "paragraphs", paragraphs: [] })).toBe(false);
    expect(
      hasBlockContent({
        kind: "paragraphs",
        paragraphs: ["Welcome to Labiso!"],
      })
    ).toBe(true);
    expect(
      hasBlockContent({
        kind: "subsection",
        heading: "Account Information",
        items: ["Full name"],
      })
    ).toBe(true);
    expect(
      hasBlockContent({
        kind: "labeled",
        lead: ["We may share relevant information."],
        entries: [{ label: "Stripe", text: "To process payments." }],
      })
    ).toBe(true);
  });

  it("gives every section a unique id and some content", () => {
    const ids = PRIVACY_SECTIONS.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const section of PRIVACY_SECTIONS) {
      expect(section.blocks.length).toBeGreaterThan(0);
      expect(section.blocks.every(hasBlockContent)).toBe(true);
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

  it("tolerates a missing focus target", () => {
    const scrollTo = stubEnvironment();
    const { result } = renderHook(() => useBackToTop("missing"));
    act(() => result.current());
    expect(scrollTo).toHaveBeenCalledOnce();
  });
});
