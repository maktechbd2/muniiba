import { Star } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, REVIEWS_RULES } from "../constants";
import { buildRatingLabel, isStarFilled } from "../reviews-utils";
import {
  REVIEW_STAR_EMPTY_CLASSES,
  REVIEW_STAR_FILLED_CLASSES,
} from "../styles";

export function RatingStar({
  isFilled = true,
  className,
}: {
  readonly isFilled?: boolean;
  readonly className: string;
}) {
  return (
    <Star
      aria-hidden
      strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
      className={cn(
        "shrink-0",
        isFilled ? REVIEW_STAR_FILLED_CLASSES : REVIEW_STAR_EMPTY_CLASSES,
        className
      )}
    />
  );
}

interface RatingStarsProps {
  readonly rating: number;
  readonly label?: string;
  readonly starClassName: string;
}

export function RatingStars({
  rating,
  label = buildRatingLabel(rating),
  starClassName,
}: RatingStarsProps) {
  return (
    <div role="img" aria-label={label} className="flex items-center gap-1">
      {REVIEWS_RULES.STARS_ASCENDING.map((star) => (
        <RatingStar
          key={star}
          isFilled={isStarFilled(star, rating)}
          className={starClassName}
        />
      ))}
    </div>
  );
}
