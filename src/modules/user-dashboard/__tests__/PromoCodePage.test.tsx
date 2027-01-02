import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { chooseSelectOption } from "@/shared/ui/choose-select-option";
import { PromoCodePage } from "../components/PromoCodePage";
import { usePromoStore } from "../promo-store";
import {
  filterPromoCodes,
  formatPromoDiscountValue,
  formatPromoExpiry,
  formatPromoFormExpiry,
  formatPromoUsedCount,
  parsePromoStatusFilter,
  parsePromoTypeFilter,
} from "../promo-utils";
import { DEMO_PROMO_CODES } from "../promo-data";

beforeEach(() => usePromoStore.getState().reset());

function openMenu(promoId: string) {
  fireEvent.keyDown(
    screen.getByRole("button", { name: `Actions for ${promoId}` }),
    { key: "Enter" }
  );
  return within(screen.getByRole("menu"));
}

describe("PromoCodePage", () => {
  it("shows the Figma promo table, filters, and create button", () => {
    render(<PromoCodePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Promo Code Management" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Create and manage promotional codes for your e-commerce platform"
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Create Promo Code" })
    ).toHaveAttribute("href", "/account/promo-code/new");
    expect(screen.getByLabelText("Filter by status")).toHaveTextContent(
      "All Status"
    );
    expect(screen.getByLabelText("Filter by discount type")).toHaveTextContent(
      "Expired"
    );
    expect(screen.getAllByText("OLD2025").length).toBeGreaterThan(1);
    expect(screen.getAllByText("Ismail").length).toBeGreaterThan(1);
    expect(screen.getAllByText("Perchatage").length).toBeGreaterThan(1);
    expect(screen.getAllByText("Active").length).toBeGreaterThan(1);
    expect(screen.getAllByText("Disabled").length).toBeGreaterThan(1);
    expect(
      within(screen.getByRole("table")).getByText("Expired")
    ).toBeInTheDocument();
    expect(screen.getAllByText("Dec 31, 2025")).toHaveLength(11);
    expect(screen.getAllByText("75/100").length).toBeGreaterThan(1);
    expect(screen.getAllByText("75/unlimited").length).toBeGreaterThan(1);
  });

  it("filters promo codes by status", () => {
    render(<PromoCodePage />);
    chooseSelectOption("Filter by status", "Expired");
    expect(screen.getByText("Ismail")).toBeInTheDocument();
    expect(screen.queryByText("OLD2025")).not.toBeInTheDocument();
    expect(
      within(screen.getByRole("table")).getByText("Expired")
    ).toBeInTheDocument();
  });

  it("opens the Figma promo details modal from the action menu", async () => {
    render(<PromoCodePage />);
    fireEvent.click(
      openMenu("promo-01").getByRole("menuitem", { name: "View Details" })
    );
    expect(
      await screen.findByRole("heading", { name: "Promo Code Details" })
    ).toBeInTheDocument();
    const dialog = within(screen.getByRole("dialog"));
    expect(dialog.getByText("Promo Code Name")).toBeInTheDocument();
    expect(dialog.getByText("OLD2025")).toBeInTheDocument();
    expect(dialog.getByText("Discount Type:")).toBeInTheDocument();
    expect(dialog.getByText("Perchantage")).toBeInTheDocument();
    expect(dialog.getByText("Discount Value:")).toBeInTheDocument();
    expect(dialog.getByText("15%")).toBeInTheDocument();
    expect(dialog.getByText("Minimum Order:")).toBeInTheDocument();
    expect(dialog.getByText("$20")).toBeInTheDocument();
    expect(dialog.getByText("Expiry Date:")).toBeInTheDocument();
    expect(dialog.getByText("12/31/2025")).toBeInTheDocument();
    expect(dialog.getByText("Usage Limited:")).toBeInTheDocument();
    expect(dialog.getByText("100")).toBeInTheDocument();
    expect(dialog.getByText("Applicable User:")).toBeInTheDocument();
    expect(dialog.getByText("New User")).toBeInTheDocument();
    expect(dialog.getByText("Applicable Category:")).toBeInTheDocument();
    expect(dialog.getByText("iPhone")).toBeInTheDocument();
    expect(dialog.getByText("Applicable Listing")).toBeInTheDocument();
    expect(dialog.getAllByText("iPhone 16 plus")).toHaveLength(10);
    expect(dialog.getByText("Update Order Status")).toBeInTheDocument();
    expect(dialog.getByRole("button", { name: "Active" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(dialog.getByRole("button", { name: "Disabled" })).toBeInTheDocument();
    expect(dialog.getByRole("button", { name: "Expiry" })).toBeInTheDocument();
    expect(dialog.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("links edit from the action menu", () => {
    render(<PromoCodePage />);
    expect(
      openMenu("promo-01").getByRole("menuitem", { name: "Edit" })
    ).toHaveAttribute("href", "/account/promo-code/promo-01");
  });

  it("deletes a promo code after confirmation", async () => {
    render(<PromoCodePage />);
    fireEvent.click(
      openMenu("promo-03").getByRole("menuitem", { name: "Delete" })
    );
    fireEvent.click(
      await screen.findByRole("button", { name: "Delete Promo Code" })
    );
    expect(
      within(screen.getByRole("table")).queryByText("Expired")
    ).not.toBeInTheDocument();
  });
});

describe("promo utils", () => {
  it("filters, formats, and parses promo values", () => {
    expect(filterPromoCodes(DEMO_PROMO_CODES, "expired", "figma")).toHaveLength(
      1
    );
    expect(formatPromoDiscountValue(DEMO_PROMO_CODES[0]!)).toBe("15%");
    expect(formatPromoUsedCount(DEMO_PROMO_CODES[0]!)).toEqual({
      used: "75",
      limit: "/100",
    });
    expect(formatPromoExpiry("2025-12-31")).toBe("Dec 31, 2025");
    expect(formatPromoFormExpiry("2025-12-31")).toBe("12/31/2025");
    expect(formatPromoFormExpiry("2026-04-27")).toBe("4/27/2026");
    expect(parsePromoStatusFilter("active")).toBe("active");
    expect(parsePromoTypeFilter("fixed")).toBe("fixed");
  });
});
