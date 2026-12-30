import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MyOrdersPage } from "../components/MyOrdersPage";
import { DEMO_ORDERS } from "../data";

function getCard(index: number) {
  return within(screen.getAllByRole("article")[index]!);
}

function getFilter(name: string) {
  return within(
    screen.getByRole("group", { name: "Filter orders by status" })
  ).getByRole("button", { name });
}

describe("MyOrdersPage", () => {
  it("renders the heading, filters and order cards", () => {
    render(<MyOrdersPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "My Orders" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Track your purchases and manage your orders.")
    ).toBeInTheDocument();
    expect(getFilter("All Orders")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("article")).toHaveLength(9);

    const card = getCard(0);
    expect(card.getByText("LB-24081")).toBeInTheDocument();
    expect(card.getByText("Noor Collection")).toBeInTheDocument();
    expect(card.getByText("$200.00")).toBeInTheDocument();
    expect(card.getByText("Paid")).toBeInTheDocument();
    expect(
      screen.queryByRole("navigation", { name: "Breadcrumb" })
    ).not.toBeInTheDocument();
  });

  it("filters by status", () => {
    render(<MyOrdersPage />);
    fireEvent.click(getFilter("Shipped"));
    expect(getFilter("Shipped")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });

  it("enables Cancel only for paid orders", () => {
    render(<MyOrdersPage />);
    expect(getCard(0).getByRole("button", { name: /^Cancel/ })).toBeEnabled();
    expect(getCard(1).getByRole("button", { name: /^Cancel/ })).toBeDisabled();
  });

  it("shows the refund amount and payment method before cancelling", () => {
    render(<MyOrdersPage />);
    fireEvent.click(getCard(0).getByRole("button", { name: /^Cancel/ }));
    const dialog = within(
      screen.getByRole("alertdialog", { name: "Cancel This Order?" })
    );
    expect(dialog.getByText(/full refund/)).toBeInTheDocument();
    expect(dialog.getByText("$200.00")).toBeInTheDocument();
    expect(dialog.getByText("Visa ending in 4242")).toBeInTheDocument();
  });

  it("keeps the order when the close icon is used", () => {
    render(<MyOrdersPage />);
    fireEvent.click(getCard(0).getByRole("button", { name: /^Cancel/ }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(getCard(0).getByText("Paid")).toBeInTheDocument();
  });

  it("cancels an order after confirmation", () => {
    render(<MyOrdersPage />);
    fireEvent.click(getCard(0).getByRole("button", { name: /^Cancel/ }));
    fireEvent.click(
      within(screen.getByRole("alertdialog")).getByRole("button", {
        name: "Confirm Cancellation",
      })
    );
    expect(getCard(0).getByText("Cancelled")).toBeInTheDocument();
  });

  it("keeps the order when confirmation is dismissed", () => {
    render(<MyOrdersPage />);
    fireEvent.click(getCard(0).getByRole("button", { name: /^Cancel/ }));
    fireEvent.click(screen.getByRole("button", { name: "Keep Order" }));
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(getCard(0).getByText("Paid")).toBeInTheDocument();
  });

  it("shows order details in a dialog", () => {
    render(<MyOrdersPage />);
    fireEvent.click(
      getCard(0).getByRole("button", { name: /^View order details/ })
    );
    const dialog = within(screen.getByRole("dialog"));
    expect(dialog.getByText("LB-24081")).toBeInTheDocument();
    fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows an empty state with a way back", () => {
    render(<MyOrdersPage orders={[DEMO_ORDERS[0]!]} />);
    fireEvent.click(getFilter("Completed"));
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Show all orders" }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
  });

  it("renders untrusted text as plain text", () => {
    const title = "<img src=x onerror=alert(1)>";
    render(<MyOrdersPage orders={[{ ...DEMO_ORDERS[0]!, title }]} />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(title);
  });
});
