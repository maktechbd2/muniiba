import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ComingSoonPage } from "../components/ComingSoonPage";

describe("ComingSoonPage", () => {
  it("shows the section name and the coming soon text", () => {
    render(<ComingSoonPage slug="likes" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "My Likes" })
    ).toBeInTheDocument();
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
  });
});
