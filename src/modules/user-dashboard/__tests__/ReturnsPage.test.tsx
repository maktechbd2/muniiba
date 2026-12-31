import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ReturnsPage } from "../components/ReturnsPage";
import { useReturnsStore } from "../returns-store";
import {
  filterDisputes,
  formatDisputeSummary,
  paginateDisputes,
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
    fireEvent.click(screen.getByRole("button", { name: "Customer Request" }));
    expect(screen.getByText("CUS-001")).toBeInTheDocument();
    expect(screen.queryByText("DIS-001")).not.toBeInTheDocument();
  });

  it("opens dispute details from the action menu", () => {
    render(<ReturnsPage />);
    fireEvent.click(openMenu("DIS-001").getByRole("menuitem", { name: "View Details" }));
    expect(
      screen.getByRole("heading", { name: "Dispute DIS-001" })
    ).toBeInTheDocument();
    expect(screen.getByText("Damaged goods received")).toBeInTheDocument();
  });

  it("cancels a pending dispute after confirmation", () => {
    render(<ReturnsPage />);
    fireEvent.click(openMenu("DIS-001").getByRole("menuitem", { name: "Cancel" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel Dispute" }));
    expect(screen.getByText("Cancelled")).toBeInTheDocument();
  });

  it("creates a new dispute from the dialog", () => {
    render(<ReturnsPage />);
    fireEvent.click(screen.getByRole("button", { name: "New Dispute" }));
    fireEvent.change(screen.getByLabelText("Order ID"), {
      target: { value: "ORD-010" },
    });
    fireEvent.change(screen.getByLabelText("Supplier"), {
      target: { value: "Labiso Atelier" },
    });
    fireEvent.change(screen.getByLabelText("Issue"), {
      target: { value: "Wrong size delivered" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Submit Dispute" }));
    expect(screen.getByText("DIS-007")).toBeInTheDocument();
    expect(screen.getByText("Wrong size delivered")).toBeInTheDocument();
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
});
