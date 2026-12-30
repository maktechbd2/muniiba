import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FAQ_SEARCH } from "../constants";
import { FAQ_ITEMS } from "../data";
import { useFaq } from "../hooks/useFaq";
import type { FaqItem } from "../types";
import {
  filterFaqs,
  getFirstFaqId,
  getNextOpenId,
  limitSearchInput,
  normalizeSearch,
} from "../utils";

const ITEMS: readonly FaqItem[] = [
  { id: "a", question: "Where is my parcel?", answer: ["Check tracking"] },
  {
    id: "b",
    question: "Can I sell?",
    answer: ["Yes, open a", "boutique store"],
  },
];
const OVER_LIMIT = "x".repeat(FAQ_SEARCH.MAX_LENGTH + FAQ_SEARCH.MAX_LENGTH);
const NO_MATCH = "zzzz";

function ids(items: readonly FaqItem[]) {
  return items.map((item) => item.id);
}

describe("FAQ search helpers", () => {
  it("trims, lowercases and collapses whitespace", () => {
    expect(normalizeSearch("  My   PARCEL ")).toBe("my parcel");
  });

  it("caps the length of search input", () => {
    expect(limitSearchInput(OVER_LIMIT)).toHaveLength(FAQ_SEARCH.MAX_LENGTH);
  });

  it("returns every question for a blank query", () => {
    expect(filterFaqs(ITEMS, "   ")).toEqual(ITEMS);
  });

  it("matches questions and answers in any word order", () => {
    expect(ids(filterFaqs(ITEMS, "TRACKING parcel"))).toEqual(["a"]);
    expect(ids(filterFaqs(ITEMS, "a boutique"))).toEqual(["b"]);
  });

  it("treats regex and markup characters literally", () => {
    expect(filterFaqs(ITEMS, ".*")).toEqual([]);
    expect(filterFaqs(ITEMS, "(")).toEqual([]);
    expect(filterFaqs(ITEMS, "<script>")).toEqual([]);
  });
});

describe("FAQ accordion helpers", () => {
  it("opens a closed item and closes an open one", () => {
    expect(getNextOpenId("a", "b")).toBe("b");
    expect(getNextOpenId("a", "a")).toBeNull();
    expect(getNextOpenId(null, "a")).toBe("a");
  });

  it("has nothing to open in an empty list", () => {
    expect(getFirstFaqId([])).toBeNull();
  });
});

describe("useFaq", () => {
  it("starts with the first question open", () => {
    const { result } = renderHook(() => useFaq(ITEMS));
    expect(result.current.openId).toBe("a");
    expect(result.current.visibleItems).toEqual(ITEMS);
  });

  it("toggles questions", () => {
    const { result } = renderHook(() => useFaq(ITEMS));
    act(() => result.current.toggle("b"));
    expect(result.current.openId).toBe("b");
    act(() => result.current.toggle("b"));
    expect(result.current.openId).toBeNull();
  });

  it("filters and opens the first match", () => {
    const { result } = renderHook(() => useFaq(ITEMS));
    act(() => result.current.search("sell"));
    expect(result.current.query).toBe("sell");
    expect(ids(result.current.visibleItems)).toEqual(["b"]);
    expect(result.current.openId).toBe("b");
  });

  it("keeps spacing the user is still typing", () => {
    const { result } = renderHook(() => useFaq(ITEMS));
    act(() => result.current.toggle("a"));
    act(() => result.current.search(" "));
    expect(result.current.query).toBe(" ");
    expect(result.current.openId).toBeNull();
  });

  it("reports no results and recovers when cleared", () => {
    const { result } = renderHook(() => useFaq(ITEMS));
    act(() => result.current.search(NO_MATCH));
    expect(result.current.hasResults).toBe(false);
    expect(result.current.openId).toBeNull();

    act(() => result.current.clearSearch());
    expect(result.current.query).toBe("");
    expect(result.current.hasResults).toBe(true);
    expect(result.current.openId).toBe("a");
  });

  it("enforces the input limit", () => {
    const { result } = renderHook(() => useFaq(ITEMS));
    act(() => result.current.search(OVER_LIMIT));
    expect(result.current.query).toHaveLength(FAQ_SEARCH.MAX_LENGTH);
  });
});

describe("FAQ data", () => {
  it("has unique ids and an answer for every question", () => {
    expect(new Set(ids(FAQ_ITEMS)).size).toBe(FAQ_ITEMS.length);
    for (const item of FAQ_ITEMS) {
      expect(item.answer.join(" ").trim()).not.toBe("");
    }
  });
});
