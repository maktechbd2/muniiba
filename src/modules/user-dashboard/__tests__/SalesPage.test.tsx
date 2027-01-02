import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { chooseSelectOption } from "@/shared/ui/choose-select-option";
import { SalesDetailsPage } from "../components/SalesDetailsPage";
import { SalesPage } from "../components/SalesPage";
import { DEMO_SALES } from "../sales-data";
import { useSalesStore } from "../sales-store";
import {
  buildSalesStats,
  canChangeSaleStatus,
  paginateSales,
  parseTrackingNumber,
} from "../sales-utils";
import { dashboardOrderSchema } from "../schema";

function openMenu(reference: string) {
  fireEvent.keyDown(
    screen.getByRole("button", { name: `Actions for ${reference}` }),
    { key: "Enter" }
  );
  return within(screen.getByRole("menu"));
}

function getRow(reference: string) {
  return within(screen.getByRole("row", { name: new RegExp(reference) }));
}

function filterBy(status: string) {
  chooseSelectOption("Filter orders by status", status);
}

beforeEach(() => useSalesStore.getState().reset());

describe("SalesPage", () => {
  it("shows stats, the first page and pagination", () => {
    render(<SalesPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Regular Customer Orders" })
    ).toBeInTheDocument();
    expect(getRow("ORD-1001").getByText("$450")).toBeInTheDocument();
    expect(screen.getByText("Showing 1 to 7 of 14 results")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Showing 8 to 14 of 14 results")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });

  it("filters by status", () => {
    render(<SalesPage />);
    filterBy("Cancelled");
    expect(screen.getByText("Showing 1 to 2 of 2 results")).toBeInTheDocument();
  });

  it("shows an empty state", () => {
    render(<SalesPage orders={[]} />);
    expect(
      screen.getByText("No orders found for this status.")
    ).toBeInTheDocument();
  });

  it("links to details and updates status", async () => {
    render(<SalesPage />);
    const menu = openMenu("ORD-1001");
    expect(menu.getByRole("menuitem", { name: "View Order" })).toHaveAttribute(
      "href",
      "/account/sales/ORD-1001"
    );
    expect(menu.getByRole("menuitem", { name: "Completed" })).toHaveAttribute(
      "aria-disabled",
      "true"
    );
    fireEvent.click(menu.getByRole("menuitem", { name: "Shipped" }));
    expect(await getRow("ORD-1001").findByText("Shipped")).toBeInTheDocument();
  });

  it("asks before cancelling", async () => {
    render(<SalesPage />);
    fireEvent.click(
      openMenu("ORD-1001").getByRole("menuitem", { name: "Cancelled" })
    );
    const confirm = await screen.findByRole("button", {
      name: "Confirm Cancellation",
    });
    expect(useSalesStore.getState().statuses["ORD-1001"]).toBeUndefined();
    fireEvent.click(confirm);
    expect(useSalesStore.getState().statuses["ORD-1001"]).toBe("cancelled");
  });
});

describe("SalesDetailsPage", () => {
  it("saves a tracking number", () => {
    render(<SalesDetailsPage orderId="ORD-1001" />);
    expect(screen.getByRole("link", { name: "Back to all orders" })).toHaveAttribute(
      "href",
      "/account/sales"
    );
    const save = screen.getByRole("button", { name: "Save Tracking Number" });
    fireEvent.click(save);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Tracking Number"), {
      target: { value: "DHL7942810536" },
    });
    fireEvent.click(save);
    expect(useSalesStore.getState().tracking["ORD-1001"]).toBe("DHL7942810536");
    expect(screen.getByText("Tracking number saved.")).toBeInTheDocument();
  });
});

describe("sales utils", () => {
  it("has valid demo data", () => {
    for (const order of DEMO_SALES) {
      expect(dashboardOrderSchema.safeParse(order).success).toBe(true);
    }
    expect(buildSalesStats(DEMO_SALES)[0]?.count).toBe(14);
  });

  it("only allows forward transitions", () => {
    expect(canChangeSaleStatus("paid", "shipped")).toBe(true);
    expect(canChangeSaleStatus("shipped", "paid")).toBe(false);
    expect(canChangeSaleStatus("completed", "cancelled")).toBe(false);
  });

  it("clamps the page and validates tracking", () => {
    expect(paginateSales(DEMO_SALES, 9).page).toBe(2);
    expect(paginateSales([], 1).page).toBe(1);
    expect(parseTrackingNumber("<script>")).toBeNull();
    expect(parseTrackingNumber(" DHL-12345 ")).toBe("DHL-12345");
  });
});
