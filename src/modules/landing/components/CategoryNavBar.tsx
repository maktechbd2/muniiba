"use client";

import Link from "next/link";
import { HEADER_COPY } from "../constants";
import type { LandingNavCategory } from "../types";

export interface CategoryNavBarProps {
  readonly categories: readonly LandingNavCategory[];
  readonly activeCategorySlug: string | null;
  readonly categoryLinks?: Readonly<Record<string, string>>;
  readonly activeVariant?: "pill" | "text";
  readonly onSelectCategory: (slug: string) => void;
}

function getCategoryItemClasses(
  isActive: boolean,
  activeVariant: "pill" | "text"
): string {
  const base =
    "shrink-0 cursor-pointer rounded-[6px] px-[14px] py-[8px] font-[family-name:var(--font-manrope)] text-[14px] leading-[1.5] whitespace-nowrap transition-all duration-200 sm:text-[15px] xl:px-[18px] xl:py-[10px] xl:text-[16px]";

  if (!isActive) {
    return `${base} font-medium text-[#1e2621] hover:bg-[#eff1ef] hover:text-[#2f3d33]`;
  }

  if (activeVariant === "text") {
    return `${base} font-bold text-[#5e7563] hover:bg-[#eff1ef]/60`;
  }

  return `${base} bg-[#5e7563] font-medium text-white shadow-xs`;
}

export function CategoryNavBar({
  categories,
  activeCategorySlug,
  categoryLinks,
  activeVariant = "pill",
  onSelectCategory,
}: CategoryNavBarProps) {
  return (
    <nav
      aria-label={HEADER_COPY.CATEGORY_NAV_ARIA}
      className="w-full border-b border-[#eff1ef]/80 bg-white"
      data-node-id="12:126"
    >
      <div className="mx-auto flex max-w-[1536px] items-center justify-between gap-1 overflow-x-auto px-4 py-[10px] sm:px-6 xl:px-10 2xl:px-0">
        {categories.map((category) => {
          const isActive = activeCategorySlug === category.slug;
          const linkHref = categoryLinks?.[category.slug];
          const itemClasses = getCategoryItemClasses(isActive, activeVariant);

          if (linkHref) {
            return (
              <Link
                key={category.id}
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
