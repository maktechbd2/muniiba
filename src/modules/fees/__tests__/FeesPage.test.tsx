import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { HEADER_COPY, LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { FeesPage } from "../components/FeesPage";
import { FEES_COPY, FEES_IDS } from "../constants";

const FIGMA_TIER_RATES = ["0%", "~5%", "8–10%"];
const FIGMA_EARNING_STEPS = [
  "List Your Items",
  "Make a Sale",
  "Commission Deducted",
  "Receive Earnings",
];
const FIGMA_PAYOUT_STAGES = [
  "Buyer Completes Payment",
  "Seller Ships the Item",
  "Delivery Is Confirmed",
  "Seller Receives Earnings",
];

function getMain() {
  return within(screen.getByRole("main"));
}

function getListTitles(list: HTMLElement) {
  return within(list)
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);
}

describe("FeesPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
  });

  it("renders the Figma 74:1064 headings in order", () => {
    render(<FeesPage />);

    const main = getMain();
    expect(main.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Transparent Fees. More Reasons to Sell."
    );
    expect(
      main
        .getAllByRole("heading", { level: 2 })
        .map((heading) => heading.textContent)
    ).toEqual([
      "Your First 3 Months Are on Us.",
      "Fair Fees. More Room to Grow.",
      "Simple Fees. Easy Earnings.",
      "Your Sales. Your Earnings. Made Simple.",
    ]);
  });

  it("shows the three commission tiers with their rates and features", () => {
    render(<FeesPage />);

    const tiers = getMain().getByRole("list", { name: FEES_COPY.TIERS_ARIA });
    const cards = [...tiers.querySelectorAll(":scope > li")];
    expect(cards).toHaveLength(FIGMA_TIER_RATES.length);
    FIGMA_TIER_RATES.forEach((rate, index) => {
      const card = within(cards[index] as HTMLElement);
      expect(card.getByText(rate)).toBeInTheDocument();
      expect(card.getAllByRole("listitem")).toHaveLength(4);
    });
    expect(
      screen.getByText(FEES_COPY.NOTICE_TITLE)
    ).toBeInTheDocument();
  });

  it("lists the earning steps and payout stages in Figma order", () => {
    render(<FeesPage />);

    const main = getMain();
    expect(
      getListTitles(main.getByRole("list", { name: FEES_COPY.STEPS_ARIA }))
    ).toEqual(FIGMA_EARNING_STEPS);
    expect(
      getListTitles(main.getByRole("list", { name: FEES_COPY.STAGES_ARIA }))
    ).toEqual(FIGMA_PAYOUT_STAGES);
  });

  it("sends sellers to sign-up and keeps in-page links on the page", () => {
    render(<FeesPage />);

    const main = getMain();
    for (const name of [
      FEES_COPY.START_SELLING_CTA,
      FEES_COPY.FOUNDING_CTA,
      FEES_COPY.APPLY_CTA,
      FEES_COPY.GET_STARTED_CTA,
    ]) {
      expect(main.getByRole("link", { name })).toHaveAttribute(
        "href",
        LANDING_ROUTES.SELL
      );
    }
    expect(
      main.getByRole("link", { name: FEES_COPY.EXPLORE_OFFER_CTA })
    ).toHaveAttribute("href", `#${FEES_IDS.FOUNDING_OFFER}`);
    expect(
      main.getByRole("link", { name: FEES_COPY.SELLER_GUIDE_CTA })
    ).toHaveAttribute("href", LANDING_ROUTES.HOW_IT_WORKS);
  });

  it("uses a local webp hero photo with alt text", () => {
    render(<FeesPage />);

    const photos = getMain().getAllByRole("img");
    expect(photos).toHaveLength(1);
    expect(photos[0]).toHaveAccessibleName(FEES_COPY.HERO_IMAGE_ALT);
    expect(photos[0]?.getAttribute("src")).toMatch(
      /^\/assets\/fees\/[\w-]+\.webp$/
    );
  });

  it("has a skip link, the shared header and no breadcrumb", () => {
    render(<FeesPage />);

    expect(
      screen.getByRole("link", { name: FEES_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${FEES_IDS.MAIN_CONTENT}`);
    expect(screen.getByRole("main")).toHaveAttribute(
      "id",
      FEES_IDS.MAIN_CONTENT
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

describe("Footer Fees link", () => {
  it("opens the Fees page and leaves the neighbouring links unchanged", () => {
    render(<LandingFooter />);

    expect(screen.getByRole("link", { name: "Fees" })).toHaveAttribute(
      "href",
      "/fees"
    );
    expect(screen.getByRole("link", { name: "How It Works" })).toHaveAttribute(
      "href",
      LANDING_ROUTES.HOW_IT_WORKS
    );
    expect(
      screen.getByRole("link", { name: "Buyer Protection" })
    ).toHaveAttribute(
      "href",
      `${LANDING_ROUTES.STORY}&section=buyer-protection`
    );
  });
});
