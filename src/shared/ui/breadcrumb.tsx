"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/shared/utils/cn";

const BREADCRUMB_ARIA_LABEL = "Breadcrumb";
const FIRST_ITEM_INDEX = 0;
const LAST_INDEX_OFFSET = 1;

export interface BreadcrumbItem {
  readonly label: string;
  readonly href?: string;
  readonly onClick?: () => void;
}

export interface BreadcrumbProps {
  readonly items: readonly BreadcrumbItem[];
  readonly className?: string;
}

interface BreadcrumbEntryProps {
  readonly item: BreadcrumbItem;
  readonly isCurrent: boolean;
}

function BreadcrumbEntry({ item, isCurrent }: BreadcrumbEntryProps) {
  if (isCurrent) {
    return (
      <span
        aria-current="page"
        className="font-medium text-[#1e2621]"
      >
        {item.label}
      </span>
    );
  }

  if (item.href) {
    return (
      <Link
        href={item.href}
        className="cursor-pointer rounded-xs text-[#6b6b6b] transition-colors duration-150 hover:text-[#5e7563] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563] focus-visible:ring-offset-2"
      >
        {item.label}
      </Link>
    );
  }

  if (item.onClick) {
    return (
      <button
        type="button"
        onClick={item.onClick}
        className="cursor-pointer rounded-xs text-[#6b6b6b] transition-colors duration-150 hover:text-[#5e7563] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563] focus-visible:ring-offset-2"
      >
        {item.label}
      </button>
    );
  }

  return <span className="text-[#6b6b6b]">{item.label}</span>;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  if (items.length === FIRST_ITEM_INDEX) {
    return null;
  }

  const lastIndex = items.length - LAST_INDEX_OFFSET;

  return (
    <nav
      aria-label={BREADCRUMB_ARIA_LABEL}
      className={cn(
        "flex flex-wrap items-center font-[family-name:var(--font-manrope)] text-[14px] leading-[1.5]",
        className
      )}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isFirst = index === FIRST_ITEM_INDEX;
          const isCurrent = index === lastIndex;

          return (
            <li
              key={`${item.label}-${index}`}
              className="flex items-center gap-1.5"
            >
              {!isFirst && (
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-3.5 shrink-0 text-[#86837d] sm:size-4"
                />
              )}
              <BreadcrumbEntry item={item} isCurrent={isCurrent} />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
