"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import { Breadcrumb } from "@/shared/ui";
import { CART_COPY, CART_IDS, CART_LIMITS } from "../constants";
import type { CartItem } from "../schemas";
import { formatCartCount, getCartLineKey } from "../utils";
import { CartItemCard } from "./CartItemCard";

const CART_BREADCRUMB_ITEMS = [
  { label: CART_COPY.BREADCRUMB_HOME, href: LANDING_ROUTES.HOME },
  { label: CART_COPY.BREADCRUMB_CURRENT },
] as const;

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[12px] border border-[#eaeaea] bg-[#fafaf9] px-6 py-16 text-center font-[family-name:var(--font-manrope)]">
      <ShoppingCart
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-7 shrink-0 text-[#5e7563] sm:size-8"
      />
      <p className="text-[16px] text-[#4b514d]">{CART_COPY.EMPTY_MESSAGE}</p>
      <Link
        href={LANDING_ROUTES.ABAYAS}
        className="cursor-pointer rounded-[50px] border border-[#5e7563] bg-[#5e7563] px-6 py-2.5 text-[16px] font-medium text-white transition-colors hover:bg-[#4e6353] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]"
      >
        {CART_COPY.EXPLORE_CTA}
      </Link>
    </div>
  );
}

function CartItemList({ items }: { readonly items: readonly CartItem[] }) {
  return (
    <div className="flex flex-col gap-[20px] sm:gap-[24px] xl:gap-[30px]">
      {items.map((item) => (
        <CartItemCard key={getCartLineKey(item)} item={item} />
      ))}
    </div>
  );
}

export interface CartSectionProps {
  readonly items: readonly CartItem[];
  readonly itemCount: number;
}

export function CartSection({ items, itemCount }: CartSectionProps) {
  return (
    <section
      id={CART_IDS.SECTION}
      className="mx-auto w-full max-w-[1536px] px-4 pt-[24px] pb-[48px] sm:px-6 sm:pt-[32px] sm:pb-[56px] xl:px-10 xl:pt-[40px] xl:pb-[67px] 2xl:px-0"
      data-node-id="101:19258"
    >
      <Breadcrumb items={CART_BREADCRUMB_ITEMS} className="mb-4 sm:mb-5" />
      <h1 className="sr-only">{CART_COPY.HEADING}</h1>
      <p role="status" className="sr-only">
        {formatCartCount(itemCount)}
      </p>
      {items.length === CART_LIMITS.EMPTY_COUNT ? (
        <EmptyCart />
      ) : (
        <CartItemList items={items} />
      )}
    </section>
  );
}
