import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { HEADER_COPY, LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { PrivacyPage } from "../components/PrivacyPage";
import { PrivacySection } from "../components/PrivacySection";
import { PRIVACY_COPY, PRIVACY_IDS } from "../constants";
import { PRIVACY_SECTIONS } from "../data";

const EXPECTED_SECTIONS = [
  "01 Introduction",
  "02 Information We Collect",
  "03 How We Use Your Information",
  "04 How We Share Your Information",
  "05 Cookies & Website Analytics",
  "06 Data Security",
  "07 Data Retention",
  "08 Third-Party Services",
  "09 Children's Privacy",
];
const UNSAFE_COPY = '<img src=x onerror="alert(1)">';
const SAMPLE = { id: "sample", title: "Sample" };

function getMain() {
  return within(screen.getByRole("main"));
}

describe("PrivacySection", () => {
  it("renders paragraphs without an empty list", () => {
    render(
      <PrivacySection
        section={{
          ...SAMPLE,
          blocks: [{ kind: "paragraphs", paragraphs: ["Hello"] }],
        }}
        index={1}
      />
    );
    const region = screen.getByRole("region", { name: "02 Sample" });
    expect(within(region).getByText("Hello")).toBeInTheDocument();
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("labels a subsection list with its heading", () => {
    render(
      <PrivacySection
        section={{
          ...SAMPLE,
          blocks: [
            {
              kind: "subsection",
              heading: "Account Information",
              items: ["Full name", "Email address"],
            },
          ],
        }}
        index={0}
      />
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Account Information" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("list", { name: "Account Information" })
    ).toHaveTextContent("Full name");
  });

  it("renders labeled sharing entries with bold labels", () => {
    render(
      <PrivacySection
        section={{
          ...SAMPLE,
          blocks: [
            {
              kind: "labeled",
              lead: ["We may share relevant information."],
              entries: [
                {
                  label: "Stripe",
                  text: "To process payments.",
                },
              ],
              close: "We may also disclose information.",
            },
          ],
        }}
        index={3}
      />
    );
    const region = screen.getByRole("region", {
      name: "04 Sample",
    });
    expect(within(region).getByText("Stripe:")).toBeInTheDocument();
    expect(within(region).getByText(/To process payments/)).toBeInTheDocument();
  });

  it("renders markup in the copy as plain text", () => {
    const { container } = render(
      <PrivacySection
        section={{
          ...SAMPLE,
          blocks: [
            { kind: "paragraphs", paragraphs: [UNSAFE_COPY] },
            {
              kind: "subsection",
              heading: UNSAFE_COPY,
              items: [UNSAFE_COPY],
            },
          ],
        }}
        index={0}
      />
    );
    expect(screen.getByRole("listitem")).toHaveTextContent(UNSAFE_COPY);
    expect(container.querySelector("img")).toBeNull();
  });
});

describe("PrivacyPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
    render(<PrivacyPage />);
  });

  afterEach(() => vi.unstubAllGlobals());

  it("renders every Figma 81:6459 section in order", () => {
    expect(getMain().getByRole("heading", { level: 1 })).toHaveTextContent(
      "Privacy Policy"
    );
    EXPECTED_SECTIONS.forEach((name) => {
      expect(getMain().getByRole("region", { name })).toBeInTheDocument();
    });
    expect(getMain().getAllByRole("heading", { level: 2 })).toHaveLength(
      PRIVACY_SECTIONS.length
    );
  });

  it("lists the collected account fields under their subsection", () => {
    const collect = getMain().getByRole("region", {
      name: "02 Information We Collect",
    });
    expect(
      within(collect).getByRole("list", { name: "Account Information" })
    ).toHaveTextContent("Shop name and seller bio");
    expect(
      within(collect).getByRole("heading", {
        level: 3,
        name: "Payment Information",
      })
    ).toBeInTheDocument();
  });

  it("repeats the Figma payment note in the usage section", () => {
    const usage = getMain().getByRole("region", {
      name: "03 How We Use Your Information",
    });
    expect(
      within(usage).getByRole("list", {
        name: "We use collected information to:",
      })
    ).toHaveTextContent("Maintain platform security and prevent misuse.");
    expect(
      within(usage).getByRole("heading", {
        level: 3,
        name: "Payment Information",
      })
    ).toBeInTheDocument();
  });

  it("keeps the sharing labels and the no-sale statement", () => {
    const share = getMain().getByRole("region", {
      name: "04 How We Share Your Information",
    });
    expect(
      within(share).getByText("We do not sell your personal information.")
    ).toBeInTheDocument();
    expect(within(share).getByText("Stripe:")).toBeInTheDocument();
    expect(
      within(share).getByText("Shipping & Tracking Providers:")
    ).toBeInTheDocument();
  });

  it("shows the version and a Labiso disclaimer", () => {
    expect(getMain().getByText("Document Version: 3.4.1")).toBeInTheDocument();
    expect(getMain().getByText(PRIVACY_COPY.DISCLAIMER)).toBeInTheDocument();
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
      screen.getByRole("link", { name: PRIVACY_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${PRIVACY_IDS.MAIN_CONTENT}`);
    expect(screen.getByRole("main")).toHaveAttribute(
      "id",
      PRIVACY_IDS.MAIN_CONTENT
    );
    expect(screen.getByRole("main")).toHaveAttribute("tabindex", "-1");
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

describe("Footer Privacy Policy link", () => {
  it("opens the privacy page and leaves the other links unchanged", () => {
    render(<LandingFooter />);
    expect(
      screen.getByRole("link", { name: "Privacy Policy" })
    ).toHaveAttribute("href", "/privacy");
    expect(
      screen.getByRole("link", { name: "Terms Of Service" })
    ).toHaveAttribute("href", LANDING_ROUTES.TERMS);
  });
});
