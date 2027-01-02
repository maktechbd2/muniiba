import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ABAYAS_COPY } from "@/modules/abayas/constants";
import { getStorefrontFilterDefinitions } from "@/modules/abayas/storefront-filter-options";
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

  it("shows the client Dresses filters without a default brand chip", () => {
    const category = resolveCategoryPage("dresses");
    if (!category) {
      throw new Error("Expected the dresses category.");
    }

    render(<CategoryCatalogPage category={category} />);

    expect(
      screen.getByRole("region", { name: "Filter dresses" })
    ).toBeInTheDocument();
    for (const filterGroup of getStorefrontFilterDefinitions("dresses", [])) {
      expect(
        screen.getByRole("button", { name: filterGroup.label })
      ).toBeInTheDocument();
    }
    expect(
      screen.queryByRole("button", { name: ABAYAS_COPY.CLEAR_ALL_CTA })
    ).not.toBeInTheDocument();
  });

  it("hides Hijabs filters that the client did not list", () => {
    const category = resolveCategoryPage("hijabs");
    if (!category) {
      throw new Error("Expected the hijabs category.");
    }

    render(<CategoryCatalogPage category={category} />);

    expect(screen.getByRole("button", { name: "Sheerness" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Sleeve Length" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Occasion" })
    ).not.toBeInTheDocument();
  });

  it("shows only Accessories filters from the client list", () => {
    const category = resolveCategoryPage("accessories");
    if (!category) {
      throw new Error("Expected the accessories category.");
    }

    render(<CategoryCatalogPage category={category} />);

    expect(screen.getByRole("button", { name: "Condition" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Price" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Color" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Brand" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Fabric" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Size" })
    ).not.toBeInTheDocument();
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
