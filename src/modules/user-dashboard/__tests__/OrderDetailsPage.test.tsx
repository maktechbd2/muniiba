import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { OrderDetailsPage } from "../components/OrderDetailsPage";
import { DEMO_ORDERS } from "../data";
import { useOrdersStore } from "../orders-store";

const ORDER = DEMO_ORDERS[0]!;

function mockClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
}

beforeEach(() => useOrdersStore.getState().reset());
afterEach(() => vi.useRealTimers());

describe("OrderDetailsPage", () => {
  it("shows the order header and a way back", () => {
    render(<OrderDetailsPage orderId={ORDER.id} />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Order #LB-24081" })
    ).toBeInTheDocument();
    expect(screen.getByText("Paid")).toBeInTheDocument();
    expect(
      screen.getByText("Placed May 28, 2025 at 10:42 AM CDT")
    ).toBeInTheDocument();
    expect(screen.getByText("2 items")).toBeInTheDocument();
    expect(screen.getByText("Visa ending in 4242")).toBeInTheDocument();
    expect(screen.getByText("TRACK ID #LB-24081")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to all orders" })
    ).toHaveAttribute("href", "/account/orders");
  });

  it("shows customer, products and totals", () => {
    render(<OrderDetailsPage orderId={ORDER.id} />);
    expect(screen.getByText("Zarah Islam")).toBeInTheDocument();
    expect(screen.getByText("095764")).toBeInTheDocument();

    const table = within(screen.getByRole("table"));
    expect(table.getAllByRole("columnheader")).toHaveLength(7);
    expect(table.getAllByRole("row")).toHaveLength(3);

    expect(screen.getByText("$180.00")).toBeInTheDocument();
    expect(screen.getByText("$20.00")).toBeInTheDocument();
    expect(screen.getAllByText("$200.00")).toHaveLength(2);
  });

  it("reflects an order cancelled from the list", () => {
    useOrdersStore.getState().markCancelled(ORDER.id);
    render(<OrderDetailsPage orderId={ORDER.id} />);
    expect(screen.getByText("Cancelled")).toBeInTheDocument();
  });

  it("copies the track ID and resets the label", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    mockClipboard(writeText);
    render(<OrderDetailsPage orderId={ORDER.id} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy Track ID" }));
    });
    expect(writeText).toHaveBeenCalledWith("LB-24081");
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();

    act(() => vi.runAllTimers());
    expect(
      screen.getByRole("button", { name: "Copy Track ID" })
    ).toBeInTheDocument();
  });

  it("reports a failed copy", async () => {
    mockClipboard(vi.fn().mockRejectedValue(new Error("denied")));
    render(<OrderDetailsPage orderId={ORDER.id} />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy Track ID" }));
    });
    expect(
      screen.getByRole("button", { name: "Copy failed" })
    ).toBeInTheDocument();
  });
});
