"use client";

import { useCallback, useEffect, useState } from "react";
import { LANDING_CAROUSEL } from "../constants";
import {
  computeMaxCarouselIndex,
  computeNextCarouselIndex,
  resolveVisibleCarouselCount,
} from "../utils";

export interface UseCategoryCarouselResult {
  readonly activeIndex: number;
  readonly visibleCount: number;
  readonly canGoPrev: boolean;
  readonly canGoNext: boolean;
  readonly translatePercent: number;
  readonly goPrev: () => void;
  readonly goNext: () => void;
}

export function useCategoryCarousel(
  totalItems: number,
  fixedVisibleCount?: number
): UseCategoryCarouselResult {
  const [responsiveCount, setResponsiveCount] = useState<number>(
    fixedVisibleCount ?? LANDING_CAROUSEL.DESKTOP_VISIBLE_COUNT
  );
  const [activeIndex, setActiveIndex] = useState<number>(
    LANDING_CAROUSEL.INITIAL_INDEX
  );

  const visibleCount = fixedVisibleCount ?? responsiveCount;

  useEffect(() => {
    if (fixedVisibleCount !== undefined || typeof window === "undefined") {
      return;
    }

    const syncVisibleCount = () => {
      setResponsiveCount(resolveVisibleCarouselCount(window.innerWidth));
    };

    syncVisibleCount();
    window.addEventListener("resize", syncVisibleCount);
    return () => window.removeEventListener("resize", syncVisibleCount);
  }, [fixedVisibleCount]);

  const maxIndex = computeMaxCarouselIndex(totalItems, visibleCount);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  const goPrev = useCallback(() => {
    setActiveIndex((current) =>
      computeNextCarouselIndex(current, "prev", totalItems, visibleCount)
    );
  }, [totalItems, visibleCount]);

  const goNext = useCallback(() => {
    setActiveIndex((current) =>
      computeNextCarouselIndex(current, "next", totalItems, visibleCount)
    );
  }, [totalItems, visibleCount]);

  const translatePercent =
    (clampedIndex * LANDING_CAROUSEL.PERCENT_FULL) / visibleCount;

  return {
    activeIndex: clampedIndex,
    visibleCount,
    canGoPrev: clampedIndex > LANDING_CAROUSEL.INITIAL_INDEX,
    canGoNext: clampedIndex < maxIndex,
    translatePercent,
    goPrev,
    goNext,
  };
}
