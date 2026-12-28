import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { HEADER_COPY, LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { HowItWorksPage } from "../components/HowItWorksPage";
import { HOW_IT_WORKS_COPY, HOW_IT_WORKS_IDS } from "../constants";

const FIGMA_BUYER_STEPS = [
  "Discover Your Style",
  "Find Your Perfect Piece",
  "Connect with Sellers",
  "Shop with Confidence",
  "Enjoy Your Find",
];

const FIGMA_SELLER_STEPS = [
  "Create Your Seller Account",
  "Showcase Your Collection",
  "Reach Your Audience",
  "Manage Your Orders",
  "Grow Your Business",
];

const FIGMA_BENEFITS = [
  "Fashion with Purpose",
  "New & Pre-Loved Finds",
  "A Community That Connects",
  "Style for Every Occasion",
];

function getRegionByHeading(name: string) {
  return within(screen.getByRole("region", { name }));
}

function getItemTitles(list: HTMLElement) {
  return within(list)
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);
}

describe("HowItWorksPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
  });

  it("renders the Figma 45:2329 headings in order", () => {
    render(<HowItWorksPage />);

    const main = within(screen.getByRole("main"));
    expect(main.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Modest Fashion Made Simple."
    );
    expect(
      main
        .getAllByRole("heading", { level: 2 })
        .map((heading) => heading.textContent)
    ).toEqual([
      "Your Next Favorite Find Is Just a Few Steps Away.",
      "Turn Your Passion for Fashion into Opportunity.",
      "More Than a Marketplace. A Thriving Community.",
    ]);
  });

  it("pairs each hero figure with its label", () => {
    render(<HowItWorksPage />);

    const terms = screen.getAllByRole("term").map((node) => node.textContent);
    const values = screen
      .getAllByRole("definition")
      .map((node) => node.textContent);
    expect(terms).toEqual([
      "Curated Artisans",
      "Founder Comm.",
      "Boutique Access",
    ]);
    expect(values).toEqual(["100%", "0%", "Direct"]);
  });

  it("lists the buyer steps, seller steps and benefits in Figma order", () => {
    render(<HowItWorksPage />);

    const buyers = getRegionByHeading(HOW_IT_WORKS_COPY.BUYERS_HEADING);
    const sellers = getRegionByHeading(HOW_IT_WORKS_COPY.SELLERS_HEADING);
    const benefits = getRegionByHeading(
      `${HOW_IT_WORKS_COPY.BENEFITS_HEADING_START} ${HOW_IT_WORKS_COPY.BENEFITS_HEADING_END}`
    );

    expect(getItemTitles(buyers.getByRole("list"))).toEqual(FIGMA_BUYER_STEPS);
    expect(getItemTitles(sellers.getByRole("list"))).toEqual(
      FIGMA_SELLER_STEPS
    );
    expect(getItemTitles(benefits.getByRole("list"))).toEqual(FIGMA_BENEFITS);
  });

  it("sends shoppers to a real catalogue and sellers to seller sign-up", () => {
    render(<HowItWorksPage />);

    const main = within(screen.getByRole("main"));
    const shoppingLinks = [
      main.getByRole("link", { name: "Start Exploring" }),
      ...main.getAllByRole("link", { name: "Start Shopping" }),
    ];
    expect(shoppingLinks).toHaveLength(3);
    for (const link of shoppingLinks) {
      expect(link).toHaveAttribute("href", LANDING_ROUTES.ABAYAS);
    }
    for (const name of ["Become a Seller", "Explore Founding Seller Benefits"]) {
      expect(main.getByRole("link", { name })).toHaveAttribute(
        "href",
        LANDING_ROUTES.SELL
      );
    }
  });

  it("uses local webp photos with alt text", () => {
    render(<HowItWorksPage />);

    const photos = within(screen.getByRole("main")).getAllByRole("img");
    expect(photos).toHaveLength(2);
    for (const photo of photos) {
      expect(photo).toHaveAccessibleName();
      expect(photo.getAttribute("src")).toMatch(
        /^\/assets\/how-it-works\/[\w-]+\.webp$/
      );
    }
  });

  it("has a skip link, the shared header and no breadcrumb", () => {
    render(<HowItWorksPage />);

    expect(
      screen.getByRole("link", { name: HOW_IT_WORKS_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${HOW_IT_WORKS_IDS.MAIN_CONTENT}`);
    expect(screen.getByRole("main")).toHaveAttribute(
      "id",
      HOW_IT_WORKS_IDS.MAIN_CONTENT
    );
    expect(
      within(
        screen.getByRole("navigation", { name: HEADER_COPY.CATEGORY_NAV_ARIA })
      ).getAllByRole("link")
    ).toHaveLength(NAV_CATEGORIES.length);
    expect(
      screen.queryByRole("navigation", { name: "Breadcrumb" })
    ).not.toBeInTheDocument();
  });
});

describe("Footer How It Works link", () => {
  it("opens the page and leaves the neighbouring links unchanged", () => {
    render(<LandingFooter />);

    expect(screen.getByRole("link", { name: "How It Works" })).toHaveAttribute(
      "href",
      "/how-it-works"
    );
    expect(screen.getByRole("link", { name: "About Us" })).toHaveAttribute(
      "href",
      LANDING_ROUTES.ABOUT
    );
    expect(screen.getByRole("link", { name: "Fees" })).toHaveAttribute(
      "href",
      `${LANDING_ROUTES.STORY}&section=fees`
    );
  });
});
