import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { MyLikesPage } from "../components/MyLikesPage";
import { findFocusIdAfterRemoval, formatLikesCount } from "../utils";

const FIGMA_LIKES_COUNT = 20;

function getFirstCard() {
  return within(screen.getAllByRole("article")[0]!);
}

beforeEach(() => {
  localStorage.clear();
  useWishlistStore.setState(useWishlistStore.getInitialState(), true);
  useCartStore.setState({ items: [] });
});

describe("MyLikesPage", () => {
  it("renders the heading and the 20 liked cards from Figma 202:5356", () => {
    render(<MyLikesPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "My Likes" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Your saved modest fashion pieces, all in one place.")
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_LIKES_COUNT);
    expect(getFirstCard().getByText("New")).toBeInTheDocument();
    expect(
      getFirstCard().getByRole("link", { name: "Elegant Women's Dress" })
    ).toHaveAttribute("href", expect.stringMatching(/^\/abayas\//));
  });

  it("removes a card from the shared wishlist", () => {
    render(<MyLikesPage />);
    fireEvent.click(
      getFirstCard().getByRole("button", { name: /^Remove .* from likes$/ })
    );
    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_LIKES_COUNT - 1);
    expect(useWishlistStore.getState().productIds).toHaveLength(
      FIGMA_LIKES_COUNT - 1
    );
    expect(screen.getByText("19 likes")).toBeInTheDocument();
    expect(getFirstCard().getByRole("button", { name: /from likes$/ })).toHaveFocus();
  });

  it("shows products liked elsewhere first", () => {
    render(<MyLikesPage />);
    act(() => useWishlistStore.getState().toggle("abaya-premium-handbag-1"));
    expect(getFirstCard().getByText("Premium Handbag")).toBeInTheDocument();
  });

  it("adds a product to the cart and confirms it", () => {
    render(<MyLikesPage />);
    fireEvent.click(getFirstCard().getByRole("button", { name: /^Add to bag/ }));
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(
      screen.getByText(/Added Elegant Women's Dress to your bag/)
    ).toBeInTheDocument();
  });

  it("shows an empty state", () => {
    useWishlistStore.setState({ productIds: [] });
    render(<MyLikesPage />);
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Explore abayas" })
    ).toHaveAttribute("href", "/abayas");
  });

  it("formats the likes count", () => {
    expect(formatLikesCount(1)).toBe("1 like");
    expect(formatLikesCount(3)).toBe("3 likes");
  });

  it("picks a focus target after a card is removed", () => {
    expect(findFocusIdAfterRemoval(["a", "b"], "a")).toBe("remove-like-b");
    expect(findFocusIdAfterRemoval(["a", "b"], "b")).toBe("remove-like-a");
    expect(findFocusIdAfterRemoval(["a"], "a")).toBe("my-likes-heading");
  });
});
