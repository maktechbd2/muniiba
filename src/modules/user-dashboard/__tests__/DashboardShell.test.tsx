import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DashboardShell } from "../components/DashboardShell";

vi.mock("next/navigation", () => ({
  usePathname: () => "/account/orders",
}));

function renderShell() {
  return render(
    <DashboardShell>
      <p>Content</p>
    </DashboardShell>
  );
}

describe("DashboardShell", () => {
  it("renders the sidebar with the active page, user and logout", () => {
    renderShell();
    const sidebar = within(screen.getByRole("complementary"));

    expect(sidebar.getByText("User Dashboard")).toBeInTheDocument();
    expect(sidebar.getByRole("link", { name: "My Orders" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(sidebar.getAllByRole("listitem")).toHaveLength(13);
    expect(sidebar.getByText("Atik Adnan")).toBeInTheDocument();
    expect(sidebar.getByRole("button", { name: "Log Out" })).toBeEnabled();
    expect(screen.getByRole("main")).toHaveTextContent("Content");
  });

  it("links the logo home and marks unbuilt sections unavailable", () => {
    renderShell();
    const sidebar = within(screen.getByRole("complementary"));
    expect(sidebar.getByRole("link", { name: "Labiso home" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(sidebar.getByRole("button", { name: /My Likes/ })).toHaveAttribute(
      "aria-disabled",
      "true"
    );
  });

  it("opens and closes the mobile drawer", () => {
    renderShell();
    fireEvent.click(
      screen.getByRole("button", { name: "Open dashboard menu" })
    );
    const drawer = within(screen.getByRole("dialog"));
    fireEvent.click(
      drawer.getByRole("button", { name: "Close dashboard menu" })
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
