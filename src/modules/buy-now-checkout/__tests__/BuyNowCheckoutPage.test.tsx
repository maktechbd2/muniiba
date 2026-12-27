import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BuyNowCheckoutPage } from "../components/BuyNowCheckoutPage";

describe("BuyNowCheckoutPage integration", () => {
  it("renders breadcrumb, billing form fields, and Figma Order Summary values", () => {
    render(<BuyNowCheckoutPage />);

    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(breadcrumb).getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(
      within(breadcrumb).getByRole("link", { name: "Abayas" })
    ).toHaveAttribute("href", "/abayas");
    expect(within(breadcrumb).getByText("Checkout")).toHaveAttribute(
      "aria-current",
      "page"
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Billing Information" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("First name")).toBeInTheDocument();
    expect(screen.getByLabelText("Last name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Phone Number")).toBeInTheDocument();
    expect(screen.getByLabelText("Region/State")).toBeInTheDocument();
    expect(screen.getByLabelText("City")).toBeInTheDocument();
    expect(screen.getByLabelText("Zip Code")).toBeInTheDocument();
    expect(screen.getByLabelText("Address")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Order Summary" })
    ).toBeInTheDocument();
    expect(screen.getByText("Minimal Gold Jewelry")).toBeInTheDocument();
    expect(screen.getByText("$70")).toBeInTheDocument();
    expect(screen.getByText("Traditional Fashion Outfit")).toBeInTheDocument();
    expect(screen.getByText("$250")).toBeInTheDocument();
    expect(screen.getByText("$320.00")).toBeInTheDocument();
    expect(screen.getByText("$20.00")).toBeInTheDocument();
    expect(screen.getByText("$357.99 USD")).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /Place order/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back/i })).toHaveAttribute(
      "href",
      "/abayas/traditional-fashion-outfit"
    );
  });

  it("applies and removes promo codes and surfaces errors for invalid codes", () => {
    render(<BuyNowCheckoutPage />);

    const promoInput = screen.getByPlaceholderText("Promo code");
    const applyButton = screen.getByRole("button", { name: "Apply" });

    fireEvent.change(promoInput, { target: { value: "NOTVALID" } });
    fireEvent.click(applyButton);
    expect(screen.getByRole("alert")).toHaveTextContent(/valid promo code/i);

    fireEvent.change(promoInput, { target: { value: "LABISO10" } });
    fireEvent.click(applyButton);

    expect(screen.getByText("-$32.00")).toBeInTheDocument();
    expect(screen.getByText("$325.99 USD")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Remove promo code/i })
    );
    expect(screen.getByText("$357.99 USD")).toBeInTheDocument();
  });

  it("validates billing fields on Place order and opens confirmation dialog when valid", () => {
    render(<BuyNowCheckoutPage />);

    const placeOrderButton = screen.getByRole("button", {
      name: /Place order/i,
    });
    fireEvent.click(placeOrderButton);

    expect(screen.getByLabelText("First name")).toHaveAttribute(
      "aria-invalid",
      "true"
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("First name"), {
      target: { value: "Amina" },
    });
    fireEvent.change(screen.getByLabelText("Last name"), {
      target: { value: "Rahman" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "amina@labiso.com" },
    });
    fireEvent.change(screen.getByLabelText("Phone Number"), {
      target: { value: "+1 206 555 0199" },
    });
    fireEvent.change(screen.getByLabelText("Region/State"), {
      target: { value: "Washington" },
    });
    fireEvent.change(screen.getByLabelText("City"), {
      target: { value: "Seattle" },
    });
    fireEvent.change(screen.getByLabelText("Zip Code"), {
      target: { value: "98101" },
    });
    fireEvent.change(screen.getByLabelText("Address"), {
      target: { value: "410 Pine Street, Apt 4B" },
    });

    fireEvent.click(placeOrderButton);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText(/Order Confirmed/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/Amina Rahman/i)).toBeInTheDocument();
    expect(within(dialog).getByText("$357.99 USD")).toBeInTheDocument();

    fireEvent.click(
      within(dialog).getByRole("button", { name: /Close order confirmation/i })
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
