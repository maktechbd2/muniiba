import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { PromoFormPage } from "../components/PromoFormPage";
import { usePromoStore } from "../promo-store";

const notFound = vi.fn();
const push = vi.fn();

vi.mock("next/navigation", () => ({
  notFound: () => {
    notFound();
    throw new Error("NEXT_NOT_FOUND");
  },
  useRouter: () => ({ push }),
}));

beforeEach(() => {
  usePromoStore.getState().reset();
  notFound.mockReset();
  push.mockReset();
});

describe("PromoFormPage", () => {
  it("shows the Figma edit promo form", () => {
    render(<PromoFormPage promoId="promo-01" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Edit Promo Code" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back" })).toHaveAttribute(
      "href",
      "/account/promo-code"
    );
    expect(screen.getByLabelText("Promo Code")).toHaveValue("OLD2025");
    expect(screen.getByRole("button", { name: "Percentage (%)" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByLabelText("Discount Value")).toHaveValue("15");
    expect(screen.getByLabelText("Minimum Order Amount")).toHaveValue("20");
    expect(screen.getByLabelText("Expiry Date")).toHaveValue("2025-12-31");
    expect(screen.getByLabelText("Usage Limit")).toHaveValue("100");
    expect(screen.getByLabelText("Applicable Category")).toHaveTextContent(
      "iPhone"
    );
    expect(screen.getByLabelText("Select listing")).toHaveTextContent("iPhone");
    expect(
      screen.getByRole("button", { name: "Remove listing abayas for women" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Remove listing tops" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Remove listing iPhone 16 plus" })
    ).not.toBeInTheDocument();
    expect(screen.getByText("12/31/2025")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save Changes" })).toBeInTheDocument();
  });

  it("shows the create promo form", () => {
    render(<PromoFormPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Create Promo Code" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Promo Code")).toHaveValue("");
  });

  it("saves an edited promo code", () => {
    render(<PromoFormPage promoId="promo-01" />);
    fireEvent.change(screen.getByLabelText("Promo Code"), {
      target: { value: "SAVE10" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save Changes" }));
    expect(usePromoStore.getState().codes[0]?.code).toBe("SAVE10");
    expect(push).toHaveBeenCalledWith("/account/promo-code");
  });

  it("calls notFound for an unknown promo id", () => {
    expect(() => render(<PromoFormPage promoId="missing" />)).toThrow(
      "NEXT_NOT_FOUND"
    );
    expect(notFound).toHaveBeenCalled();
  });
});
