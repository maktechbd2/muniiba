import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Breadcrumb } from "./breadcrumb";

describe("Breadcrumb", () => {
  it("renders semantic navigation landmark, links, and aria-current on the active item", () => {
    render(
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Discover Sellers" },
        ]}
      />
    );

    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(nav).toBeInTheDocument();

    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink).toHaveAttribute("href", "/");
    expect(homeLink).toHaveClass("cursor-pointer");

    const currentItem = screen.getByText("Discover Sellers");
    expect(currentItem).toHaveAttribute("aria-current", "page");
  });

  it("supports interactive button breadcrumb items for clearing sub-level filters", () => {
    const onSelect = vi.fn();
    render(
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Discover Sellers", onClick: onSelect },
          { label: "Abayas" },
        ]}
      />
    );

    const button = screen.getByRole("button", { name: "Discover Sellers" });
    expect(button).toHaveClass("cursor-pointer");
    fireEvent.click(button);
    expect(onSelect).toHaveBeenCalledTimes(1);

    expect(screen.getByText("Abayas")).toHaveAttribute("aria-current", "page");
  });

  it("returns null when items array is empty", () => {
    const { container } = render(<Breadcrumb items={[]} />);
    expect(container.firstChild).toBeNull();
  });
});
