import { existsSync } from "node:fs";
import path from "node:path";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { HEADER_COPY, LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { BuyerProtectionPage } from "../components/BuyerProtectionPage";
import { ProtectionCard } from "../components/ProtectionCard";
import { TrustBadgeItem } from "../components/TrustBadgeItem";
import { BUYER_PROTECTION_COPY, BUYER_PROTECTION_IDS } from "../constants";
import { HERO_TRUST_BADGES, PROTECTIONS } from "../data";

const FIGMA_HEADLINE = "Shop with Confidence on Labiso.";
const FIGMA_SECTION_HEADING = "What Helps Protect Your Purchase";
const FIGMA_PROTECTIONS = [
  { title: "Secure Payments", assurance: "Bank-Grade Encryption" },
  { title: "Order Tracking", assurance: "Live Milestone Updates" },
  { title: "Buyer Support", assurance: "Dedicated Concierge" },
];
const FIGMA_TRUST_BADGES = [
  { value: "0%", label: "Founding Seller Rate" },
  { value: "Stripe Connect", label: "Escrow Payouts" },
  { value: "$0", label: "Monthly Subscriptions" },
];
const ICONS_PER_CARD = 2;
const UNSAFE_COPY = '<img src=x onerror="alert(1)">';

function getMain() {
  return within(screen.getByRole("main"));
}

function getHeadingTexts(items: readonly HTMLElement[]) {
  return items.map(
    (item) => within(item).getByRole("heading", { level: 3 }).textContent
  );
}

function getListItems(name: string) {
  return within(getMain().getByRole("list", { name })).getAllByRole("listitem");
}

function expectBadgeContent(
  item: HTMLElement,
  badge: { readonly value: string; readonly label: string }
) {
  expect(within(item).getByText(badge.value)).toBeInTheDocument();
  expect(within(item).getByText(badge.label)).toBeInTheDocument();
}

describe("ProtectionCard", () => {
  it("renders the title, description, assurance and decorative icons", () => {
    const protection = PROTECTIONS[0]!;
    const { container } = render(<ProtectionCard protection={protection} />);

    expect(
      screen.getByRole("heading", { level: 3, name: protection.title })
    ).toBeInTheDocument();
    expect(screen.getByText(protection.description)).toBeInTheDocument();
    expect(screen.getByText(protection.assurance)).toBeInTheDocument();

    const icons = container.querySelectorAll("svg.lucide");
    expect(icons).toHaveLength(ICONS_PER_CARD);
    icons.forEach((icon) => expect(icon).toHaveAttribute("aria-hidden", "true"));
  });

  it("renders markup in copy as plain text", () => {
    const { container } = render(
      <ProtectionCard
        protection={{ ...PROTECTIONS[0]!, description: UNSAFE_COPY }}
      />
    );

    expect(screen.getByText(UNSAFE_COPY)).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
  });
});

describe("TrustBadgeItem", () => {
  it.each(HERO_TRUST_BADGES)("renders the $label badge", (badge) => {
    const { container } = render(<TrustBadgeItem badge={badge} />);

    expectBadgeContent(screen.getByRole("listitem"), badge);
    expect(container.querySelector("svg.lucide") !== null).toBe(
      badge.icon !== undefined
    );
  });
});

describe("BuyerProtectionPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
    render(<BuyerProtectionPage />);
  });

  it("renders the Figma 74:2256 headings", () => {
    const main = getMain();
    expect(main.getByRole("heading", { level: 1 }).textContent).toBe(
      FIGMA_HEADLINE
    );
    expect(
      main.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)
    ).toEqual([FIGMA_SECTION_HEADING]);
  });

  it("shows the hero trust badges and the verified assurance", () => {
    const badges = getListItems(BUYER_PROTECTION_COPY.TRUST_BADGES_ARIA);
    expect(badges).toHaveLength(FIGMA_TRUST_BADGES.length);
    FIGMA_TRUST_BADGES.forEach((badge, index) =>
      expectBadgeContent(badges[index]!, badge)
    );

    const main = getMain();
    expect(main.getByText("Buyer Safe Assurance")).toBeInTheDocument();
    expect(main.getByText("Stripe Verified Marketplace")).toBeInTheDocument();
    expect(main.getByText("Verified")).toBeInTheDocument();
  });

  it("lists the three protections in Figma order", () => {
    const cards = getListItems(BUYER_PROTECTION_COPY.PROTECTIONS_ARIA);
    expect(getHeadingTexts(cards)).toEqual(
      FIGMA_PROTECTIONS.map(({ title }) => title)
    );
    FIGMA_PROTECTIONS.forEach(({ assurance }, index) =>
      expect(within(cards[index]!).getByText(assurance)).toBeInTheDocument()
    );
  });

  it("links the call to action to the protections section", () => {
    const link = getMain().getByRole("link", {
      name: "How Buyer Protection Works",
    });
    expect(link).toHaveAttribute(
      "href",
      `#${BUYER_PROTECTION_IDS.PROTECTIONS}`
    );
    expect(link).toHaveClass("cursor-pointer");
    expect(
      screen.getByRole("region", { name: FIGMA_SECTION_HEADING })
    ).toHaveAttribute("id", BUYER_PROTECTION_IDS.PROTECTIONS);
  });

  it("uses one local webp photo that exists in public", () => {
    const photos = getMain().getAllByRole("img");
    expect(photos).toHaveLength(1);
    expect(photos[0]).toHaveAccessibleName(
      BUYER_PROTECTION_COPY.HERO_IMAGE_ALT
    );
    const src = photos[0]!.getAttribute("src") ?? "";
    expect(src).toMatch(/^\/assets\/[\w/-]+\.webp$/);
    expect(existsSync(path.join(process.cwd(), "public", src))).toBe(true);
  });

  it("has a skip link, the shared header and no breadcrumb", () => {
    expect(
      screen.getByRole("link", { name: BUYER_PROTECTION_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${BUYER_PROTECTION_IDS.MAIN_CONTENT}`);
    expect(screen.getByRole("main")).toHaveAttribute(
      "id",
      BUYER_PROTECTION_IDS.MAIN_CONTENT
    );
    const nav = screen.getByRole("navigation", {
      name: HEADER_COPY.CATEGORY_NAV_ARIA,
    });
    expect(within(nav).getAllByRole("link")).toHaveLength(
      NAV_CATEGORIES.length
    );
    expect(
      screen.queryByRole("navigation", { name: "Breadcrumb" })
    ).not.toBeInTheDocument();
  });
});

describe("Footer Buyer Protection link", () => {
  it("opens the Buyer Protection page and leaves the other links unchanged", () => {
    render(<LandingFooter />);

    expect(
      screen.getByRole("link", { name: "Buyer Protection" })
    ).toHaveAttribute("href", "/buyer-protection");
    expect(screen.getByRole("link", { name: "Fees" })).toHaveAttribute(
      "href",
      LANDING_ROUTES.FEES
    );
  });
});
