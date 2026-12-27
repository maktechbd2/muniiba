"use client";

import { cn } from "@/shared/utils/cn";
import { formatMoney } from "@/shared/utils/money";
import { isVariantInStock } from "../rules";
import type { ProductVariant } from "../types";

export interface VariantSelectorProps {
  variants: readonly ProductVariant[];
  selectedVariantId: string | null;
  onSelect: (variant: ProductVariant) => void;
  className?: string;
}

export function VariantSelector({
  variants,
  selectedVariantId,
  onSelect,
  className,
}: VariantSelectorProps) {
  if (variants.length === 0) return null;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span className="text-sm font-medium text-foreground">Select Option</span>
      <div
        role="radiogroup"
        aria-label="Product variants"
        className="flex flex-wrap gap-2"
      >
        {variants.map((variant) => {
          const inStock = isVariantInStock(variant);
          const isSelected = variant.id === selectedVariantId;

          return (
            <button
              key={variant.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={!inStock}
              onClick={() => onSelect(variant)}
              className={cn(
                "flex flex-col items-start rounded-lg border px-3 py-2 text-left text-xs transition-colors",
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:border-foreground/40",
                !inStock && "cursor-not-allowed opacity-50 line-through"
              )}
            >
              <span className="font-medium text-foreground">
                {variant.title}
              </span>
              <span className="text-muted-foreground">
                {formatMoney(variant.pricePaisa)}
                {!inStock ? " · Out of stock" : ""}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
