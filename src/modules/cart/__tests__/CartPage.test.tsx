import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { HEADER_COPY, LANDING_ROUTES } from "@/modules/landing/constants";
import { useCartStore } from "../cart-store";
import { CartPage } from "../components/CartPage";
import { CART_COPY } from "../constants";

const DEMO_ITEM_COUNT = 3;

function getFirstCard() {
  return within(screen.getAllByRole("article")[0]!);
}

describe("CartPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
  });

  it("renders the Figma 101:19258 cards with seller, price, size and summary", () => {
    render(<CartPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: CART_COPY.HEADING })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(DEMO_ITEM_COUNT);

    const card = getFirstCard();
    expect(card.getByText("Damien Castaneda")).toBeInTheDocument();
    expect(card.getByText("@deesils_treasures")).toBeInTheDocument();
    expect(
      card.getByRole("heading", { name: /Hurley white and black plaid/ })
    ).toBeInTheDocument();
    expect(card.getByText("L")).toBeInTheDocument();
    expect(card.getAllByText("$12.00")).toHaveLength(3);
    expect(card.getByText(CART_COPY.SHIPPING_NOTE)).toBeInTheDocument();
    expect(card.getByRole("link", { name: "Checkout 1 Item" })).toHaveAttribute(
      "href",
      "/checkout"
    );
  });

  it("shows the breadcrumb and a filled, current cart icon without a badge", () => {
    render(<CartPage />);

    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(
      within(breadcrumb).getByRole("link", { name: "Home" })
    ).toHaveAttribute("href", "/");
    expect(within(breadcrumb).getByText("Cart")).toHaveAttribute(
      "aria-current",
      "page"
    );

    const cartLink = screen.getByRole("link", { name: HEADER_COPY.BAG_ARIA });
    expect(cartLink).toHaveAttribute("aria-current", "page");
    expect(cartLink.querySelector("svg")).toHaveClass("fill-[#5e7563]");
    expect(cartLink).toHaveTextContent("");
  });

  it("updates quantity, totals and checkout label, and stops at one", () => {
    render(<CartPage />);
    const card = getFirstCard();
    const decrease = card.getByRole("button", { name: /^Decrease quantity/ });
    const increase = card.getByRole("button", { name: /^Increase quantity/ });

    expect(decrease).toBeDisabled();
    fireEvent.click(increase);
    fireEvent.click(increase);

    expect(card.getByText("03")).toBeInTheDocument();
    expect(card.getAllByText("$36.00")).toHaveLength(2);
    expect(
      card.getByRole("link", { name: "Checkout 3 Items" })
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("5 items in your cart");

    fireEvent.click(decrease);
    expect(card.getByText("02")).toBeInTheDocument();
  });

  it("removes items one by one and ends on an empty state", () => {
    render(<CartPage />);

    for (let removed = 1; removed <= DEMO_ITEM_COUNT; removed += 1) {
      fireEvent.click(getFirstCard().getByRole("button", { name: /^Remove/ }));
      expect(screen.queryAllByRole("article")).toHaveLength(
        DEMO_ITEM_COUNT - removed
      );
    }

    expect(screen.getByText(CART_COPY.EMPTY_MESSAGE)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: CART_COPY.EXPLORE_CTA })
    ).toHaveAttribute("href", LANDING_ROUTES.ABAYAS);
  });

  it("uses local webp images only", () => {
    const { container } = render(<CartPage />);

    for (const image of container.querySelectorAll("main img")) {
      expect(image.getAttribute("src")).toMatch(/^\/assets\/.+\.webp$/);
    }
  });
});
