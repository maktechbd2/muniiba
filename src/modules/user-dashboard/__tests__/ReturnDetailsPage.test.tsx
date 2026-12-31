import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ReturnDetailsPage } from "../components/ReturnDetailsPage";
import { useReturnsStore } from "../returns-store";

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
  useReturnsStore.getState().reset();
  notFound.mockReset();
});

describe("ReturnDetailsPage", () => {
  it("shows the Figma dispute details and communication thread", () => {
    render(<ReturnDetailsPage disputeId="DIS-001" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Disputes Resolution" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Dispute Information" })
    ).toBeInTheDocument();
    expect(screen.getByText("Premium Marble Slabs")).toBeInTheDocument();
    expect(screen.getAllByText("Order ID: ORD-5521")).toHaveLength(2);
    expect(screen.getByRole("heading", { name: "Description" })).toBeInTheDocument();
    expect(screen.getByText("Evidence (2)")).toBeInTheDocument();
    expect(screen.getByText("UNDER REVIEW")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Communication Thread" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "received the package today, but the headphones sound like something is loose inside."
      )
    ).toBeInTheDocument();
  });

  it("sends a reply in the communication thread", () => {
    render(<ReturnDetailsPage disputeId="DIS-001" />);
    fireEvent.change(screen.getByPlaceholderText("Type your message..."), {
      target: { value: "The video is ready." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getByText("The video is ready.")).toBeInTheDocument();
  });

  it("returns not found for an unknown dispute", () => {
    expect(() => render(<ReturnDetailsPage disputeId="DIS-999" />)).toThrow(
      "NEXT_NOT_FOUND"
    );
    expect(notFound).toHaveBeenCalled();
  });

  it("shows the Figma customer request details", () => {
    render(<ReturnDetailsPage disputeId="CUS-001" />);
    expect(
      screen.getByRole("tab", { name: "Customer Request" })
    ).toHaveAttribute("aria-selected", "true");
    expect(
      screen.queryByRole("button", { name: "New Dispute" })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Dispute Information" })
    ).toBeInTheDocument();
    expect(screen.getByText("Premium Marble Slabs")).toBeInTheDocument();
    expect(screen.getAllByText("Order ID: ORD-5521")).toHaveLength(2);
    expect(screen.getByText("Evidence (2)")).toBeInTheDocument();
    expect(screen.getByText("UNDER REVIEW")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Communication Thread" })
    ).toBeInTheDocument();
  });

  it("returns to the customer request list from details", () => {
    render(<ReturnDetailsPage disputeId="CUS-001" />);
    fireEvent.click(screen.getByRole("tab", { name: "Customer Request" }));
    expect(push).toHaveBeenCalledWith("/account/returns");
    expect(useReturnsStore.getState().listTab).toBe("customer");
  });
});
