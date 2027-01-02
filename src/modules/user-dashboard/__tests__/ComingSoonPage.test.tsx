import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ComingSoonPage } from "../components/ComingSoonPage";

const notFound = vi.fn();

vi.mock("next/navigation", () => ({
  notFound: () => {
    notFound();
    throw new Error("NEXT_NOT_FOUND");
  },
}));

beforeEach(() => notFound.mockReset());

describe("ComingSoonPage", () => {
  it("calls notFound after every dashboard section is built", () => {
    expect(() => render(<ComingSoonPage slug="notifications" />)).toThrow(
      "NEXT_NOT_FOUND"
    );
    expect(notFound).toHaveBeenCalled();
  });
});
