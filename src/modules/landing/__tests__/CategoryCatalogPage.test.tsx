import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ABAYAS_COPY } from "@/modules/abayas/constants";
import { ABAYAS_FILTER_DEFINITIONS } from "@/modules/abayas/data";
import { CategoryCatalogPage } from "../components/CategoryCatalogPage";
import { HEADER_COPY } from "../constants";
import { resolveCategoryPage } from "../data";

describe("CategoryCatalogPage", () => {
  it("renders the Dresses catalog with Labiso chrome and a link to Hijabs", () => {
    const category = resolveCategoryPage("dresses");
    expect(category).not.toBeNull();
    if (!category) {
      throw new Error("Expected the dresses category.");
    }

    render(<CategoryCatalogPage category={category} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Dresses" })
    ).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    expect(screen.getAllByText("Elegant Women's Dress").length).toBeGreaterThan(0);
    expect(screen.queryByText("Premium Handbag")).not.toBeInTheDocument();

    const categoryNav = within(
      screen.getByRole("navigation", { name: HEADER_COPY.CATEGORY_NAV_ARIA })
    );
    expect(categoryNav.getByRole("link", { name: "Hijabs" })).toHaveAttribute(
      "href",
      "/categories/hijabs"
    );
    expect(categoryNav.getByRole("link", { name: "Abayas" })).toHaveAttribute(
      "href",
      "/abayas"
    );
  });

  it("shows the same catalog filters and Supreme chip on Dresses", () => {
    const category = resolveCategoryPage("dresses");
    if (!category) {
      throw new Error("Expected the dresses category.");
    }

    render(<CategoryCatalogPage category={category} />);

    expect(
      screen.getByRole("region", { name: "Filter dresses" })
    ).toBeInTheDocument();
    for (const filterGroup of ABAYAS_FILTER_DEFINITIONS) {
      expect(
        screen.getByRole("button", { name: filterGroup.label })
      ).toBeInTheDocument();
    }
    expect(
      screen.getByRole("button", {
        name: new RegExp(`Remove ${ABAYAS_COPY.DEFAULT_ACTIVE_BRAND}`, "i"),
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: ABAYAS_COPY.CLEAR_ALL_CTA })
    ).toBeInTheDocument();
  });

  it("hides Dresses that miss a selected filter and restores them with Clear ALL", () => {
    const category = resolveCategoryPage("dresses");
    if (!category) {
      throw new Error("Expected the dresses category.");
    }

    render(<CategoryCatalogPage category={category} />);

    fireEvent.click(screen.getByRole("button", { name: "Size" }));
    fireEvent.click(screen.getByRole("option", { name: "XL" }));

    expect(screen.queryByText("Elegant Women's Dress")).not.toBeInTheDocument();
    expect(
      screen.getByText(/No dresses match your current filters/i)
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getAllByRole("button", { name: ABAYAS_COPY.CLEAR_ALL_CTA })[0]!
    );

    expect(screen.getAllByText("Elegant Women's Dress").length).toBeGreaterThan(
      0
    );
  });

  it("keeps the filter bar on a category with no listed pieces", () => {
    const category = resolveCategoryPage("workwear");
    if (!category) {
      throw new Error("Expected the workwear category.");
    }

    render(<CategoryCatalogPage category={category} />);

    expect(
      screen.getByRole("button", { name: "Size" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("No pieces are listed in Workwear yet.")
    ).toBeInTheDocument();
  });
});
