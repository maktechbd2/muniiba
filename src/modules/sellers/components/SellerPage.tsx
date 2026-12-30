"use client";

import { useCartBag } from "@/modules/cart/hooks/useCartBag";
import { useWishlist } from "@/modules/customers/use-wishlist";
import { AnnouncementBar } from "@/modules/landing/components/AnnouncementBar";
import { CategoryNavBar } from "@/modules/landing/components/CategoryNavBar";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { LandingHeader } from "@/modules/landing/components/LandingHeader";
import { NAV_CATEGORIES, NAV_CATEGORY_LINKS } from "@/modules/landing/data";
import { SELLERS_PAGE_COPY, SELLERS_PAGE_IDS } from "../constants";
import { useFilteredSellers } from "../hooks/useFilteredSellers";
import { useSellerDirectoryFollow } from "../hooks/useSellerDirectoryFollow";
import { useSellerDirectorySearch } from "../hooks/useSellerDirectorySearch";
import { useSellerMobileNav } from "../hooks/useSellerMobileNav";
import { formatFollowAnnouncement } from "../utils";
import { SellerDirectoryGrid } from "./SellerDirectoryGrid";

export function SellerPage() {
  const search = useSellerDirectorySearch();
  const directory = useFilteredSellers(
    search.submittedQuery,
    search.activeCategorySlug
  );
  const follow = useSellerDirectoryFollow();
  const mobileNav = useSellerMobileNav();
  const { wishlistCount } = useWishlist();
  const { bagCount } = useCartBag();

  const statusAnnouncement = formatFollowAnnouncement(follow.lastAnnouncement);

  return (
    <div
      className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#1e2621]"
      data-node-id="81:6799"
    >
      <a
        href={`#${SELLERS_PAGE_IDS.MAIN_CONTENT}`}
        className="sr-only z-50 rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-2 focus:outline-offset-2 focus:outline-[#5e7563]"
      >
        {SELLERS_PAGE_COPY.SKIP_TO_CONTENT}
      </a>

      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(30,38,33,0.06)]">
        <AnnouncementBar />
        <LandingHeader
          draftQuery={search.draftQuery}
          wishlistCount={wishlistCount}
          bagCount={bagCount}
          isMobileMenuOpen={mobileNav.isOpen}
          categories={NAV_CATEGORIES}
          activeCategorySlug={search.activeCategorySlug}
          categoryLinks={NAV_CATEGORY_LINKS}
          onDraftQueryChange={search.setDraftQuery}
          onSubmitSearch={search.submitSearch}
          onToggleMobileMenu={mobileNav.toggle}
          onCloseMobileMenu={mobileNav.close}
          onSelectCategory={search.toggleCategory}
        />
        <CategoryNavBar
          categories={NAV_CATEGORIES}
          activeCategorySlug={search.activeCategorySlug}
          categoryLinks={NAV_CATEGORY_LINKS}
          onSelectCategory={search.toggleCategory}
        />
      </header>

      <main id={SELLERS_PAGE_IDS.MAIN_CONTENT} className="flex-1">
        <SellerDirectoryGrid
          sellers={directory.sellers}
          submittedQuery={search.submittedQuery}
          activeCategoryLabel={directory.activeCategoryLabel}
          hasActiveFilter={search.hasActiveFilter}
          isFollowing={follow.isFollowing}
          onToggleFollow={follow.toggleFollow}
          onClearFilters={search.clearFilters}
        />
      </main>

      <LandingFooter />

      <div role="status" aria-live="polite" className="sr-only">
        {statusAnnouncement}
      </div>
    </div>
  );
}
