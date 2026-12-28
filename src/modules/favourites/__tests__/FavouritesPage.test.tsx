import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { HEADER_COPY, LANDING_ROUTES } from "@/modules/landing/constants";
import { FavouritesPage } from "../components/FavouritesPage";
import { FAVOURITES_COPY } from "../constants";

const FIGMA_FAVOURITE_COUNT = 20;

function getHeartButtons() {
  return screen.getAllByRole("button", { name: /to wishlist$/i });
}

function searchFor(query: string) {
  fireEvent.change(
    screen.getByPlaceholderText(HEADER_COPY.SEARCH_PLACEHOLDER),
    { target: { value: query } }
  );
  fireEvent.click(screen.getByRole("button", { name: HEADER_COPY.SEARCH_CTA }));
}

describe("FavouritesPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
  });

  it("renders Figma 99:18478 heading, breadcrumb, and 20 pre-liked cards", () => {
    render(<FavouritesPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Your Favourite Finds, All in One Place",
      })
    ).toBeInTheDocument();
    expect(screen.getByText(FAVOURITES_COPY.SUBTITLE)).toBeInTheDocument();

    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(
      within(breadcrumb).getByRole("link", { name: "Home" })
    ).toHaveAttribute("href", "/");
    expect(within(breadcrumb).getByText("Favourites")).toHaveAttribute(
      "aria-current",
      "page"
    );

    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_FAVOURITE_COUNT);
    for (const heart of getHeartButtons()) {
      expect(heart).toHaveAttribute("aria-pressed", "true");
    }
  });

  it("marks the header heart as the current page with a filled icon and no badge", () => {
    render(<FavouritesPage />);

    const headerHeart = screen.getByRole("link", {
      name: HEADER_COPY.WISHLIST_ARIA,
    });
    expect(headerHeart).toHaveAttribute("aria-current", "page");
    expect(headerHeart.querySelector("svg")).toHaveClass("fill-[#5e7563]");
    expect(headerHeart).toHaveTextContent("");
  });

  it("removes a card when its heart is clicked and announces the new count", () => {
    render(<FavouritesPage />);

    fireEvent.click(getHeartButtons()[0]!);

    expect(screen.getAllByRole("article")).toHaveLength(
      FIGMA_FAVOURITE_COUNT - 1
    );
    expect(screen.getByRole("status")).toHaveTextContent("19 favourites");
  });

  it("shows a product liked elsewhere as the first card", () => {
    render(<FavouritesPage />);

    act(() => useWishlistStore.getState().toggle("abaya-premium-handbag-1"));

    const firstCard = screen.getAllByRole("article")[0]!;
    expect(within(firstCard).getByText("Premium Handbag")).toHaveAttribute(
      "href",
      "/abayas/abaya-premium-handbag-1"
    );
  });

  it("shows an empty state that links to the abayas catalog", () => {
    useWishlistStore.setState({ productIds: [] });
    render(<FavouritesPage />);

    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    expect(screen.getByText(FAVOURITES_COPY.EMPTY_MESSAGE)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: FAVOURITES_COPY.EXPLORE_CTA })
    ).toHaveAttribute("href", LANDING_ROUTES.ABAYAS);
  });

  it("searches within favourites and restores them after clearing", () => {
    render(<FavouritesPage />);

    searchFor("Handbag");
    expect(screen.getAllByRole("article")).toHaveLength(4);

    searchFor("no-such-piece");
    expect(
      screen.getByText(FAVOURITES_COPY.NO_MATCH_MESSAGE)
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: FAVOURITES_COPY.CLEAR_FILTERS_CTA })
    );
    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_FAVOURITE_COUNT);
  });

  it("adds a favourite to the bag with visible confirmation", () => {
    render(<FavouritesPage />);

    fireEvent.click(
      screen.getAllByRole("button", { name: /^Add to bag$/i })[0]!
    );

    expect(
      screen.getByText(/Added Elegant Women's Dress to your bag/i)
    ).toBeInTheDocument();
  });

  it("uses local images only", () => {
    const { container } = render(<FavouritesPage />);

    for (const image of container.querySelectorAll("main img")) {
      expect(image.getAttribute("src")).toMatch(/^\/assets\/.+\.webp$/);
    }
  });
});
