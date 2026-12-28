"use client";

import { useState } from "react";
import { useWishlist } from "@/modules/customers/use-wishlist";
import { AnnouncementBar } from "@/modules/landing/components/AnnouncementBar";
import { CategoryNavBar } from "@/modules/landing/components/CategoryNavBar";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { LandingHeader } from "@/modules/landing/components/LandingHeader";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { useMobileNav } from "@/modules/landing/hooks/useMobileNav";
import { useCartStore } from "../cart-store";
import { CART_COPY, CART_IDS } from "../constants";
import { countCartItems } from "../utils";
import { CartSection } from "./CartSection";

/** Same destinations as the footer: Abayas has its own page. */
const CART_NAV_CATEGORY_LINKS: Readonly<Record<string, string>> = {
  ...Object.fromEntries(
    NAV_CATEGORIES.map(({ slug }) => [
      slug,
      `${LANDING_ROUTES.CATEGORY_PREFIX}${slug}`,
    ])
  ),
  abayas: LANDING_ROUTES.ABAYAS,
};

function handleNoopNavAction() {
  // Categories are links here, and there is no product search page to open yet.
}

function SkipToCartLink() {
  return (
    <a
      href={`#${CART_IDS.MAIN_CONTENT}`}
      className="sr-only z-50 rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-2 focus:outline-offset-2 focus:outline-[#5e7563]"
    >
      {CART_COPY.SKIP_TO_CONTENT}
    </a>
  );
}

export function CartPage() {
  const [headerQuery, setHeaderQuery] = useState("");
  const items = useCartStore((state) => state.items);
  const { wishlistCount } = useWishlist();
  const mobileNav = useMobileNav();
  const itemCount = countCartItems(items);

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#1e2621]">
      <SkipToCartLink />

      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(30,38,33,0.06)]">
        <AnnouncementBar />
        <LandingHeader
          isCartActive
          draftQuery={headerQuery}
          wishlistCount={wishlistCount}
          bagCount={itemCount}
          isMobileMenuOpen={mobileNav.isOpen}
          categories={NAV_CATEGORIES}
          activeCategorySlug={null}
          categoryLinks={CART_NAV_CATEGORY_LINKS}
          onDraftQueryChange={setHeaderQuery}
          onSubmitSearch={handleNoopNavAction}
          onToggleMobileMenu={mobileNav.toggle}
          onCloseMobileMenu={mobileNav.close}
          onSelectCategory={handleNoopNavAction}
        />
        <CategoryNavBar
          categories={NAV_CATEGORIES}
          activeCategorySlug={null}
          categoryLinks={CART_NAV_CATEGORY_LINKS}
          activeVariant="text"
          onSelectCategory={handleNoopNavAction}
        />
      </header>

      <main id={CART_IDS.MAIN_CONTENT} className="flex-1">
        <CartSection items={items} itemCount={itemCount} />
      </main>

      <LandingFooter />
    </div>
  );
}
