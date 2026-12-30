import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CategoryNavBar } from "../components/CategoryNavBar";
import { HEADER_COPY } from "../constants";
import { NAV_CATEGORIES, NAV_CATEGORY_LINKS } from "../data";

vi.mock("next/link", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/link")>()),
  useLinkStatus: () => ({ pending: false }),
}));

describe("CategoryNavBar", () => {
  it("links every category and marks the active page", () => {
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
  });
});
