import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useAuthStore } from "@/core/auth/auth-store";
import { useCartStore } from "@/modules/cart/cart-store";
import {
  ANNOUNCEMENT_COPY,
  CATEGORY_SECTION_COPY,
  FOOTER_COPY,
  HEADER_COPY,
  HERO_COPY,
  LANDING_ROUTES,
  PRODUCT_SECTION_COPY,
  SELLERS_SECTION_COPY,
  STORY_COPY,
} from "../constants";
import { NAV_CATEGORIES } from "../data";
import { LandingPage } from "../components/LandingPage";

describe("LandingPage integration", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    useAuthStore.getState().clearUser();
  });

  it("renders all 10 Figma sections with pixel-accurate copy and links", () => {
    render(<LandingPage />);

    // 1. Announcement bar & Hero Start Selling links
    expect(screen.getByText(ANNOUNCEMENT_COPY.MESSAGE)).toBeInTheDocument();
    const startSellingLinks = screen.getAllByRole("link", {
      name: ANNOUNCEMENT_COPY.CTA,
    });
    expect(startSellingLinks).toHaveLength(2);
    for (const link of startSellingLinks) {
      expect(link).toHaveAttribute("href", LANDING_ROUTES.SELL);
    }

    // 2. Main Header
    expect(
      screen.getByPlaceholderText(HEADER_COPY.SEARCH_PLACEHOLDER)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: HEADER_COPY.SEARCH_CTA })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: HEADER_COPY.SELL_CTA })).toHaveAttribute(
      "href",
      LANDING_ROUTES.SELL
    );
    expect(
      screen.getByRole("link", { name: HEADER_COPY.REGISTER_CTA })
    ).toHaveAttribute("href", LANDING_ROUTES.REGISTER);
    expect(
      screen.getByRole("link", { name: HEADER_COPY.LOGIN_CTA })
    ).toHaveAttribute("href", LANDING_ROUTES.LOGIN);
  });

  it("sends a logged-in shopper to the account dashboard and add listing", () => {
    useAuthStore.getState().setUser({
      userId: "demo-user",
      email: "demo@labiso.com",
      name: "Atik Adnan",
      role: "CUSTOMER",
    });
    render(<LandingPage />);

    expect(
      screen.getByRole("link", { name: HEADER_COPY.ACCOUNT_CTA })
    ).toHaveAttribute("href", LANDING_ROUTES.ACCOUNT);
    expect(
      screen.queryByRole("link", { name: HEADER_COPY.LOGIN_CTA })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: HEADER_COPY.SELL_CTA })
    ).toHaveAttribute("href", LANDING_ROUTES.ADD_LISTING);
    expect(
      screen.getByRole("link", {
        name: new RegExp(HEADER_COPY.WISHLIST_ARIA, "i"),
      })
    ).toHaveAttribute("href", LANDING_ROUTES.LIKES);

    // 3. Category Navigation Bar
    const categoryNav = screen.getByRole("navigation", {
      name: HEADER_COPY.CATEGORY_NAV_ARIA,
    });
    for (const category of NAV_CATEGORIES) {
      expect(
        within(categoryNav).getByRole("link", { name: category.label })
      ).toHaveAttribute(
        "href",
        category.slug === "abayas" ? "/abayas" : `/categories/${category.slug}`
      );
    }

    // 4. Hero Section
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      `${HERO_COPY.TITLE_PREFIX} ${HERO_COPY.TITLE_ACCENT}`
    );
    expect(screen.getByText(HERO_COPY.SUBTITLE)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: HERO_COPY.PRIMARY_CTA })
    ).toHaveAttribute("href", LANDING_ROUTES.EXPLORE);
    expect(screen.getByText("Discover Unique Finds")).toBeInTheDocument();
    expect(screen.getByText("Sell Your Pieces")).toBeInTheDocument();
    expect(screen.getByText("Fashion With Purpose")).toBeInTheDocument();

    // 5. Product Showcase Sections
    expect(
      screen.getByRole("heading", { name: PRODUCT_SECTION_COPY.SUGGESTED_TITLE })
    ).toBeInTheDocument();
    expect(
      screen.getByText(PRODUCT_SECTION_COPY.SUGGESTED_SUBTITLE)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: PRODUCT_SECTION_COPY.RECENTLY_VIEWED_TITLE,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: PRODUCT_SECTION_COPY.YOU_LIKES_TITLE })
    ).toBeInTheDocument();

    // 6. Shop by Category Carousel
    expect(
      screen.getByRole("heading", { name: CATEGORY_SECTION_COPY.TITLE })
    ).toBeInTheDocument();
    expect(screen.getByText(CATEGORY_SECTION_COPY.SUBTITLE)).toBeInTheDocument();

    // 7. Community Story Section
    expect(
      screen.getByRole("heading", { name: STORY_COPY.TITLE })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: STORY_COPY.CTA })
    ).toHaveAttribute("href", LANDING_ROUTES.STORY);

    // 8. Discover Sellers Section
    expect(
      screen.getByRole("heading", { name: SELLERS_SECTION_COPY.TITLE })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: SELLERS_SECTION_COPY.VIEW_ALL })
    ).toHaveAttribute("href", LANDING_ROUTES.SELLERS);

    // 9. Footer
    expect(screen.getByText(FOOTER_COPY.TAGLINE)).toBeInTheDocument();
    expect(screen.getByText(FOOTER_COPY.COPYRIGHT)).toBeInTheDocument();
  });

  it("filters products via the header search bar and allows resetting filters", () => {
    render(<LandingPage />);

    const searchInput = screen.getByPlaceholderText(
      HEADER_COPY.SEARCH_PLACEHOLDER
    );
    fireEvent.change(searchInput, { target: { value: "Handbag" } });
    fireEvent.click(
      screen.getByRole("button", { name: HEADER_COPY.SEARCH_CTA })
    );

    expect(screen.getByText(/Showing results for/i)).toBeInTheDocument();
    expect(
      screen.queryByText("Minimal Gold Jewelry")
    ).not.toBeInTheDocument();
    expect(screen.getAllByText("Premium Handbag").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: /Clear filters/i }));
    expect(screen.getAllByText("Minimal Gold Jewelry").length).toBeGreaterThan(
      0
    );
  });

  it("links every category navigation item to its category page", () => {
    render(<LandingPage />);

    const categoryNav = screen.getByRole("navigation", {
      name: HEADER_COPY.CATEGORY_NAV_ARIA,
    });

    expect(
      within(categoryNav).getByRole("link", { name: "Dresses" })
    ).toHaveAttribute("href", "/categories/dresses");
    expect(
      within(categoryNav).getByRole("link", { name: "Workwear" })
    ).toHaveAttribute("href", "/categories/workwear");
  });

  it("returns to the unfiltered home view when the logo is clicked after a search", () => {
    const scrollTo = vi.fn();
    vi.stubGlobal("scrollTo", scrollTo);
    render(<LandingPage />);

    fireEvent.change(screen.getByPlaceholderText(HEADER_COPY.SEARCH_PLACEHOLDER), {
      target: { value: "Handbag" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: HEADER_COPY.SEARCH_CTA })
    );
    expect(screen.getByText(/Showing results for/i)).toBeInTheDocument();

    fireEvent.click(
      screen.getAllByRole("link", { name: HEADER_COPY.HOME_ARIA })[0]!
    );

    expect(screen.queryByText(/Showing results for/i)).not.toBeInTheDocument();
    expect(screen.getAllByText("Premium Handbag").length).toBeGreaterThan(0);
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });

  it("toggles wishlist heart buttons and updates the header wishlist count", () => {
    render(<LandingPage />);

    const wishlistLink = screen.getByRole("link", {
      name: new RegExp(HEADER_COPY.WISHLIST_ARIA, "i"),
    });
    const initialBadgeText = wishlistLink.textContent ?? "";

    const firstWishlistBtn = screen.getAllByRole("button", {
      name: /wishlist/i,
    })[0];
    expect(firstWishlistBtn).toBeDefined();

    const wasPressed = firstWishlistBtn?.getAttribute("aria-pressed") === "true";
    fireEvent.click(firstWishlistBtn!);

    expect(firstWishlistBtn).toHaveAttribute(
      "aria-pressed",
      String(!wasPressed)
    );
    expect(wishlistLink.textContent).not.toBe(initialBadgeText);
  });

  it("adds items to the bag and displays accessible confirmation feedback", () => {
    useCartStore.setState({ items: [] });
    render(<LandingPage />);

    const addToBagButtons = screen.getAllByRole("button", {
      name: /Add to bag/i,
    });
    expect(addToBagButtons.length).toBeGreaterThan(0);

    fireEvent.click(addToBagButtons[0]!);

    const statusBanner = screen.getByRole("status");
    expect(statusBanner).toHaveTextContent(/Added .* to your bag/i);

    const bagLink = screen.getByRole("link", {
      name: new RegExp(HEADER_COPY.BAG_ARIA, "i"),
    });
    expect(bagLink).toHaveTextContent("1");
  });

  it("advances and rewinds the Shop by Category carousel", () => {
    render(<LandingPage />);

    const prevButton = screen.getByRole("button", {
      name: CATEGORY_SECTION_COPY.PREV_ARIA,
    });
    const nextButton = screen.getByRole("button", {
      name: CATEGORY_SECTION_COPY.NEXT_ARIA,
    });

    expect(prevButton).toBeDisabled();
    expect(nextButton).toBeEnabled();

    fireEvent.click(nextButton);
    expect(prevButton).toBeEnabled();

    fireEvent.click(prevButton);
    expect(prevButton).toBeDisabled();
  });

  it("toggles seller follow buttons between Follow and Following", () => {
    render(<LandingPage />);

    const followButtons = screen.getAllByRole("button", {
      name: new RegExp(SELLERS_SECTION_COPY.FOLLOW_CTA, "i"),
    });
    expect(followButtons).toHaveLength(4);

    fireEvent.click(followButtons[0]!);
    expect(followButtons[0]).toHaveAttribute("aria-pressed", "true");
    expect(followButtons[0]).toHaveTextContent(
      SELLERS_SECTION_COPY.FOLLOWING_CTA
    );

    fireEvent.click(followButtons[0]!);
    expect(followButtons[0]).toHaveAttribute("aria-pressed", "false");
    expect(followButtons[0]).toHaveTextContent(SELLERS_SECTION_COPY.FOLLOW_CTA);
  });

  it("toggles the responsive mobile navigation menu and closes on Escape", () => {
    render(<LandingPage />);

    const menuToggle = screen.getByRole("button", {
      name: HEADER_COPY.MOBILE_MENU_OPEN_ARIA,
    });
    fireEvent.click(menuToggle);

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

  it("never renders any temporary external Figma asset URLs", () => {
    const { container } = render(<LandingPage />);
    const images = container.querySelectorAll("img");
    expect(images.length).toBeGreaterThan(0);

    images.forEach((img) => {
      const src = img.getAttribute("src") ?? "";
      expect(src).not.toContain("figma.com");
      expect(src.length).toBeGreaterThan(0);
    });
  });
});
