import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuthStore } from "@/core/auth/auth-store";
import { LandingHeader } from "../components/LandingHeader";
import { HEADER_COPY } from "../constants";

const linkStatus = vi.hoisted(() => ({ pending: false }));

vi.mock("next/link", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/link")>()),
  useLinkStatus: () => linkStatus,
}));

const WISHLIST_COUNT = 3;
const FILLED_CLASS = "fill-[#5e7563]";

function renderWishlistLink(isWishlistActive?: boolean) {
  render(
    <LandingHeader
      draftQuery=""
      wishlistCount={WISHLIST_COUNT}
      bagCount={0}
      isMobileMenuOpen={false}
      isWishlistActive={isWishlistActive}
      categories={[]}
      activeCategorySlug={null}
      onDraftQueryChange={vi.fn()}
      onSubmitSearch={vi.fn()}
      onToggleMobileMenu={vi.fn()}
      onCloseMobileMenu={vi.fn()}
      onSelectCategory={vi.fn()}
    />
  );
  return screen.getByRole("link", {
    name: new RegExp(HEADER_COPY.WISHLIST_ARIA, "i"),
  });
}

describe("LandingHeader wishlist heart", () => {
  beforeEach(() => {
    linkStatus.pending = false;
    useAuthStore.getState().clearUser();
  });

  it("links to the public favourites page with an outlined heart and count by default", () => {
    const link = renderWishlistLink();

    expect(link).toHaveAttribute("href", "/favourites");
    expect(link).not.toHaveAttribute("aria-current");
    expect(link).toHaveTextContent(String(WISHLIST_COUNT));
    expect(link.querySelector("svg")).not.toHaveClass(FILLED_CLASS);
  });

  it("fills the heart as soon as it is clicked, while navigation is pending", () => {
    linkStatus.pending = true;

    expect(renderWishlistLink().querySelector("svg")).toHaveClass(FILLED_CLASS);
  });

  it("fills the heart and hides the count on the favourites page", () => {
    const link = renderWishlistLink(true);

    expect(link).toHaveAttribute("aria-current", "page");
    expect(link.querySelector("svg")).toHaveClass(FILLED_CLASS);
    expect(link).toHaveTextContent("");
  });

  it("links a signed-in shopper to account likes", () => {
    useAuthStore.getState().setUser({
      userId: "demo-user",
      email: "demo@labiso.com",
      name: "Atik Adnan",
      role: "CUSTOMER",
    });

    expect(renderWishlistLink()).toHaveAttribute("href", "/account/likes");
  });
});
