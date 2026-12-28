"use client";

import { useState } from "react";
import { useCartBag } from "@/modules/cart/hooks/useCartBag";
import { useWishlist } from "@/modules/customers/use-wishlist";
import { AnnouncementBar } from "@/modules/landing/components/AnnouncementBar";
import { CategoryNavBar } from "@/modules/landing/components/CategoryNavBar";
import { LandingHeader } from "@/modules/landing/components/LandingHeader";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { useMobileNav } from "@/modules/landing/hooks/useMobileNav";
import { ABOUT_NAV_CATEGORY_LINKS } from "../data";

function handleNoopNavAction() {
  // Categories are links here, and there is no product search page to open yet.
}

export function AboutSiteHeader() {
  const [headerQuery, setHeaderQuery] = useState("");
  const { wishlistCount } = useWishlist();
  const { bagCount } = useCartBag();
  const mobileNav = useMobileNav();

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(30,38,33,0.06)]">
      <AnnouncementBar />
      <LandingHeader
        draftQuery={headerQuery}
        wishlistCount={wishlistCount}
        bagCount={bagCount}
        isMobileMenuOpen={mobileNav.isOpen}
        categories={NAV_CATEGORIES}
        activeCategorySlug={null}
        categoryLinks={ABOUT_NAV_CATEGORY_LINKS}
        onDraftQueryChange={setHeaderQuery}
        onSubmitSearch={handleNoopNavAction}
        onToggleMobileMenu={mobileNav.toggle}
        onCloseMobileMenu={mobileNav.close}
        onSelectCategory={handleNoopNavAction}
      />
      <CategoryNavBar
        categories={NAV_CATEGORIES}
        activeCategorySlug={null}
        categoryLinks={ABOUT_NAV_CATEGORY_LINKS}
        activeVariant="text"
        onSelectCategory={handleNoopNavAction}
      />
    </header>
  );
}
