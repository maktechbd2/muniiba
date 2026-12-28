import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HEADER_COPY } from "@/modules/landing/constants";
import { SellerPage } from "../components/SellerPage";
import {
  SELLERS_PAGE_COPY,
  SELLERS_PAGE_COUNTS,
  SELLERS_PAGE_IDS,
} from "../constants";

describe("SellerPage integration", () => {
  it("renders accessible landmarks, skip link, Discover Sellers heading, and all 12 seller cards", () => {
    render(<SellerPage />);

    expect(
      screen.getByRole("link", { name: SELLERS_PAGE_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${SELLERS_PAGE_IDS.MAIN_CONTENT}`);

    expect(
      screen.getByRole("navigation", { name: "Breadcrumb" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/"
    );

    expect(
      screen.getByRole("heading", { level: 1, name: SELLERS_PAGE_COPY.HEADING })
    ).toBeInTheDocument();
    expect(screen.getByText(SELLERS_PAGE_COPY.SUBTITLE)).toBeInTheDocument();

    const sellerCards = screen.getAllByRole("article");
    expect(sellerCards).toHaveLength(SELLERS_PAGE_COUNTS.TOTAL_SELLERS);

    const followButtons = screen.getAllByRole("button", {
      name: new RegExp(`^${SELLERS_PAGE_COPY.FOLLOW_ARIA_PREFIX}`, "i"),
    });
    expect(followButtons).toHaveLength(SELLERS_PAGE_COUNTS.TOTAL_SELLERS);
  });

  it("toggles seller follow state with aria-pressed and announces status changes", () => {
    render(<SellerPage />);

    const followButtons = screen.getAllByRole("button", {
      name: new RegExp(`^${SELLERS_PAGE_COPY.FOLLOW_ARIA_PREFIX}`, "i"),
    });
    const firstButton = followButtons[0];
    expect(firstButton).toBeDefined();
    if (!firstButton) {
      throw new Error("Expected at least one follow button.");
    }

    expect(firstButton).toHaveAttribute("aria-pressed", "false");
    expect(firstButton).toHaveTextContent(SELLERS_PAGE_COPY.FOLLOW_CTA);

    fireEvent.click(firstButton);
    expect(firstButton).toHaveAttribute("aria-pressed", "true");
    expect(firstButton).toHaveTextContent(SELLERS_PAGE_COPY.FOLLOWING_CTA);
    expect(screen.getByRole("status")).toHaveTextContent(
      SELLERS_PAGE_COPY.FOLLOW_ANNOUNCEMENT_FOLLOWED
    );

    fireEvent.click(firstButton);
    expect(firstButton).toHaveAttribute("aria-pressed", "false");
    expect(firstButton).toHaveTextContent(SELLERS_PAGE_COPY.FOLLOW_CTA);
    expect(screen.getByRole("status")).toHaveTextContent(
      SELLERS_PAGE_COPY.FOLLOW_ANNOUNCEMENT_UNFOLLOWED
    );
  });

  it("filters sellers via header search and category navigation and resets via Clear filters", () => {
    render(<SellerPage />);

    const abayasButton = screen.getByRole("button", { name: "Abayas" });
    fireEvent.click(abayasButton);

    expect(abayasButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText(new RegExp(SELLERS_PAGE_COPY.FILTER_RESULTS_PREFIX))
    ).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(
      HEADER_COPY.SEARCH_PLACEHOLDER
    );
    fireEvent.change(searchInput, {
      target: { value: "<script>nonexistent-xyz</script>" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: HEADER_COPY.SEARCH_CTA })
    );

    expect(
      screen.getByText(SELLERS_PAGE_COPY.EMPTY_STATE_MESSAGE)
    ).toBeInTheDocument();

    const clearButtons = screen.getAllByRole("button", {
      name: SELLERS_PAGE_COPY.CLEAR_FILTERS_CTA,
    });
    const primaryClearButton = clearButtons[0];
    expect(primaryClearButton).toBeDefined();
    if (!primaryClearButton) {
      throw new Error("Expected a Clear filters button.");
    }
    fireEvent.click(primaryClearButton);

    expect(screen.getAllByRole("article")).toHaveLength(
      SELLERS_PAGE_COUNTS.TOTAL_SELLERS
    );
  });

  it("opens the mobile navigation drawer and closes it on Escape", () => {
    render(<SellerPage />);

    const menuButton = screen.getByRole("button", {
      name: HEADER_COPY.MOBILE_MENU_OPEN_ARIA,
    });
    fireEvent.click(menuButton);

    expect(
      screen.getByRole("dialog", { name: HEADER_COPY.MOBILE_MENU_DIALOG_ARIA })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });

    expect(
      screen.queryByRole("dialog", {
        name: HEADER_COPY.MOBILE_MENU_DIALOG_ARIA,
      })
    ).not.toBeInTheDocument();
  });
});
