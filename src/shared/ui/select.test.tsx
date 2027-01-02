import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Select } from "./select";

const OPTIONS = [
  { value: "all", label: "All Status" },
  { value: "pending", label: "Pending" },
] as const;

describe("Select", () => {
  it("shows the selected label and reports the chosen value", () => {
    const onValueChange = vi.fn();
    render(
      <Select
        aria-label="Sort by status"
        value="all"
        options={OPTIONS}
        onValueChange={onValueChange}
      />
    );

    const trigger = screen.getByRole("combobox", { name: "Sort by status" });
    expect(trigger).toHaveTextContent("All Status");
    expect(trigger).toHaveClass("cursor-pointer");

    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("option", { name: "Pending" }));

    expect(onValueChange).toHaveBeenCalledWith("pending");
  });

  it("keeps an empty option selectable for All Categories filters", () => {
    const onValueChange = vi.fn();
    render(
      <Select
        aria-label="Sort by:"
        value=""
        options={[
          { value: "", label: "All Categories" },
          { value: "Abayas", label: "Abayas" },
        ]}
        onValueChange={onValueChange}
      />
    );

    expect(screen.getByRole("combobox", { name: "Sort by:" })).toHaveTextContent(
      "All Categories"
    );

    fireEvent.click(screen.getByRole("combobox", { name: "Sort by:" }));
    fireEvent.click(screen.getByRole("option", { name: "Abayas" }));
    expect(onValueChange).toHaveBeenCalledWith("Abayas");
  });

  it("shows the placeholder when the value is empty", () => {
    render(
      <Select
        aria-label="Select Order"
        value=""
        placeholder="Choose an order to dispute"
        options={[{ value: "ORD-001", label: "ORD-001" }]}
        onValueChange={vi.fn()}
      />
    );

    expect(
      screen.getByRole("combobox", { name: "Select Order" })
    ).toHaveTextContent("Choose an order to dispute");
  });
});
