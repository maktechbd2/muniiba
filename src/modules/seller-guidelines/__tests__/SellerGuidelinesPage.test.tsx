import { existsSync } from "node:fs";
import path from "node:path";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { HEADER_COPY, LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { GuidelineCard } from "../components/GuidelineCard";
import { OrderColumn } from "../components/OrderColumn";
import { SellerGuidelinesPage } from "../components/SellerGuidelinesPage";
import { StepCard } from "../components/StepCard";
import { TextLines } from "../components/TextLines";
import {
  SELLER_GUIDELINES_COPY as COPY,
  SELLER_GUIDELINES_IDS as IDS,
} from "../constants";
import { GUIDELINES, ORDER_GROUPS, STEPS } from "../data";

const FIGMA_SECTIONS = {
  steps: "Get Started in a Few Simple Steps",
  guidelines: "Showcase Your Products the Right Way",
  orders: "Everything You Need to Know About Orders",
  trust: "Build Trust. Grow Your Business.",
};
const FIGMA_STEPS = [
  "Create Your Account",
  "Complete Your Profile",
  "Set Up Payments",
  "Prepare Your Store",
];
const FIGMA_GUIDELINES = [
  "High-Quality Photos",
  "Accurate Descriptions",
  "Correct Categories",
  "Product Details",
  "Item Condition",
  "Fair Pricing",
];
const FIGMA_ORDER_GROUPS = ["Orders & Shipping", "Payments & Payouts"];
const FIGMA_TRUST_PRACTICES = [
  "Accurate Product Information",
  "Professional Communication",
  "Responsible Fulfillment",
  "Genuine Product Photos",
  "Timely Responses",
  "Dedicated Labiso Support",
];
const RULES_PER_GROUP = 4;
const UNSAFE_COPY = '<img src=x onerror="alert(1)">';

function getTitles(name: string) {
  const region = screen.getByRole("region", { name });
  return within(region)
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);
}

describe("TextLines", () => {
  it("joins separate lines into one readable sentence", () => {
    const { container } = render(
      <p>
        <TextLines lines={["First part", "second part"]} />
      </p>
    );
    expect(container).toHaveTextContent("First part second part");
  });
});

describe("Seller guideline cards", () => {
  it("numbers a step from its position and hides decoration", () => {
    const { container } = render(<StepCard step={STEPS[0]!} index={1} />);

    expect(screen.getByText("02")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: STEPS[0]!.title })
    ).toBeInTheDocument();
    expect(container.querySelector("svg.lucide")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
  });

  it("renders markup in a description as plain text", () => {
    const { container } = render(
      <GuidelineCard
        guideline={{ ...GUIDELINES[0]!, description: [UNSAFE_COPY] }}
      />
    );

    expect(screen.getByText(UNSAFE_COPY)).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
  });

  it("lists every rule of an order group", () => {
    render(<OrderColumn group={ORDER_GROUPS[0]!} />);

    const list = screen.getByRole("list", { name: ORDER_GROUPS[0]!.title });
    expect(within(list).getAllByRole("listitem")).toHaveLength(RULES_PER_GROUP);
  });
});

describe("SellerGuidelinesPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
    render(<SellerGuidelinesPage />);
  });

  it("renders the Figma 75:3242 headings in order", () => {
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("heading", { level: 1 }).textContent).toBe(
      "Your Guide to Selling on Labiso"
    );
    expect(
      main.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)
    ).toEqual(Object.values(FIGMA_SECTIONS));
  });

  it("lists every card in Figma order", () => {
    expect(getTitles(FIGMA_SECTIONS.steps)).toEqual(FIGMA_STEPS);
    expect(getTitles(FIGMA_SECTIONS.guidelines)).toEqual(FIGMA_GUIDELINES);
    expect(getTitles(FIGMA_SECTIONS.orders)).toEqual(FIGMA_ORDER_GROUPS);
    expect(getTitles(FIGMA_SECTIONS.trust)).toEqual(FIGMA_TRUST_PRACTICES);
  });

  it("keeps the steps in an ordered list", () => {
    expect(screen.getByRole("list", { name: COPY.STEPS_ARIA }).tagName).toBe(
      "OL"
    );
  });

  it("sends sellers to sign-up", () => {
    const link = within(screen.getByRole("main")).getByRole("link", {
      name: "Start Selling",
    });
    expect(link).toHaveAttribute("href", LANDING_ROUTES.SELL);
    expect(link).toHaveClass("cursor-pointer");
  });

  it("uses one local webp photo that exists in public", () => {
    const photos = within(screen.getByRole("main")).getAllByRole("img");
    expect(photos).toHaveLength(1);
    expect(photos[0]).toHaveAccessibleName(COPY.HERO_IMAGE_ALT);
    const src = photos[0]!.getAttribute("src") ?? "";
    expect(src).toMatch(/^\/assets\/seller-guidelines\/[\w-]+\.webp$/);
    expect(existsSync(path.join(process.cwd(), "public", src))).toBe(true);
  });

  it("has a skip link, the shared header and no breadcrumb", () => {
    expect(
      screen.getByRole("link", { name: COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${IDS.MAIN_CONTENT}`);
    expect(screen.getByRole("main")).toHaveAttribute("id", IDS.MAIN_CONTENT);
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

describe("Footer Seller Guidelines link", () => {
  it("opens the page and leaves the other links unchanged", () => {
    render(<LandingFooter />);

    expect(
      screen.getByRole("link", { name: "Seller Guidelines" })
    ).toHaveAttribute("href", "/seller-guidelines");
    expect(
      screen.getByRole("link", { name: "Buyer Protection" })
    ).toHaveAttribute("href", LANDING_ROUTES.BUYER_PROTECTION);
  });
});
