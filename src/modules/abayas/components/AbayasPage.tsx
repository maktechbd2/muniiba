"use client";

import { useCallback, useMemo } from "react";
import { X } from "lucide-react";
import { AnnouncementBar } from "@/modules/landing/components/AnnouncementBar";
import { CategoryNavBar } from "@/modules/landing/components/CategoryNavBar";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { LandingHeader } from "@/modules/landing/components/LandingHeader";
import { NAV_CATEGORIES, NAV_CATEGORY_LINKS } from "@/modules/landing/data";
import { ABAYAS_COPY, ABAYAS_IDS } from "../constants";
import { ABAYAS_CATALOG_PRODUCTS } from "../data";
import {
  collectStorefrontBrands,
  getStorefrontFilterDefinitions,
} from "../storefront-filter-options";
import { useAbayasBag } from "../hooks/useAbayasBag";
import { useAbayasFilters } from "../hooks/useAbayasFilters";
import { useAbayasMobileNav } from "../hooks/useAbayasMobileNav";
import { useAbayasWishlist } from "../hooks/useAbayasWishlist";
import { useFilteredAbayas } from "../hooks/useFilteredAbayas";
import { AbayasCatalogGrid } from "./AbayasCatalogGrid";

interface AbayasBagToastProps {
  readonly itemTitle: string | null;
  readonly onDismiss: () => void;
}

function AbayasBagToast({ itemTitle, onDismiss }: AbayasBagToastProps) {
  if (!itemTitle) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-[8px] bg-[#2f3d33] px-4 py-3 text-[#f3efe4] shadow-lg animate-in fade-in slide-in-from-bottom-3 duration-200"
    >
      <span className="font-[family-name:var(--font-manrope)] text-[14px] font-medium">
        {ABAYAS_COPY.BAG_TOAST_PREFIX} {itemTitle} {ABAYAS_COPY.BAG_TOAST_SUFFIX}
      </span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={ABAYAS_COPY.DISMISS_TOAST_ARIA}
        className="cursor-pointer rounded p-1 text-[#f3efe4]/80 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

export function AbayasPage() {
  const filters = useAbayasFilters();
  const filterDefinitions = useMemo(
    () =>
      getStorefrontFilterDefinitions(
        ABAYAS_COPY.ACTIVE_NAV_SLUG,
        collectStorefrontBrands(ABAYAS_CATALOG_PRODUCTS)
      ),
    []
  );
  const filteredProducts = useFilteredAbayas(
    ABAYAS_CATALOG_PRODUCTS,
    filters.submittedQuery,
    filters.selections,
    filters.minPrice,
    filters.maxPrice
  );
  const wishlist = useAbayasWishlist();
  const bag = useAbayasBag();
  const mobileNav = useAbayasMobileNav();

  const handleSelectNavCategory = useCallback(
    (slug: string) => {
      if (slug === ABAYAS_COPY.ACTIVE_NAV_SLUG) {
        filters.clearAllFilters();
      }
    },
    [filters]
  );

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#1e2621]">
      <a
        href={`#${ABAYAS_IDS.MAIN_CONTENT}`}
        className="sr-only z-50 rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-2 focus:outline-offset-2 focus:outline-[#5e7563]"
      >
        {ABAYAS_COPY.SKIP_TO_CONTENT}
      </a>

      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(30,38,33,0.06)]">
        <AnnouncementBar />
        <LandingHeader
          draftQuery={filters.draftQuery}
          wishlistCount={wishlist.wishlistCount}
          bagCount={bag.bagCount}
          isMobileMenuOpen={mobileNav.isOpen}
          categories={NAV_CATEGORIES}
          activeCategorySlug={ABAYAS_COPY.ACTIVE_NAV_SLUG}
          categoryLinks={NAV_CATEGORY_LINKS}
          onDraftQueryChange={filters.setDraftQuery}
          onSubmitSearch={filters.submitSearch}
          onToggleMobileMenu={mobileNav.toggle}
          onCloseMobileMenu={mobileNav.close}
          onSelectCategory={handleSelectNavCategory}
        />
        <CategoryNavBar
          categories={NAV_CATEGORIES}
          activeCategorySlug={ABAYAS_COPY.ACTIVE_NAV_SLUG}
          categoryLinks={NAV_CATEGORY_LINKS}
          activeVariant="text"
          onSelectCategory={handleSelectNavCategory}
        />
      </header>

      <main id={ABAYAS_IDS.MAIN_CONTENT} className="flex-1">
        <AbayasCatalogGrid
          definitions={filterDefinitions}
          products={filteredProducts}
          selections={filters.selections}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          activeChips={filters.activeChips}
          openDropdownKey={filters.openDropdownKey}
          submittedQuery={filters.submittedQuery}
          hasActiveFilters={filters.hasActiveFilters}
          toolbarRef={filters.toolbarRef}
          isWishlisted={wishlist.isWishlisted}
          onToggleDropdown={filters.toggleDropdown}
          onToggleOption={filters.toggleFilterOption}
          onMinPriceChange={filters.setMinPrice}
          onMaxPriceChange={filters.setMaxPrice}
          onRemoveChip={filters.removeChip}
          onClearAll={filters.clearAllFilters}
          onToggleWishlist={wishlist.toggleWishlist}
          onAddToBag={bag.addToBag}
        />
      </main>

      <LandingFooter />

      <AbayasBagToast
        itemTitle={bag.lastAddedItemTitle}
        onDismiss={bag.dismissNotification}
      />
    </div>
  );
}
