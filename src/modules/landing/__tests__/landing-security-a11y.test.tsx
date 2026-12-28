import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  A11Y_COPY,
  HEADER_COPY,
  LANDING_SEARCH,
} from "../constants";
import { landingSearchSchema, sanitizeSearchQuery } from "../schema";
import { LandingPage } from "../components/LandingPage";

describe("landing search security & input validation", () => {
  it("strips HTML tags and script vectors while preserving safe search text", () => {
    expect(sanitizeSearchQuery("<script>alert(1)</script>Abayas")).toBe(
      "alert(1)Abayas"
    );
    expect(sanitizeSearchQuery("  <b>Silk</b>   Dress  ")).toBe("Silk Dress");
    expect(sanitizeSearchQuery("Hijab\u0000\u001FChiffon")).toBe(
      "HijabChiffon"
    );
  });

  it("enforces maximum query length via Zod schema and sanitizer", () => {
    const oversized = "a".repeat(LANDING_SEARCH.MAX_QUERY_LENGTH + 25);
    expect(sanitizeSearchQuery(oversized)).toHaveLength(
      LANDING_SEARCH.MAX_QUERY_LENGTH
    );

    const validResult = landingSearchSchema.safeParse({ query: "Dresses" });
    expect(validResult.success).toBe(true);

    const invalidResult = landingSearchSchema.safeParse({ query: oversized });
    expect(invalidResult.success).toBe(false);
  });
});

describe("LandingPage WCAG 2.1 AA accessibility & security hardening", () => {
  it("provides a skip-to-main-content link targeting the main landmark", () => {
    render(<LandingPage />);

    const skipLink = screen.getByRole("link", {
      name: A11Y_COPY.SKIP_TO_CONTENT,
    });
    expect(skipLink).toHaveAttribute("href", `#${A11Y_COPY.MAIN_CONTENT_ID}`);

    const mainLandmark = screen.getByRole("main");
    expect(mainLandmark).toHaveAttribute("id", A11Y_COPY.MAIN_CONTENT_ID);
  });

  it("maintains strict WCAG heading order without skipping heading levels", () => {
    const { container } = render(<LandingPage />);
    const headings = Array.from(
      container.querySelectorAll("h1, h2, h3, h4, h5, h6")
    );
    expect(headings.length).toBeGreaterThan(0);

    let previousLevel = 0;
    for (const heading of headings) {
      const level = Number(heading.tagName.slice(1));
      if (previousLevel > 0) {
        expect(level - previousLevel).toBeLessThanOrEqual(1);
      } else {
        expect(level).toBe(1);
      }
      previousLevel = level;
    }
  });

  it("sanitizes XSS-like input submitted through the header search bar", () => {
    render(<LandingPage />);

    const searchInput = screen.getByPlaceholderText(
      HEADER_COPY.SEARCH_PLACEHOLDER
    );
    expect(searchInput).toHaveAttribute(
      "maxlength",
      String(LANDING_SEARCH.MAX_QUERY_LENGTH)
    );

    fireEvent.change(searchInput, {
      target: { value: "<img src=x onerror=alert(1)>Handbag" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: HEADER_COPY.SEARCH_CTA })
    );

    expect(screen.getByText(/Showing results for/i)).toHaveTextContent(
      '"Handbag"'
    );
    expect(screen.getAllByText("Premium Handbag").length).toBeGreaterThan(0);
  });

  it("secures all external social links with noopener and noreferrer", () => {
    const { container } = render(<LandingPage />);
    const externalLinks = Array.from(
      container.querySelectorAll('a[target="_blank"]')
    );
    expect(externalLinks.length).toBeGreaterThan(0);

    for (const link of externalLinks) {
      const rel = link.getAttribute("rel") ?? "";
      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    }
  });
});
