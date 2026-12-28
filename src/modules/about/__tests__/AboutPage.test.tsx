import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import {
  HEADER_COPY,
  LANDING_ROUTES,
  STORY_COPY,
} from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { AboutPage } from "../components/AboutPage";
import { ABOUT_COPY, ABOUT_IDS } from "../constants";
import { ABOUT_COLLAGE_PHOTOS } from "../data";

const FIGMA_COLLAGE_PHOTO_COUNT = 5;

describe("AboutPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
  });

  it("renders the Figma 45:1498 headline, statement and story", () => {
    render(<AboutPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Connecting Fashion, Celebrating Culture, and Empowering Communities.",
      })
    ).toBeInTheDocument();
    expect(screen.getByText(ABOUT_COPY.STATEMENT)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: STORY_COPY.TITLE })
    ).toBeInTheDocument();
    for (const paragraph of STORY_COPY.PARAGRAPHS) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }
  });

  it("pairs each figure with its label and links Create Store to seller sign-up", () => {
    render(<AboutPage />);

    const terms = screen.getAllByRole("term").map((node) => node.textContent);
    const values = screen
      .getAllByRole("definition")
      .map((node) => node.textContent);
    expect(terms).toEqual(["success ratio", "Customer"]);
    expect(values).toEqual(["98%", "500+"]);

    expect(
      screen.getByRole("link", { name: ABOUT_COPY.CREATE_STORE_CTA })
    ).toHaveAttribute("href", LANDING_ROUTES.SELL);
  });

  it("shows all collage photos from local webp files with their own alt text", () => {
    render(<AboutPage />);

    expect(ABOUT_COLLAGE_PHOTOS).toHaveLength(FIGMA_COLLAGE_PHOTO_COUNT);
    const altTexts = ABOUT_COLLAGE_PHOTOS.map(({ alt }) => alt);
    expect(new Set(altTexts).size).toBe(FIGMA_COLLAGE_PHOTO_COUNT);
    for (const { alt, src } of ABOUT_COLLAGE_PHOTOS) {
      expect(src).toMatch(/^\/assets\/about\/[\w-]+\.webp$/);
      expect(screen.getByRole("img", { name: alt })).toHaveAttribute("src", src);
    }
  });

  it("has a skip link and no breadcrumb", () => {
    render(<AboutPage />);

    expect(
      screen.getByRole("link", { name: ABOUT_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${ABOUT_IDS.MAIN_CONTENT}`);
    expect(screen.getByRole("main")).toHaveAttribute(
      "id",
      ABOUT_IDS.MAIN_CONTENT
    );
    expect(
      screen.queryByRole("navigation", { name: "Breadcrumb" })
    ).not.toBeInTheDocument();
  });

  it("links every header category and shows live wishlist and bag counts", () => {
    render(<AboutPage />);

    const categoryNav = within(
      screen.getByRole("navigation", { name: HEADER_COPY.CATEGORY_NAV_ARIA })
    );
    expect(categoryNav.getAllByRole("link")).toHaveLength(NAV_CATEGORIES.length);
    expect(categoryNav.getByRole("link", { name: "Abayas" })).toHaveAttribute(
      "href",
      LANDING_ROUTES.ABAYAS
    );

    const bagLink = screen.getByRole("link", { name: HEADER_COPY.BAG_ARIA });
    expect(bagLink).toHaveTextContent(
      String(useCartStore.getState().items.length)
    );
    expect(
      screen.getByRole("link", { name: HEADER_COPY.WISHLIST_ARIA })
    ).toHaveTextContent(String(useWishlistStore.getState().productIds.length));
  });

  it("opens and closes the mobile menu", () => {
    render(<AboutPage />);

    fireEvent.click(
      screen.getByRole("button", { name: HEADER_COPY.MOBILE_MENU_OPEN_ARIA })
    );
    expect(
      screen.getByRole("dialog", { name: HEADER_COPY.MOBILE_MENU_DIALOG_ARIA })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Footer About Us link", () => {
  it("opens the About page and leaves the other company links unchanged", () => {
    render(<LandingFooter />);

    expect(screen.getByRole("link", { name: "About Us" })).toHaveAttribute(
      "href",
      "/about"
    );
    expect(screen.getByRole("link", { name: "Fees" })).toHaveAttribute(
      "href",
      `${LANDING_ROUTES.STORY}&section=fees`
    );
  });
});
