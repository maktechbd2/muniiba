import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import type { LandingProductCard } from "@/modules/landing/types";
import { cn } from "@/shared/utils/cn";
import {
  DASHBOARD_ICON,
  DASHBOARD_RULES,
  DASHBOARD_SIZES,
  LIKES_COPY,
} from "../constants";
import {
  ENTER_ANIMATION_CLASSES,
  FOCUS_RING_CLASSES,
  LIKE_BAG_BUTTON_CLASSES,
  LIKE_PRICE_CLASSES,
  LIKE_REMOVE_BUTTON_CLASSES,
} from "../styles";
import {
  buildAddToBagLabel,
  buildRemoveLikeId,
  buildRemoveLikeLabel,
  formatLikePrice,
} from "../utils";

export type LikedProductAction = (product: LandingProductCard) => void;

export interface LikedProductActions {
  readonly onRemove: LikedProductAction;
  readonly onAddToBag: LikedProductAction;
}

interface LikedProductProps {
  readonly product: LandingProductCard;
}

interface LikedProductMediaProps extends LikedProductProps, LikedProductActions {
  readonly imageLoading: "eager" | "lazy";
}

function ProductBadge({ label }: { readonly label: string }) {
  return (
    <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-[4px] bg-[#fefdfc] px-2 py-1 text-[12px] font-medium leading-[1.5] whitespace-nowrap text-[#1e2621] @min-[260px]:top-4 @min-[260px]:left-4 @min-[260px]:px-[10px] @min-[260px]:py-[5px] @min-[260px]:text-[14px]">
      {label}
    </span>
  );
}

function RemoveLikeButton({
  product,
  onRemove,
}: LikedProductProps & Pick<LikedProductActions, "onRemove">) {
  return (
    <button
      id={buildRemoveLikeId(product.id)}
      type="button"
      onClick={() => onRemove(product)}
      aria-label={buildRemoveLikeLabel(product.title)}
      className={LIKE_REMOVE_BUTTON_CLASSES}
    >
      <Heart
        aria-hidden
        fill="currentColor"
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className="size-4 shrink-0 @min-[260px]:size-[18px]"
      />
    </button>
  );
}

function AddToBagButton({
  product,
  onAddToBag,
}: LikedProductProps & Pick<LikedProductActions, "onAddToBag">) {
  return (
    <button
      type="button"
      onClick={() => onAddToBag(product)}
      aria-label={buildAddToBagLabel(product.title)}
      className={LIKE_BAG_BUTTON_CLASSES}
    >
      <ShoppingBag
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className="size-4 shrink-0 @min-[260px]:size-5"
      />
      {LIKES_COPY.ADD_TO_BAG_CTA}
    </button>
  );
}

function LikedProductMedia({
  product,
  imageLoading,
  onRemove,
  onAddToBag,
}: LikedProductMediaProps) {
  return (
    <div className="relative aspect-[296/307] w-full overflow-hidden rounded-[8px] bg-[#f3efe4]">
      <Link
        href={product.href}
        tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
        aria-hidden
        className="block size-full cursor-pointer"
      >
        <Image
          src={product.imageSrc}
          alt=""
          fill
          loading={imageLoading}
          sizes={DASHBOARD_SIZES.LIKE_IMAGE_SIZES}
          className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
        />
      </Link>
      <ProductBadge label={product.badge} />
      <RemoveLikeButton product={product} onRemove={onRemove} />
      <AddToBagButton product={product} onAddToBag={onAddToBag} />
    </div>
  );
}

function LikedProductPrice({ product }: LikedProductProps) {
  return (
    <p className="flex flex-wrap items-start gap-x-[10px] text-[clamp(18px,8.2cqi,24px)] font-bold leading-[normal] whitespace-nowrap">
      <span className={LIKE_PRICE_CLASSES}>
        {formatLikePrice(product.priceDollars)}
      </span>
      {product.compareAtDollars !== undefined && (
        <del className="text-[#8a8a8a]">
          <span className="sr-only">{LIKES_COPY.ORIGINAL_PRICE} </span>
          {formatLikePrice(product.compareAtDollars)}
        </del>
      )}
    </p>
  );
}

function LikedProductInfo({ product }: LikedProductProps) {
  return (
    <div className="flex flex-col gap-1.5 @min-[260px]:gap-[10px]">
      <div className="flex flex-col gap-1 font-medium">
        <p className="text-[12px] leading-[1.5] text-[#6b6b6b] @min-[260px]:text-[14px]">
          {product.meta}
        </p>
        <h2 className="text-[clamp(16px,8.2cqi,24px)] leading-[normal] text-[#1e2621]">
          <Link
            href={product.href}
            className={cn(
              FOCUS_RING_CLASSES,
              "cursor-pointer rounded-[2px] transition-colors duration-200 hover:text-[#5e7563]"
            )}
          >
            {product.title}
          </Link>
        </h2>
      </div>
      <LikedProductPrice product={product} />
    </div>
  );
}

export function LikedProductCard(props: LikedProductMediaProps) {
  return (
    <article
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "group @container flex min-w-0 flex-col gap-[10px]"
      )}
    >
      <LikedProductMedia {...props} />
      <LikedProductInfo product={props.product} />
    </article>
  );
}
