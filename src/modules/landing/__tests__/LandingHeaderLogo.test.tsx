import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LandingHeader } from "../components/LandingHeader";
import { HEADER_COPY, LANDING_ASSETS } from "../constants";

vi.mock("next/link", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/link")>()),
  useLinkStatus: () => ({ pending: false }),
}));

function renderHeader(isMobileMenuOpen = false) {
  render(
    <LandingHeader
      draftQuery=""
      wishlistCount={0}
      bagCount={0}
      isMobileMenuOpen={isMobileMenuOpen}
      categories={[]}
      activeCategorySlug={null}
      onDraftQueryChange={vi.fn()}
      onSubmitSearch={vi.fn()}
      onToggleMobileMenu={vi.fn()}
      onCloseMobileMenu={vi.fn()}
      onSelectCategory={vi.fn()}
    />
  );
}

describe("LandingHeader logo", () => {
  it("renders the full navbar logo image", () => {
    renderHeader();

    const homeLink = screen.getByRole("link", { name: HEADER_COPY.HOME_ARIA });
    const logo = homeLink.querySelector("img");

    expect(LANDING_ASSETS.LOGO).toBe("/assets/logo2.webp");
    expect(logo).not.toBeNull();
    expect(logo).toHaveAttribute("src", "/assets/logo2.webp");
    expect(logo).toHaveAttribute("alt", HEADER_COPY.BRAND_NAME);
  });

  it("does not render the old split logo pieces", () => {
    renderHeader();

    const sources = [...document.querySelectorAll("img")].map((image) =>
      image.getAttribute("src")
    );

    expect(sources).not.toContain("/assets/landing/logo-wordmark.svg");
    expect(sources).not.toContain("/assets/landing/logo-rules.svg");
    expect(sources).not.toContain("/assets/landing/logo-tagline.svg");
  });

  it("renders the navbar logo inside the open mobile sidebar", () => {
    renderHeader(true);

    const drawer = screen.getByRole("dialog", {
      name: HEADER_COPY.MOBILE_MENU_DIALOG_ARIA,
    });
    const drawerLogo = drawer.querySelector("img");

    expect(drawerLogo).not.toBeNull();
    expect(drawerLogo).toHaveAttribute("src", "/assets/logo2.webp");
    expect(drawerLogo).toHaveAttribute("alt", HEADER_COPY.BRAND_NAME);
  });
});
