"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/utils/cn";
import { formatMoney } from "@/shared/utils/money";
import {
  getCompareAtPricePaisa,
  getDiscountPercentage,
  getEffectivePricePaisa,
  isInStock,
} from "../rules";
import type { Product } from "../types";

export interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  className?: string;
}

export function ProductCard({
  product,
  onAddToCart,
  className,
}: ProductCardProps) {
  const effectivePrice = getEffectivePricePaisa(product);
  const compareAtPrice = getCompareAtPricePaisa(product);
  const discountPct = getDiscountPercentage(effectivePrice, compareAtPrice);
  const available = isInStock(product);
  const primaryImage = product.images[0];

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md",
        className
      )}
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-muted"
      >
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            unoptimized
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
            No image
          </div>
        )}

        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1">
          {discountPct > 0 ? (
            <span className="rounded-md bg-destructive px-2 py-0.5 text-xs font-semibold text-white">
              -{discountPct}%
            </span>
          ) : null}
          {!available ? (
            <span className="rounded-md bg-foreground/80 px-2 py-0.5 text-xs font-medium text-background">
              Out of Stock
            </span>
          ) : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-3.5">
        {product.categoryName ? (
          <span className="text-xs text-muted-foreground">
            {product.categoryName}
          </span>
        ) : null}

        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 text-sm font-medium leading-snug hover:underline"
        >
          {product.name}
        </Link>

        {product.reviewCount > 0 ? (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            <span className="font-medium text-foreground">
              {product.ratingAverage.toFixed(1)}
            </span>
            <span>({product.reviewCount})</span>
          </div>
        ) : null}

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-base font-semibold">
            {formatMoney(effectivePrice)}
          </span>
          {compareAtPrice && compareAtPrice > effectivePrice ? (
            <span className="text-xs text-muted-foreground line-through">
              {formatMoney(compareAtPrice)}
            </span>
          ) : null}
        </div>

        {onAddToCart ? (
          <Button
            type="button"
            size="sm"
            className="mt-2 w-full"
            disabled={!available}
            onClick={() => onAddToCart(product)}
          >
            <ShoppingBag className="size-3.5" />
            {available ? "Add to Cart" : "Unavailable"}
          </Button>
        ) : null}
      </div>
    </article>
  );
}
