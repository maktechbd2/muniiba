"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/utils/cn";
import { fromPaisa, toPaisa } from "@/shared/utils/money";
import { DEFAULT_CATALOG_FILTER } from "../filter";
import type { CatalogFilter, CatalogSortOption, Category } from "../types";

export interface CatalogFiltersProps {
  filter: CatalogFilter;
  categories?: readonly Category[];
  onFilterChange: (next: CatalogFilter) => void;
  className?: string;
}

const SORT_LABELS: ReadonlyArray<{ value: CatalogSortOption; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest Arrivals" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export function CatalogFilters({
  filter,
  categories = [],
  onFilterChange,
  className,
}: CatalogFiltersProps) {
  const [search, setSearch] = useState(filter.q ?? "");
  const [minBdt, setMinBdt] = useState(
    filter.minPricePaisa !== undefined ? String(fromPaisa(filter.minPricePaisa)) : ""
  );
  const [maxBdt, setMaxBdt] = useState(
    filter.maxPricePaisa !== undefined ? String(fromPaisa(filter.maxPricePaisa)) : ""
  );

  function handleApply(event: FormEvent) {
    event.preventDefault();
    const minVal = minBdt.trim() ? Number(minBdt) : undefined;
    const maxVal = maxBdt.trim() ? Number(maxBdt) : undefined;

    onFilterChange({
      ...filter,
      q: search.trim() || undefined,
      minPricePaisa:
        minVal !== undefined && Number.isFinite(minVal) && minVal >= 0
          ? toPaisa(minVal)
          : undefined,
      maxPricePaisa:
        maxVal !== undefined && Number.isFinite(maxVal) && maxVal >= 0
          ? toPaisa(maxVal)
          : undefined,
      page: 1,
    });
  }

  function handleReset() {
    setSearch("");
    setMinBdt("");
    setMaxBdt("");
    onFilterChange({ ...DEFAULT_CATALOG_FILTER });
  }

  return (
    <form
      onSubmit={handleApply}
      className={cn(
        "flex flex-wrap items-end gap-3 rounded-xl border border-border bg-card p-4",
        className
      )}
    >
      <div className="flex min-w-[200px] flex-1 flex-col gap-1">
        <label htmlFor="catalog-search" className="text-xs font-medium">
          Search
        </label>
        <input
          id="catalog-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring/50"
        />
      </div>

      {categories.length > 0 ? (
        <div className="flex min-w-[160px] flex-col gap-1">
          <label htmlFor="catalog-category" className="text-xs font-medium">
            Category
          </label>
          <select
            id="catalog-category"
            value={filter.category ?? ""}
            onChange={(e) =>
              onFilterChange({
                ...filter,
                category: e.target.value || undefined,
                page: 1,
              })
            }
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring/50"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="flex items-end gap-2">
        <div className="flex w-24 flex-col gap-1">
          <label htmlFor="catalog-min-price" className="text-xs font-medium">
            Min (৳)
          </label>
          <input
            id="catalog-min-price"
            type="number"
            min={0}
            value={minBdt}
            onChange={(e) => setMinBdt(e.target.value)}
            placeholder="0"
            className="h-9 rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus:ring-2 focus:ring-ring/50"
          />
        </div>
        <div className="flex w-24 flex-col gap-1">
          <label htmlFor="catalog-max-price" className="text-xs font-medium">
            Max (৳)
          </label>
          <input
            id="catalog-max-price"
            type="number"
            min={0}
            value={maxBdt}
            onChange={(e) => setMaxBdt(e.target.value)}
            placeholder="Any"
            className="h-9 rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus:ring-2 focus:ring-ring/50"
          />
        </div>
      </div>

      <div className="flex min-w-[160px] flex-col gap-1">
        <label htmlFor="catalog-sort" className="text-xs font-medium">
          Sort By
        </label>
        <select
          id="catalog-sort"
          value={filter.sort}
          onChange={(e) =>
            onFilterChange({
              ...filter,
              sort: e.target.value as CatalogSortOption,
              page: 1,
            })
          }
          className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring/50"
        >
          {SORT_LABELS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <label className="flex h-9 cursor-pointer items-center gap-2 px-1 text-xs font-medium">
        <input
          type="checkbox"
          checked={Boolean(filter.inStockOnly)}
          onChange={(e) =>
            onFilterChange({
              ...filter,
              inStockOnly: e.target.checked || undefined,
              page: 1,
            })
          }
          className="size-4 rounded border-input"
        />
        In stock only
      </label>

      <div className="flex items-center gap-2">
        <Button type="submit" size="sm">
          Apply
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={handleReset}>
          Reset
        </Button>
      </div>
    </form>
  );
}
