import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AbayaReviewModal } from "../components/AbayaReviewModal";
import { AbayasDetailsPage } from "../components/AbayasDetailsPage";
import {
  ABAYA_DETAILS_COPY,
  ABAYA_DETAILS_COUNTS,
  ABAYA_DETAILS_IDS,
} from "../constants";
import { ABAYA_CUSTOMER_REVIEWS } from "../data";
import { resolveAbayaDetailBySlug } from "../utils";

describe("ABAYA_CUSTOMER_REVIEWS dataset integrity", () => {
  it("contains all 13 Figma 91:13849 reviews with local .webp reviewer avatars", () => {
    expect(ABAYA_CUSTOMER_REVIEWS).toHaveLength(
      ABAYA_DETAILS_COUNTS.REVIEW_COUNT
    );

    for (const review of ABAYA_CUSTOMER_REVIEWS) {
      expect(review.avatarSrc).toMatch(
        /^\/assets\/abayas-details\/reviewers\/.+\.webp$/
      );
      expect(review.avatarSrc).not.toContain("figma.com");
      expect(review.rating).toBe(ABAYA_DETAILS_COUNTS.STAR_COUNT);
    }

    expect(ABAYA_CUSTOMER_REVIEWS[0]?.author).toBe("Darrell Steward");
    expect(ABAYA_CUSTOMER_REVIEWS[1]?.author).toBe("Brooklyn Simmons");
    expect(ABAYA_CUSTOMER_REVIEWS[2]?.author).toBe("Kathryn Murphy");
    expect(ABAYA_CUSTOMER_REVIEWS[3]?.author).toBe("Guy Hawkins");
    expect(ABAYA_CUSTOMER_REVIEWS[4]?.author).toBe("Robert Fox");
    expect(ABAYA_CUSTOMER_REVIEWS[5]?.author).toBe("Esther Howard");
  });
});

describe("AbayaReviewModal component", () => {
  it("renders nothing when closed and displays all 13 reviews when open", () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <AbayaReviewModal
        isOpen={false}
        reviews={ABAYA_CUSTOMER_REVIEWS}
        onClose={onClose}
      />
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    rerender(
      <AbayaReviewModal
        isOpen={true}
        reviews={ABAYA_CUSTOMER_REVIEWS}
        onClose={onClose}
      />
    );

    const dialog = screen.getByRole("dialog", {
      name: ABAYA_DETAILS_COPY.REVIEW_MODAL_HEADING,
    });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(within(dialog).getAllByRole("article")).toHaveLength(
      ABAYA_DETAILS_COUNTS.REVIEW_COUNT
    );
    expect(within(dialog).getByText("Darrell Steward")).toBeInTheDocument();
    expect(within(dialog).getByText("Brooklyn Simmons")).toBeInTheDocument();

    fireEvent.click(
      within(dialog).getByRole("button", {
        name: ABAYA_DETAILS_COPY.REVIEW_MODAL_CLOSE_ARIA,
      })
    );
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("AbayasDetailsPage -> Review Modal trigger integration", () => {
  it("opens the Customer Feedback modal when clicking the 4.9 (312) rating row and closes via Escape or backdrop", () => {
    const product = resolveAbayaDetailBySlug(
      "abaya-traditional-fashion-outfit-a-1"
    );
    render(<AbayasDetailsPage product={product} />);

    const ratingTrigger = screen.getByRole("button", {
      name: /4\.9.*312/i,
    });
    expect(ratingTrigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(ratingTrigger);
    expect(ratingTrigger).toHaveAttribute("aria-expanded", "true");

    const dialog = screen.getByRole("dialog", {
      name: ABAYA_DETAILS_COPY.REVIEW_MODAL_HEADING,
    });
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getAllByRole("article")).toHaveLength(
      ABAYA_DETAILS_COUNTS.REVIEW_COUNT
    );

    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("dialog", {
        name: ABAYA_DETAILS_COPY.REVIEW_MODAL_HEADING,
      })
    ).not.toBeInTheDocument();

    // Re-open and close by clicking backdrop
    fireEvent.click(ratingTrigger);
    const backdrop = screen.getByTestId(ABAYA_DETAILS_IDS.REVIEW_MODAL_BACKDROP);
    fireEvent.click(backdrop);
    expect(
      screen.queryByRole("dialog", {
        name: ABAYA_DETAILS_COPY.REVIEW_MODAL_HEADING,
      })
    ).not.toBeInTheDocument();
  });
});
