import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LandingHeader } from "../components/LandingHeader";
import { HEADER_COPY } from "../constants";

const linkStatus = vi.hoisted(() => ({ pending: false }));

vi.mock("next/link", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/link")>()),
  useLinkStatus: () => linkStatus,
}));

const BAG_COUNT = 4;
const FILLED_CLASS = "fill-[#5e7563]";

function renderCartLink(isCartActive?: boolean) {
  render(
    <LandingHeader
      draftQuery=""
      wishlistCount={0}
      bagCount={BAG_COUNT}
      isMobileMenuOpen={false}
      isCartActive={isCartActive}
      categories={[]}
      activeCategorySlug={null}
      onDraftQueryChange={vi.fn()}
      onSubmitSearch={vi.fn()}
      onToggleMobileMenu={vi.fn()}
      onCloseMobileMenu={vi.fn()}
      onSelectCategory={vi.fn()}
    />
  );
  return screen.getByRole("link", { name: HEADER_COPY.BAG_ARIA });
}

describe("LandingHeader cart icon", () => {
  beforeEach(() => {
    linkStatus.pending = false;
  });

  it("links to the cart with an outlined icon and count by default", () => {
    const link = renderCartLink();

    expect(link).toHaveAttribute("href", "/cart");
    expect(link).not.toHaveAttribute("aria-current");
    expect(link).toHaveTextContent(String(BAG_COUNT));
    expect(link.querySelector("svg")).not.toHaveClass(FILLED_CLASS);
  });

  it("fills as soon as it is clicked, while navigation is pending", () => {
    linkStatus.pending = true;

    expect(renderCartLink().querySelector("svg")).toHaveClass(FILLED_CLASS);
  });

  it("stays filled and hides the count on the cart page", () => {
    const link = renderCartLink(true);

    expect(link).toHaveAttribute("aria-current", "page");
    expect(link.querySelector("svg")).toHaveClass(FILLED_CLASS);
    expect(link).toHaveTextContent("");
  });
});
