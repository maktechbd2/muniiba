import { render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CategoryNavBar } from "../components/CategoryNavBar";
import { HEADER_COPY, LANDING_BREAKPOINTS } from "../constants";
import { NAV_CATEGORIES, NAV_CATEGORY_LINKS } from "../data";

vi.mock("next/link", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/link")>()),
  useLinkStatus: () => ({ pending: false }),
}));

function stubCompactMatchMedia(matches: boolean) {
  vi.stubGlobal(
    "matchMedia",
    (query: string): MediaQueryList =>
      ({
        matches:
          query ===
          `(max-width: ${LANDING_BREAKPOINTS.COMPACT_CATEGORY_NAV_MAX_PX}px)`
            ? matches
            : false,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }) as MediaQueryList
  );
}

function mockScrollerMetrics(
  scroller: HTMLElement,
  metrics: { scrollWidth: number; clientWidth: number; scrollLeft: number }
) {
  Object.defineProperty(scroller, "scrollWidth", {
    configurable: true,
    value: metrics.scrollWidth,
  });
  Object.defineProperty(scroller, "clientWidth", {
    configurable: true,
    value: metrics.clientWidth,
  });
  Object.defineProperty(scroller, "scrollLeft", {
    configurable: true,
    writable: true,
    value: metrics.scrollLeft,
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("CategoryNavBar", () => {
  it("links every category and marks the active page", () => {
    stubCompactMatchMedia(false);

    render(
      <CategoryNavBar
        categories={NAV_CATEGORIES}
        activeCategorySlug="abayas"
        categoryLinks={NAV_CATEGORY_LINKS}
        activeVariant="text"
        onSelectCategory={vi.fn()}
      />
    );

    const categoryNav = screen.getByRole("navigation", {
      name: HEADER_COPY.CATEGORY_NAV_ARIA,
    });

    expect(
      within(categoryNav).getByRole("link", { name: "Abayas" })
    ).toHaveAttribute("aria-current", "page");
    expect(
      within(categoryNav).getByRole("link", { name: "Dresses" })
    ).toHaveAttribute("href", "/categories/dresses");
    expect(
      within(categoryNav).getByRole("link", { name: "Accessories" })
    ).toHaveAttribute("href", "/categories/accessories");
    expect(categoryNav.querySelector(".category-nav-fade")).toBeNull();
  });

  it("marks the active button when categories are not links", () => {
    stubCompactMatchMedia(false);
    const onSelectCategory = vi.fn();

    render(
      <CategoryNavBar
        categories={NAV_CATEGORIES}
        activeCategorySlug="hijabs"
        onSelectCategory={onSelectCategory}
      />
    );

    expect(screen.getByRole("button", { name: "Hijabs" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByRole("button", { name: "Abayas" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  it("shows the trailing fade when compact categories overflow", async () => {
    stubCompactMatchMedia(true);

    render(
      <CategoryNavBar
        categories={NAV_CATEGORIES}
        activeCategorySlug={null}
        categoryLinks={NAV_CATEGORY_LINKS}
        onSelectCategory={vi.fn()}
      />
    );

    const categoryNav = screen.getByRole("navigation", {
      name: HEADER_COPY.CATEGORY_NAV_ARIA,
    });
    const scroller = categoryNav.querySelector(".category-nav-scroller");

    expect(scroller).not.toBeNull();
    mockScrollerMetrics(scroller as HTMLElement, {
      scrollWidth: 900,
      clientWidth: 375,
      scrollLeft: 0,
    });
    scroller?.dispatchEvent(new Event("scroll"));

    await waitFor(() => {
      expect(categoryNav.querySelectorAll(".category-nav-fade")).toHaveLength(1);
    });
  });
});
