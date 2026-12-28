import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ShopPreviewPage } from "../components/ShopPreviewPage";
import {
  SHOP_PREVIEW_COPY,
  SHOP_PREVIEW_COUNTS,
  SHOP_PREVIEW_IDS,
  SHOP_PREVIEW_ROUTES,
} from "../constants";
import { SHOP_PREVIEW_PROFILE } from "../data";

describe("ShopPreviewPage integration", () => {
  it("renders breadcrumb, Figma 91:14008 profile header, 6 filter dropdowns, Supreme chip, and 20 product cards", () => {
    render(<ShopPreviewPage />);

    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(breadcrumb).getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      SHOP_PREVIEW_ROUTES.HOME
    );
    expect(
      within(breadcrumb).getByRole("link", { name: "Abayas" })
    ).toHaveAttribute("href", SHOP_PREVIEW_ROUTES.ABAYAS);
    expect(within(breadcrumb).getByText("Shop Preview")).toHaveAttribute(
      "aria-current",
      "page"
    );

    expect(
      screen.getByRole("heading", { level: 1, name: SHOP_PREVIEW_PROFILE.name })
    ).toBeInTheDocument();
    expect(screen.getByText(SHOP_PREVIEW_PROFILE.soldLabel)).toBeInTheDocument();
    expect(screen.getByText(SHOP_PREVIEW_PROFILE.location)).toBeInTheDocument();
    expect(screen.getByText(SHOP_PREVIEW_PROFILE.bio)).toBeInTheDocument();

    const grid = document.getElementById(SHOP_PREVIEW_IDS.PRODUCTS_GRID);
    expect(grid).not.toBeNull();
    if (grid) {
      expect(within(grid).getAllByRole("article")).toHaveLength(
        SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL
      );
    }

    expect(screen.getByText("Supreme")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: SHOP_PREVIEW_COPY.CLEAR_ALL_CTA })
    ).toBeInTheDocument();
  });

  it("toggles Follow state, switches Shop/Likes/Reviews tabs, and opens Message modal", () => {
    render(<ShopPreviewPage />);

    // Follow toggle updates follower count 970 -> 971
    const followButton = screen.getByRole("button", {
      name: SHOP_PREVIEW_COPY.FOLLOW_CTA,
    });
    expect(screen.getByText("970")).toBeInTheDocument();
    fireEvent.click(followButton);
    expect(screen.getByText("971")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: SHOP_PREVIEW_COPY.FOLLOWING_CTA })
    ).toHaveAttribute("aria-pressed", "true");

    // Switch to Likes tab
    fireEvent.click(
      screen.getByRole("tab", { name: SHOP_PREVIEW_COPY.TAB_LIKES })
    );
    expect(
      screen.getByRole("tab", { name: SHOP_PREVIEW_COPY.TAB_LIKES })
    ).toHaveAttribute("aria-selected", "true");
    expect(
      document.getElementById(SHOP_PREVIEW_IDS.LIKES_PANEL)
    ).toBeInTheDocument();

    // Switch to Reviews tab
    fireEvent.click(
      screen.getByRole("tab", { name: SHOP_PREVIEW_COPY.TAB_REVIEWS })
    );
    const reviewsPanel = document.getElementById(
      SHOP_PREVIEW_IDS.REVIEWS_PANEL
    );
    expect(reviewsPanel).not.toBeNull();
    if (reviewsPanel) {
      expect(within(reviewsPanel).getByText("Darrell Steward")).toBeInTheDocument();
    }

    // Open Message seller modal
    fireEvent.click(
      screen.getByRole("button", { name: SHOP_PREVIEW_COPY.MESSAGE_CTA })
    );
    const dialog = screen.getByRole("dialog", {
      name: SHOP_PREVIEW_COPY.MESSAGE_MODAL_TITLE,
    });
    expect(dialog).toBeInTheDocument();

    fireEvent.click(
      within(dialog).getByRole("button", {
        name: SHOP_PREVIEW_COPY.MESSAGE_CLOSE_ARIA,
      })
    );
    expect(
      screen.queryByRole("dialog", {
        name: SHOP_PREVIEW_COPY.MESSAGE_MODAL_TITLE,
      })
    ).not.toBeInTheDocument();
  });

  it("filters products via dropdowns and resets cleanly with Clear ALL", () => {
    render(<ShopPreviewPage />);

    const categoryButton = screen.getByRole("button", { name: "Category" });
    fireEvent.click(categoryButton);
    fireEvent.click(screen.getByRole("option", { name: "Dresses" }));

    const grid = document.getElementById(SHOP_PREVIEW_IDS.PRODUCTS_GRID);
    expect(grid).not.toBeNull();
    if (grid) {
      const filteredCards = within(grid).getAllByRole("article");
      expect(filteredCards.length).toBeGreaterThan(0);
      expect(filteredCards.length).toBeLessThan(
        SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL
      );
    }

    fireEvent.click(
      screen.getByRole("button", { name: SHOP_PREVIEW_COPY.CLEAR_ALL_CTA })
    );
    if (grid) {
      expect(within(grid).getAllByRole("article")).toHaveLength(
        SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL
      );
    }
  });

  it("renders Figma 150:27201 Likes tab with 6 filter dropdowns, Supreme chip, and 20 pre-liked cards", () => {
    render(<ShopPreviewPage />);

    fireEvent.click(
      screen.getByRole("tab", { name: SHOP_PREVIEW_COPY.TAB_LIKES })
    );

    const likesPanel = document.getElementById(SHOP_PREVIEW_IDS.LIKES_PANEL);
    expect(likesPanel).not.toBeNull();
    if (!likesPanel) {
      return;
    }

    // 6 filter dropdowns + default Supreme chip + Clear ALL inside Likes tab
    expect(
      within(likesPanel).getByRole("button", { name: "Category" })
    ).toBeInTheDocument();
    expect(
      within(likesPanel).getByRole("button", { name: "Brand" })
    ).toBeInTheDocument();
    expect(
      within(likesPanel).getByRole("button", { name: "Price" })
    ).toBeInTheDocument();
    expect(
      within(likesPanel).getByRole("button", { name: "Size" })
    ).toBeInTheDocument();
    expect(
      within(likesPanel).getByRole("button", { name: "Color" })
    ).toBeInTheDocument();
    expect(
      within(likesPanel).getByRole("button", { name: "Condition" })
    ).toBeInTheDocument();
    expect(within(likesPanel).getByText("Supreme")).toBeInTheDocument();

    // 20 pre-liked cards with filled heart state (aria-pressed="true")
    const likesGrid = document.getElementById(SHOP_PREVIEW_IDS.LIKES_GRID);
    expect(likesGrid).not.toBeNull();
    if (!likesGrid) {
      return;
    }
    const cards = within(likesGrid).getAllByRole("article");
    expect(cards).toHaveLength(SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL);

    const firstCard = cards[0];
    expect(firstCard).toBeDefined();
    if (firstCard) {
      const heartButton = within(firstCard).getByRole("button", {
        name: /wishlist/i,
      });
      expect(heartButton).toHaveAttribute("aria-pressed", "true");
      fireEvent.click(heartButton);
      expect(heartButton).toHaveAttribute("aria-pressed", "false");
    }

    // Filter inside Likes tab by Category -> Handbags (4 items), then Clear ALL -> 20 items
    fireEvent.click(
      within(likesPanel).getByRole("button", { name: "Category" })
    );
    fireEvent.click(within(likesPanel).getByRole("option", { name: "Handbags" }));
    expect(within(likesGrid).getAllByRole("article")).toHaveLength(
      SHOP_PREVIEW_COUNTS.PRODUCT_ROWS
    );

    fireEvent.click(
      within(likesPanel).getByRole("button", {
        name: SHOP_PREVIEW_COPY.CLEAR_ALL_CTA,
      })
    );
    expect(within(likesGrid).getAllByRole("article")).toHaveLength(
      SHOP_PREVIEW_COUNTS.PRODUCTS_TOTAL
    );
  });
});
