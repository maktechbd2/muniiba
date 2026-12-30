import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { CustomerReviewsPage } from "../components/CustomerReviewsPage";
import { DEMO_RATING_COUNTS, DEMO_REVIEWS } from "../data";
import { useReviewsStore } from "../reviews-store";
import {
  buildRatingSummary,
  formatReviewBasis,
  getReviewerInitial,
  removeReviewsFromCounts,
} from "../reviews-utils";
import { customerReviewSchema } from "../schema";

const FIGMA_REVIEW_COUNT = 5;

function openDeleteDialog() {
  fireEvent.click(
    screen.getByRole("button", { name: "Delete review by John Doe" })
  );
  return within(screen.getByRole("alertdialog", { name: "Delete This Review?" }));
}

beforeEach(() => useReviewsStore.getState().reset());

describe("CustomerReviewsPage", () => {
  it("renders the summary and reviews from Figma 204:7952", () => {
    render(<CustomerReviewsPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Customer Reviews" })
    ).toBeInTheDocument();
    expect(screen.getByText("4.5")).toBeInTheDocument();
    expect(screen.getByText("Based on 184 reviews")).toBeInTheDocument();
    expect(screen.getByText("125 (68%)")).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_REVIEW_COUNT);
    expect(screen.getAllByText("Published")).toHaveLength(FIGMA_REVIEW_COUNT);
    expect(screen.getByRole("img", { name: "Rated 4 out of 5" })).toBeInTheDocument();
  });

  it("keeps the review when deletion is dismissed", () => {
    render(<CustomerReviewsPage />);
    fireEvent.click(openDeleteDialog().getByRole("button", { name: "Keep Review" }));
    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_REVIEW_COUNT);
  });

  it("deletes a review and updates the summary", () => {
    render(<CustomerReviewsPage />);
    fireEvent.click(
      openDeleteDialog().getByRole("button", { name: "Delete Review" })
    );
    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_REVIEW_COUNT - 1);
    expect(screen.getByText("Based on 183 reviews")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Review by John Doe has been deleted."
    );
  });

  it("shows an empty state", () => {
    render(<CustomerReviewsPage reviews={[]} />);
    expect(screen.getByText("No customer reviews yet.")).toBeInTheDocument();
  });
});

describe("reviews utils", () => {
  it("summarises ratings", () => {
    const summary = buildRatingSummary(DEMO_RATING_COUNTS);
    expect(summary.total).toBe(184);
    expect(summary.average.toFixed(1)).toBe("4.5");
    expect(summary.rows.map((row) => row.percent)).toEqual([68, 23, 7, 2, 1]);
  });

  it("handles empty counts", () => {
    const summary = buildRatingSummary(removeReviewsFromCounts({}, DEMO_REVIEWS));
    expect(summary.average).toBe(0);
    expect(summary.rows.every((row) => row.percent === 0)).toBe(true);
  });

  it("formats review details", () => {
    expect(formatReviewBasis(1)).toBe("Based on 1 review");
    expect(getReviewerInitial("jane")).toBe("J");
  });

  it("validates demo reviews", () => {
    for (const review of DEMO_REVIEWS) {
      expect(customerReviewSchema.safeParse(review).success).toBe(true);
    }
  });
});
