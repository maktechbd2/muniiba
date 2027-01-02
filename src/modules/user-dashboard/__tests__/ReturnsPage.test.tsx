import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ReturnsPage } from "../components/ReturnsPage";
import { useReturnsStore } from "../returns-store";
import {
  filterDisputes,
  formatDisputeSummary,
  listDisputeOrders,
  paginateDisputes,
  validateDisputeDraft,
} from "../returns-utils";
import { DEMO_MY_DISPUTES } from "../returns-data";

beforeEach(() => useReturnsStore.getState().reset());

function openMenu(disputeId: string) {
  fireEvent.keyDown(
    screen.getByRole("button", { name: `Actions for ${disputeId}` }),
    { key: "Enter" }
  );
  return within(screen.getByRole("menu"));
}

describe("ReturnsPage", () => {
  it("shows the Figma disputes table and pagination", () => {
    render(<ReturnsPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Disputes Resolution" })
    ).toBeInTheDocument();
    expect(screen.getByText("DIS-001")).toBeInTheDocument();
    expect(screen.getByText("Wade Warren")).toBeInTheDocument();
    expect(screen.getByText("Showing 1 to 6 of 6 results")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
  });

  it("filters disputes by status", () => {
    render(<ReturnsPage />);
    fireEvent.change(screen.getByLabelText("Sort by status"), {
      target: { value: "pending" },
    });
    expect(screen.getByText("DIS-001")).toBeInTheDocument();
    expect(screen.queryByText("DIS-002")).not.toBeInTheDocument();
    expect(screen.getByText("Showing 1 to 2 of 2 results")).toBeInTheDocument();
  });

  it("switches to customer requests", () => {
    render(<ReturnsPage />);
    fireEvent.click(screen.getByRole("tab", { name: "Customer Request" }));
    expect(screen.getByRole("columnheader", { name: "Customer" })).toBeInTheDocument();
    expect(screen.queryByRole("columnheader", { name: "Supplier" })).not.toBeInTheDocument();
    expect(screen.getByText("DIS-001")).toBeInTheDocument();
    expect(screen.getByText("Wade Warren")).toBeInTheDocument();
    expect(screen.getByText("ORD-001")).toBeInTheDocument();
    expect(screen.getByText("DIS-006")).toBeInTheDocument();
    expect(screen.getByText("Showing 1 to 6 of 6 results")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "New Dispute" })).not.toBeInTheDocument();
    expect(screen.queryByText("CUS-001")).not.toBeInTheDocument();
  });

  it("opens dispute details from the action menu", () => {
    render(<ReturnsPage />);
    expect(
      openMenu("DIS-001").getByRole("menuitem", { name: "View Details" })
    ).toHaveAttribute("href", "/account/returns/DIS-001");
  });

  it("opens customer dispute details from the action menu", () => {
    render(<ReturnsPage />);
    fireEvent.click(screen.getByRole("tab", { name: "Customer Request" }));
    expect(
      openMenu("DIS-001").getByRole("menuitem", { name: "View Details" })
    ).toHaveAttribute("href", "/account/returns/CUS-001");
  });

  it("cancels a pending dispute after confirmation", async () => {
    render(<ReturnsPage />);
    fireEvent.click(openMenu("DIS-001").getByRole("menuitem", { name: "Cancel" }));
    fireEvent.click(
      await screen.findByRole("button", { name: "Cancel Dispute" })
    );
    expect(
      within(screen.getByRole("table")).getByText("Cancelled")
    ).toBeInTheDocument();
  });

  it("keeps the status filter and New Dispute button the same height", () => {
    render(<ReturnsPage />);
    const filter = screen.getByLabelText("Sort by status");
    const create = screen.getByRole("button", { name: "New Dispute" });

    expect(filter.className).toContain("h-11");
    expect(create.className).toContain("h-11");
  });

  it("opens the Figma raise dispute dialog", () => {
    render(<ReturnsPage />);
    fireEvent.click(screen.getByRole("button", { name: "New Dispute" }));
    expect(
      screen.getByRole("heading", { name: "Raise a New Dispute" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Provide details about the issue you're experiencing with your order."
      )
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Select Order")).toBeInTheDocument();
    expect(screen.getByLabelText("Issue Type")).toBeInTheDocument();
    expect(screen.getByLabelText("Payment Account Number")).toBeInTheDocument();
    expect(screen.getByLabelText("Description")).toBeInTheDocument();
    expect(screen.getByText("Evidence (Photos/Videos)")).toBeInTheDocument();
    expect(
      screen.getByText("Click to upload or drag and drop")
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Submit Dispute" })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" }).className).toContain(
      "whitespace-nowrap"
    );
    expect(
      screen.getByRole("button", { name: "Submit Dispute" }).className
    ).toContain("whitespace-nowrap");
    expect(
      screen.getByRole("button", { name: "Submit Dispute" }).parentElement
        ?.className
    ).toContain("flex-col");
    expect(screen.getByLabelText("Select Order")).not.toHaveFocus();
    expect(screen.getByText("PNG, JPG, MP4 up to 10MB")).toBeInTheDocument();
  });

  it("creates a new dispute from the dialog", () => {
    render(<ReturnsPage />);
    fireEvent.click(screen.getByRole("button", { name: "New Dispute" }));
    fireEvent.change(screen.getByLabelText("Select Order"), {
      target: { value: "ORD-001" },
    });
    fireEvent.change(screen.getByLabelText("Issue Type"), {
      target: { value: "Wrong size delivered" },
    });
    fireEvent.change(screen.getByLabelText("Payment Account Number"), {
      target: { value: "01700000000" },
    });
    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: "The delivered size does not match the listing." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Submit Dispute" }));
    expect(screen.getByText("DIS-007")).toBeInTheDocument();
    expect(screen.getByText("Wrong size delivered")).toBeInTheDocument();
  });

  it("keeps the dialog open when required dispute fields are empty", () => {
    render(<ReturnsPage />);
    fireEvent.click(screen.getByRole("button", { name: "New Dispute" }));
    fireEvent.click(screen.getByRole("button", { name: "Submit Dispute" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Choose an order to dispute.");
    expect(
      screen.getByRole("heading", { name: "Raise a New Dispute" })
    ).toBeInTheDocument();
  });

  it("closes the raise dispute dialog from Cancel", () => {
    render(<ReturnsPage />);
    fireEvent.click(screen.getByRole("button", { name: "New Dispute" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(
      screen.queryByRole("heading", { name: "Raise a New Dispute" })
    ).not.toBeInTheDocument();
  });
});

describe("returns utils", () => {
  it("filters and paginates disputes", () => {
    const pending = filterDisputes(DEMO_MY_DISPUTES, "mine", "pending");
    expect(pending).toHaveLength(2);
    expect(formatDisputeSummary(paginateDisputes(DEMO_MY_DISPUTES, 1))).toBe(
      "Showing 1 to 6 of 6 results"
    );
  });

  it("lists unique orders and rejects an empty dispute draft", () => {
    expect(listDisputeOrders(DEMO_MY_DISPUTES, "mine")).toEqual([
      "ORD-001",
      "ORD-002",
      "ORD-003",
      "ORD-004",
    ]);
    expect(
      validateDisputeDraft({
        orderId: "",
        issueType: "",
        paymentAccount: "",
        description: "",
      })
    ).toBe("Choose an order to dispute.");
  });
});
