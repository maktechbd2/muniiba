"use client";

import Image from "next/image";
import Link from "next/link";
import { Store } from "lucide-react";
import {
  CART_COPY,
  CART_IMAGE_SIZES,
  CART_ROUTES,
} from "../constants";
import { useCartLine } from "../hooks/useCartLine";
import type { CartItem, CartSeller } from "../schemas";
import { formatCartPrice, formatCheckoutLabel } from "../utils";
import { CartQuantityControls } from "./CartQuantityControls";

function SellerAvatar({ avatarUrl }: Pick<CartSeller, "avatarUrl">) {
  return (
    <span className="flex size-[32px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e5e5e5] bg-[#eff1ef] text-[#5e7563]">
      {avatarUrl ? (
        <Image
          src={avatarUrl}
          alt=""
          width={CART_IMAGE_SIZES.AVATAR_PX}
          height={CART_IMAGE_SIZES.AVATAR_PX}
          unoptimized
          className="size-full object-cover"
        />
      ) : (
        <Store aria-hidden="true" strokeWidth={1.75} className="size-[16px]" />
      )}
    </span>
  );
}

function CartSellerHeader({ seller }: { readonly seller: CartSeller }) {
  return (
    <div className="flex min-w-0 items-center gap-[10px] font-[family-name:var(--font-inter)]">
      <SellerAvatar avatarUrl={seller.avatarUrl} />
      <div className="flex min-w-0 flex-col gap-[2px]">
        <p className="truncate text-[15px] font-semibold leading-[18.75px] text-[#111]">
          {seller.name}
        </p>
        <p className="truncate text-[13px] leading-[16.25px] text-[#717171]">
          {seller.handle}
        </p>
      </div>
    </div>
  );
}

function CartItemImage({ imageUrl }: Pick<CartItem, "imageUrl">) {
  return (
    <div className="relative size-[88px] shrink-0 overflow-hidden rounded-[4px] bg-[#f2f2f2] sm:size-[108px]">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt=""
          fill
          unoptimized
          sizes={CART_IMAGE_SIZES.PRODUCT}
          className="object-cover"
        />
      )}
    </div>
  );
}

interface CartItemNameProps {
  readonly name: string;
  readonly href: string | undefined;
}

function CartItemName({ name, href }: CartItemNameProps) {
  return (
    <h2
      title={name}
      className="line-clamp-2 text-[18px] font-medium leading-[1.375] text-[#222] sm:text-[20px] xl:line-clamp-1 xl:text-[24px]"
    >
      {href ? (
        <Link
          href={href}
          className="cursor-pointer transition-colors duration-200 hover:text-[#5e7563]"
        >
          {name}
        </Link>
      ) : (
        name
      )}
    </h2>
  );
}

function CartItemDetails({
  item,
  href,
}: {
  readonly item: CartItem;
  readonly href: string | undefined;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-[4px] font-[family-name:var(--font-manrope)] xl:max-w-[474px]">
      <CartItemName name={item.name} href={href} />
      <p className="text-[18px] font-medium leading-[32px] text-[#111] sm:text-[20px]">
        {formatCartPrice(item.unitPricePaisa)}
      </p>
      {item.variantLabel && (
        <p className="pt-[4px] text-[16px] leading-[22px] text-[#717171]">
          {item.variantLabel}
        </p>
      )}
    </div>
  );
}

interface CartItemSummaryProps {
  readonly quantity: number;
  readonly lineTotal: number;
}

function CartItemSummary({ quantity, lineTotal }: CartItemSummaryProps) {
  const formattedTotal = formatCartPrice(lineTotal);

  return (
    <div className="flex w-full shrink-0 flex-col font-[family-name:var(--font-manrope)] lg:w-[290px] lg:pt-[2px]">
      <div className="flex items-center justify-between border-b border-[#e5e5e5] pb-[12px] text-[#333]">
        <span className="text-[16px] font-medium leading-[1.5]">
          {CART_COPY.ITEMS_LABEL}
        </span>
        <span className="text-[20px] font-medium leading-[32px] text-[#111]">
          {formattedTotal}
        </span>
      </div>
      <div className="flex items-center justify-between pt-[7px] text-[#111]">
        <span className="font-[family-name:var(--font-inter)] text-[16px] font-bold leading-[22.5px]">
          {CART_COPY.TOTAL_LABEL}
        </span>
        <span className="text-[20px] font-medium leading-[32px]">
          {formattedTotal}
        </span>
      </div>
      <p className="pt-[8px] text-[16px] leading-[22px] text-[#444]">
        {CART_COPY.SHIPPING_NOTE}
      </p>
      <Link
        href={CART_ROUTES.CHECKOUT}
        className="mt-[18px] flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[50px] border border-[#5e7563] bg-[#5e7563] px-[20px] text-[16px] font-medium leading-[1.5] text-white transition-colors duration-200 hover:bg-[#4e6353] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]"
      >
        {formatCheckoutLabel(quantity)}
      </Link>
    </div>
  );
}

export function CartItemCard({ item }: { readonly item: CartItem }) {
  const line = useCartLine(item);

  return (
    <article className="flex flex-col gap-[16px] rounded-[12px] border border-[#eaeaea] bg-white px-[16px] py-[20px] shadow-[0px_2px_5px_#0000000f] sm:px-[24px]">
      {item.seller && <CartSellerHeader seller={item.seller} />}

      <div className="flex flex-col gap-[24px] lg:flex-row lg:items-start lg:gap-[40px]">
        <div className="flex min-w-0 flex-1 items-start gap-[16px] xl:items-center">
          <CartItemImage imageUrl={item.imageUrl} />
          <div className="flex min-w-0 flex-1 flex-col items-start gap-[14px] xl:max-w-[678px] xl:flex-row xl:items-center xl:justify-between">
            <CartItemDetails item={item} href={line.href} />
            <CartQuantityControls
              itemName={item.name}
              quantity={item.quantity}
              canDecrease={line.canDecrease}
              canIncrease={line.canIncrease}
              onDecrease={line.decrease}
              onIncrease={line.increase}
              onRemove={line.remove}
            />
          </div>
        </div>
        <CartItemSummary quantity={item.quantity} lineTotal={line.lineTotal} />
      </div>
    </article>
  );
}
