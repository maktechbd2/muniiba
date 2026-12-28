"use client";

import { AnnouncementBar } from "@/modules/landing/components/AnnouncementBar";
import { CategoryNavBar } from "@/modules/landing/components/CategoryNavBar";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { LandingHeader } from "@/modules/landing/components/LandingHeader";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { useLandingBag } from "@/modules/landing/hooks/useLandingBag";
import { useLandingSearch } from "@/modules/landing/hooks/useLandingSearch";
import { useMobileNav } from "@/modules/landing/hooks/useMobileNav";
import { FAVOURITES_COPY, FAVOURITES_IDS } from "../constants";
import { useFavourites } from "../hooks/useFavourites";
import { FavouritesBagToast } from "./FavouritesBagToast";
import { FavouritesSection } from "./FavouritesSection";

const FAVOURITES_NAV_CATEGORY_LINKS: Readonly<Record<string, string>> = {
  abayas: LANDING_ROUTES.ABAYAS,
};

function SkipToFavouritesLink() {
  return (
    <a
      href={`#${FAVOURITES_IDS.MAIN_CONTENT}`}
      className="sr-only z-50 rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-2 focus:outline-offset-2 focus:outline-[#5e7563]"
    >
      {FAVOURITES_COPY.SKIP_TO_CONTENT}
    </a>
  );
}

export function FavouritesPage() {
  const search = useLandingSearch();
  const favourites = useFavourites(
    search.submittedQuery,
    search.activeCategorySlug
  );
  const bag = useLandingBag();
  const mobileNav = useMobileNav();

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#1e2621]">
      <SkipToFavouritesLink />

      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(30,38,33,0.06)]">
        <AnnouncementBar />
        <LandingHeader
          isWishlistActive
          draftQuery={search.draftQuery}
          wishlistCount={favourites.wishlistCount}
          bagCount={bag.bagCount}
          isMobileMenuOpen={mobileNav.isOpen}
          categories={NAV_CATEGORIES}
          activeCategorySlug={search.activeCategorySlug}
          categoryLinks={FAVOURITES_NAV_CATEGORY_LINKS}
          onDraftQueryChange={search.setDraftQuery}
          onSubmitSearch={search.submitSearch}
          onToggleMobileMenu={mobileNav.toggle}
          onCloseMobileMenu={mobileNav.close}
          onSelectCategory={search.toggleCategory}
        />
        <CategoryNavBar
          categories={NAV_CATEGORIES}
          activeCategorySlug={search.activeCategorySlug}
          categoryLinks={FAVOURITES_NAV_CATEGORY_LINKS}
          activeVariant="text"
          onSelectCategory={search.toggleCategory}
        />
      </header>

      <main id={FAVOURITES_IDS.MAIN_CONTENT} className="flex-1">
        <FavouritesSection
          products={favourites.visibleFavourites}
          hasFavourites={favourites.hasFavourites}
          isFavourite={favourites.isFavourite}
          onToggleFavourite={favourites.toggleFavourite}
          onAddToBag={bag.addToBag}
          onClearFilters={search.clearFilters}
        />
      </main>

      <LandingFooter />

      <FavouritesBagToast
        itemTitle={bag.lastAddedItemTitle}
        onDismiss={bag.dismissNotification}
      />
    </div>
  );
}
