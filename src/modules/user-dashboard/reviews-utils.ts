import { DASHBOARD_RULES, REVIEWS_COPY, REVIEWS_RULES } from "./constants";
import type {
  CustomerReview,
  RatingCounts,
  RatingRow,
  RatingSummary,
} from "./types";

const ZERO = DASHBOARD_RULES.EMPTY_COUNT;

function getCount(counts: RatingCounts, stars: number): number {
  return counts[stars] ?? ZERO;
}

function sumByStars(counts: RatingCounts, weight: (stars: number) => number) {
  return REVIEWS_RULES.STARS_DESCENDING.reduce<number>(
    (sum, stars) => sum + getCount(counts, stars) * weight(stars),
    ZERO
  );
}

function divide(value: number, total: number): number {
  return total > ZERO ? value / total : ZERO;
}

function buildRatingRow(
  counts: RatingCounts,
  stars: number,
  total: number
): RatingRow {
  const count = getCount(counts, stars);
  const percent = Math.round(
    divide(count, total) * REVIEWS_RULES.PERCENT_SCALE
  );
  return { stars, count, percent };
}

export function buildRatingSummary(counts: RatingCounts): RatingSummary {
  const total = sumByStars(counts, () => REVIEWS_RULES.COUNT_DELTA);
  const score = sumByStars(counts, (stars) => stars);
  return {
    total,
    average: divide(score, total),
    rows: REVIEWS_RULES.STARS_DESCENDING.map((stars) =>
      buildRatingRow(counts, stars, total)
    ),
  };
}

export function removeReviewsFromCounts(
  counts: RatingCounts,
  removed: readonly CustomerReview[]
): RatingCounts {
  return removed.reduce<RatingCounts>(
    (next, { rating }) => ({
      ...next,
      [rating]: Math.max(
        ZERO,
        getCount(next, rating) - REVIEWS_RULES.COUNT_DELTA
      ),
    }),
    counts
  );
}

export function findReviewById(
  reviews: readonly CustomerReview[],
  id: string | null
): CustomerReview | null {
  return reviews.find((review) => review.id === id) ?? null;
}

function pluralize(count: number, singular: string, plural: string): string {
  return count === DASHBOARD_RULES.SINGULAR_COUNT ? singular : plural;
}

export function formatAverageRating(average: number): string {
  return average.toFixed(REVIEWS_RULES.RATING_DECIMALS);
}

export function formatReviewBasis(total: number): string {
  const label = pluralize(total, REVIEWS_COPY.REVIEW, REVIEWS_COPY.REVIEWS);
  return `Based on ${total} ${label}`;
}

export function formatRatingRow({ count, percent }: RatingRow): string {
  return `${count} (${percent}%)`;
}

export function formatStarUnit(stars: number): string {
  return pluralize(stars, REVIEWS_COPY.STAR, REVIEWS_COPY.STARS);
}

export function buildRatingLabel(rating: number | string): string {
  return `Rated ${rating} out of ${REVIEWS_RULES.MAX_RATING}`;
}

export function toPercentWidth(percent: number): string {
  return `${percent}%`;
}

export function isStarFilled(star: number, rating: number): boolean {
  return star <= Math.round(rating);
}

export function getReviewerInitial(name: string): string {
  return name.trim().charAt(ZERO).toUpperCase();
}

export function formatReviewQuote(comment: string): string {
  return `“${comment}”`;
}

export function buildDeleteReviewLabel(author: string): string {
  return `${REVIEWS_COPY.DELETE_CTA} ${REVIEWS_COPY.REVIEW} by ${author}`;
}

export function formatReviewDeletedMessage(author: string): string {
  return `Review by ${author} has been deleted.`;
}
