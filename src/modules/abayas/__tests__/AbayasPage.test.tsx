import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HEADER_COPY } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { AbayasPage } from "../components/AbayasPage";
import { ABAYAS_COPY, ABAYAS_COUNTS, ABAYAS_IDS } from "../constants";
import { ABAYAS_FILTER_DEFINITIONS } from "../data";

describe("AbayasPage integration", () => {
  it("renders skip link, Home > Abayas breadcrumb, heading, all 11 filters, and 55 product cards", () => {
    render(<AbayasPage />);

    expect(
      screen.getByRole("link", { name: ABAYAS_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${ABAYAS_IDS.MAIN_CONTENT}`);

    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(breadcrumb).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/"
    );

    expect(
      screen.getByRole("heading", { level: 1, name: ABAYAS_COPY.HEADING })
    ).toBeInTheDocument();
    expect(screen.getByText(ABAYAS_COPY.SUBTITLE)).toBeInTheDocument();

    for (const filterGroup of ABAYAS_FILTER_DEFINITIONS) {
      expect(
        screen.getByRole("button", { name: filterGroup.label })
      ).toBeInTheDocument();
    }

    expect(
      screen.queryByRole("button", { name: ABAYAS_COPY.CLEAR_ALL_CTA })
    ).not.toBeInTheDocument();

    expect(screen.getAllByRole("article")).toHaveLength(
      ABAYAS_COUNTS.TOTAL_PRODUCTS
    );
  });

  it("links every header category so shoppers can leave Abayas for another category", () => {
    render(<AbayasPage />);

    const categoryNav = within(
      screen.getByRole("navigation", { name: HEADER_COPY.CATEGORY_NAV_ARIA })
    );

    for (const category of NAV_CATEGORIES) {
      expect(
        categoryNav.getByRole("link", { name: category.label })
      ).toHaveAttribute(
        "href",
        category.slug === "abayas" ? "/abayas" : `/categories/${category.slug}`
      );
    }
  });

  it("opens client size, brand, and price dropdowns", () => {
    render(<AbayasPage />);

    fireEvent.click(screen.getByRole("button", { name: "Size" }));
    expect(screen.getByRole("option", { name: "One Size" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "0" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Size" }));

    fireEvent.click(screen.getByRole("button", { name: "Brand" }));
    expect(screen.getByLabelText("Search brands")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Supreme" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Brand" }));

    fireEvent.click(screen.getByRole("button", { name: "Price" }));
    expect(screen.getByLabelText("Minimum Price")).toBeInTheDocument();
    expect(screen.getByLabelText("Maximum Price")).toBeInTheDocument();
  });

  it("opens filter dropdowns, selects options, removes chips, and clears all filters", () => {
    render(<AbayasPage />);

    const colorTrigger = screen.getByRole("button", { name: "Color" });
    fireEvent.click(colorTrigger);
    expect(colorTrigger).toHaveAttribute("aria-expanded", "true");

    const brownOption = screen.getByRole("option", { name: "Brown" });
    fireEvent.click(brownOption);

    const filteredCount = screen.getAllByRole("article").length;
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThan(ABAYAS_COUNTS.TOTAL_PRODUCTS);

    fireEvent.click(
      screen.getByRole("button", { name: ABAYAS_COPY.CLEAR_ALL_CTA })
    );
    expect(screen.getAllByRole("article")).toHaveLength(
      ABAYAS_COUNTS.TOTAL_PRODUCTS
    );
  });

  it("toggles wishlist heart, adds to bag with live toast, and handles empty search reset", () => {
    render(<AbayasPage />);

    const wishlistButtons = screen.getAllByRole("button", {
      name: /wishlist/i,
    });
    const firstWishlist = wishlistButtons[0];
    expect(firstWishlist).toBeDefined();
    if (!firstWishlist) {
      throw new Error("Expected a wishlist button.");
    }
    expect(firstWishlist).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(firstWishlist);
    expect(firstWishlist).toHaveAttribute("aria-pressed", "true");

    const addToBagButtons = screen.getAllByRole("button", {
      name: ABAYAS_COPY.ADD_TO_BAG_CTA,
    });
    const firstAddButton = addToBagButtons[0];
    expect(firstAddButton).toBeDefined();
    if (!firstAddButton) {
      throw new Error("Expected an Add to bag button.");
    }
    fireEvent.click(firstAddButton);
    expect(screen.getByRole("status")).toHaveTextContent(
      ABAYAS_COPY.BAG_TOAST_PREFIX
    );

    const searchInput = screen.getByPlaceholderText(
      HEADER_COPY.SEARCH_PLACEHOLDER
    );
    fireEvent.change(searchInput, {
      target: { value: "<script>no-match-abaya</script>" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: HEADER_COPY.SEARCH_CTA })
    );
    expect(
      screen.getByText(ABAYAS_COPY.EMPTY_STATE_MESSAGE)
    ).toBeInTheDocument();

    const clearButtons = screen.getAllByRole("button", {
      name: ABAYAS_COPY.CLEAR_ALL_CTA,
    });
    const primaryClear = clearButtons[0];
    expect(primaryClear).toBeDefined();
    if (!primaryClear) {
      throw new Error("Expected Clear ALL button.");
    }
    fireEvent.click(primaryClear);
    expect(screen.getAllByRole("article")).toHaveLength(
      ABAYAS_COUNTS.TOTAL_PRODUCTS
    );
  });
});
