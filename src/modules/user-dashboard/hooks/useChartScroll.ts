"use client";

import { useEffect, useRef } from "react";
import { EARNINGS_RULES } from "../earnings-constants";

const { CHART_FRAME_WIDTH } = EARNINGS_RULES;

export function useChartScroll(monthX: number) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || node.scrollWidth <= node.clientWidth) {
      return;
    }
    const visualX = (monthX / CHART_FRAME_WIDTH) * node.scrollWidth;
    node.scrollLeft = Math.max(visualX - node.clientWidth / 2, 0);
  }, [monthX]);

  return ref;
}
