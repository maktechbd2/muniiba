"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HEADER_COPY, LANDING_BREAKPOINTS } from "../constants";
import type { LandingNavCategory } from "../types";

export interface CategoryNavBarProps {
  readonly categories: readonly LandingNavCategory[];
  readonly activeCategorySlug: string | null;
  readonly categoryLinks?: Readonly<Record<string, string>>;
  readonly activeVariant?: "pill" | "text";
  readonly onSelectCategory: (slug: string) => void;
}

const SCROLL_EDGE_PX = 4;

const COMPACT_CHIP_CLASSES =
  "compact-nav:inline-flex compact-nav:min-h-[44px] compact-nav:items-center compact-nav:rounded-full compact-nav:bg-[#f7f4ed] compact-nav:px-4 compact-nav:font-medium compact-nav:text-[#1e2621] compact-nav:hover:bg-[#f7f4ed] compact-nav:hover:text-[#1e2621] compact-nav:aria-[current=page]:bg-[#5e7563] compact-nav:aria-[current=page]:font-medium compact-nav:aria-[current=page]:text-white compact-nav:aria-[current=page]:hover:bg-[#5e7563] compact-nav:aria-[current=page]:hover:text-white compact-nav:aria-pressed:bg-[#5e7563] compact-nav:aria-pressed:font-medium compact-nav:aria-pressed:text-white compact-nav:aria-pressed:hover:bg-[#5e7563] compact-nav:aria-pressed:hover:text-white nav-w-360:px-[13px] nav-w-400:px-[10px] nav-w-414:px-[12px] nav-w-640:px-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]";

const COMPACT_SCROLLER_CLASSES =
  "compact-nav:justify-start compact-nav:gap-2 compact-nav:scroll-smooth compact-nav:scroll-px-4 compact-nav:snap-x compact-nav:snap-mandatory compact-nav:[scrollbar-width:none] compact-nav:[&::-webkit-scrollbar]:hidden compact-nav:sm:scroll-px-6 nav-w-400:gap-[7px] nav-w-414:gap-[7px] nav-w-640:gap-[6px] compact-nav:motion-reduce:scroll-auto";

const CATEGORY_FADE_CLASSES =
  "category-nav-fade pointer-events-none absolute inset-y-0 z-10 hidden w-7 compact-nav:block";

function getCategoryItemClasses(
  isActive: boolean,
  activeVariant: "pill" | "text"
): string {
  const base =
    `category-nav-chip shrink-0 cursor-pointer snap-start rounded-[6px] px-[14px] py-[8px] font-[family-name:var(--font-manrope)] text-[14px] leading-[1.5] whitespace-nowrap transition-all duration-200 sm:text-[15px] xl:px-[18px] xl:py-[10px] xl:text-[16px] ${COMPACT_CHIP_CLASSES}`;

  if (!isActive) {
    return `${base} font-medium text-[#1e2621] hover:bg-[#eff1ef] hover:text-[#2f3d33]`;
  }

  if (activeVariant === "text") {
    return `${base} font-bold text-[#5e7563] hover:bg-[#eff1ef]/60`;
  }

  return `${base} bg-[#5e7563] font-medium text-white shadow-xs`;
}

function getCompactCategoryNavQuery(): string {
  return `(max-width: ${LANDING_BREAKPOINTS.COMPACT_CATEGORY_NAV_MAX_PX}px)`;
}

function isCompactCategoryNav(): boolean {
  if (typeof window.matchMedia === "function") {
    return window.matchMedia(getCompactCategoryNavQuery()).matches;
  }

  return window.innerWidth <= LANDING_BREAKPOINTS.COMPACT_CATEGORY_NAV_MAX_PX;
}

export function CategoryNavBar({
  categories,
  activeCategorySlug,
  categoryLinks,
  activeVariant = "pill",
  onSelectCategory,
}: CategoryNavBarProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeItemRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(
    null
  );
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollFades = () => {
    const scroller = scrollerRef.current;
    if (!scroller || !isCompactCategoryNav()) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }

    const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth;
    setCanScrollLeft(scroller.scrollLeft > SCROLL_EDGE_PX);
    setCanScrollRight(scroller.scrollLeft < maxScrollLeft - SCROLL_EDGE_PX);
  };

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) {
      return;
    }

    const compactQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia(getCompactCategoryNavQuery())
        : null;

    const resizeObserver =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(() => {
            updateScrollFades();
          })
        : null;

    updateScrollFades();
    scroller.addEventListener("scroll", updateScrollFades, { passive: true });
    resizeObserver?.observe(scroller);
    if (compactQuery) {
      compactQuery.addEventListener("change", updateScrollFades);
    } else {
      window.addEventListener("resize", updateScrollFades);
    }

    return () => {
      scroller.removeEventListener("scroll", updateScrollFades);
      resizeObserver?.disconnect();
      if (compactQuery) {
        compactQuery.removeEventListener("change", updateScrollFades);
      } else {
        window.removeEventListener("resize", updateScrollFades);
      }
    };
  }, [categories.length]);

  useEffect(() => {
    if (!isCompactCategoryNav()) {
      return;
    }

    if (typeof activeItemRef.current?.scrollIntoView === "function") {
      activeItemRef.current.scrollIntoView({
        inline: "center",
        block: "nearest",
      });
    }
    updateScrollFades();
  }, [activeCategorySlug]);

  return (
    <nav
      aria-label={HEADER_COPY.CATEGORY_NAV_ARIA}
      className="relative w-full border-b border-[#eff1ef]/80 bg-white"
      data-node-id="12:126"
    >
      {canScrollLeft ? (
        <div
          aria-hidden="true"
          className={`${CATEGORY_FADE_CLASSES} left-0 bg-gradient-to-r from-white to-transparent`}
        />
      ) : null}
      {canScrollRight ? (
        <div
          aria-hidden="true"
          className={`${CATEGORY_FADE_CLASSES} right-0 bg-gradient-to-l from-white to-transparent`}
        />
      ) : null}

      <div
        ref={scrollerRef}
        className={`category-nav-scroller mx-auto flex max-w-[1536px] items-center justify-between gap-1 overflow-x-auto px-4 py-[10px] sm:px-6 xl:px-10 2xl:px-0 ${COMPACT_SCROLLER_CLASSES}`}
      >
        {categories.map((category) => {
          const isActive = activeCategorySlug === category.slug;
          const linkHref = categoryLinks?.[category.slug];
          const itemClasses = getCategoryItemClasses(isActive, activeVariant);
          const setActiveRef = (
            node: HTMLAnchorElement | HTMLButtonElement | null
          ) => {
            if (isActive) {
              activeItemRef.current = node;
            }
          };

          if (linkHref) {
            return (
              <Link
                key={category.id}
                ref={setActiveRef}
                href={linkHref}
                aria-current={isActive ? "page" : undefined}
                className={itemClasses}
              >
                {category.label}
              </Link>
            );
          }

          return (
            <button
              key={category.id}
              ref={setActiveRef}
              type="button"
              onClick={() => onSelectCategory(category.slug)}
              aria-pressed={isActive}
              className={itemClasses}
            >
              {category.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
