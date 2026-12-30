import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ComingSoonPage } from "../components/ComingSoonPage";

describe("ComingSoonPage", () => {
  it("shows the section name and the coming soon text", () => {
    render(<ComingSoonPage slug="notifications" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Notifications" })
    ).toBeInTheDocument();
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
  });
});
