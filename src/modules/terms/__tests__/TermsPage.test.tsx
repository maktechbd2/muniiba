import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { HEADER_COPY, LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { TermsPage } from "../components/TermsPage";
import { TermsSection } from "../components/TermsSection";
import { TERMS_COPY, TERMS_IDS } from "../constants";
import { TERMS_SECTIONS } from "../data";

const EXPECTED_SECTIONS = [
  "01 Introduction",
  "02 Eligibility & User Accounts",
  "03 Buyer Responsibilities",
  "04 Seller Responsibilities",
  "05 Product Listings & Marketplace Rules",
];
const EXPECTED_RULE_COUNTS = [0, 5, 6, 7, 5];
const UNSAFE_COPY = '<img src=x onerror="alert(1)">';
const SAMPLE = { id: "sample", title: "Sample" };

function getMain() {
  return within(screen.getByRole("main"));
}

describe("TermsSection", () => {
  it("renders a paragraph-only section without an empty list", () => {
    render(<TermsSection section={{ ...SAMPLE, intro: "Hello" }} index={1} />);
    const region = screen.getByRole("region", { name: "02 Sample" });
    expect(within(region).getByText("Hello")).toBeInTheDocument();
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("renders markup in the rules as plain text", () => {
    const { container } = render(
      <TermsSection
        section={{ ...SAMPLE, intro: UNSAFE_COPY, rules: [UNSAFE_COPY] }}
        index={0}
      />
    );
    expect(screen.getByRole("listitem")).toHaveTextContent(UNSAFE_COPY);
    expect(container.querySelector("img")).toBeNull();
  });
});

describe("TermsPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
    render(<TermsPage />);
  });

  afterEach(() => vi.unstubAllGlobals());

  it("renders every Figma 81:6178 section in order", () => {
    expect(getMain().getByRole("heading", { level: 1 })).toHaveTextContent(
      "Terms of Service"
    );
    EXPECTED_SECTIONS.forEach((name, index) => {
      const region = getMain().getByRole("region", { name });
      expect(within(region).queryAllByRole("listitem")).toHaveLength(
        EXPECTED_RULE_COUNTS[index]!
      );
    });
    expect(getMain().getAllByRole("heading", { level: 2 })).toHaveLength(
      TERMS_SECTIONS.length
    );
  });

  it("frames the marketplace rules as prohibitions", () => {
    expect(
      getMain().getByRole("list", { name: "Users must not:" })
    ).toHaveTextContent("Publish fraudulent or deceptive listings.");
  });

  it("shows the version and a Labiso disclaimer", () => {
    expect(getMain().getByText("Document Version: 3.4.1")).toBeInTheDocument();
    expect(getMain().getByText(TERMS_COPY.DISCLAIMER)).toBeInTheDocument();
    expect(screen.getByRole("main").textContent).not.toMatch(/maktech/i);
  });

  it("returns to the top of the page", () => {
    const scrollTo = vi.fn();
    vi.stubGlobal("scrollTo", scrollTo);
    vi.stubGlobal("matchMedia", () => ({ matches: false }));

    const button = getMain().getByRole("button", { name: "Back to Top" });
    expect(button).toHaveClass("cursor-pointer");
    expect(button.querySelector("svg.lucide")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
    fireEvent.click(button);

    expect(scrollTo).toHaveBeenCalledOnce();
    expect(screen.getByRole("main")).toHaveFocus();
  });

  it("has a skip link, the shared header and no breadcrumb", () => {
    expect(
      screen.getByRole("link", { name: TERMS_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${TERMS_IDS.MAIN_CONTENT}`);
    expect(screen.getByRole("main")).toHaveAttribute(
      "id",
      TERMS_IDS.MAIN_CONTENT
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

describe("Footer Terms Of Service link", () => {
  it("opens the terms page and leaves the other links unchanged", () => {
    render(<LandingFooter />);
    expect(
      screen.getByRole("link", { name: "Terms Of Service" })
    ).toHaveAttribute("href", "/terms");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      LANDING_ROUTES.CONTACT
    );
  });
});
