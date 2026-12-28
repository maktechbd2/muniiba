"use client";

import { X } from "lucide-react";
import {
  A11Y_COPY,
  LANDING_ROUTES,
  PRODUCT_SECTION_COPY,
} from "../constants";
import {
  CATEGORY_CAROUSEL_ITEMS,
  DISCOVER_SELLERS,
  HERO_HIGHLIGHTS,
  NAV_CATEGORIES,
} from "../data";
import { useCategoryCarousel } from "../hooks/useCategoryCarousel";
import { useFilteredLandingCatalog } from "../hooks/useFilteredLandingCatalog";
import { useLandingBag } from "../hooks/useLandingBag";
import { useLandingSearch } from "../hooks/useLandingSearch";
import { useLandingWishlist } from "../hooks/useLandingWishlist";
import { useMobileNav } from "../hooks/useMobileNav";
import { useSellerFollow } from "../hooks/useSellerFollow";
import { AnnouncementBar } from "./AnnouncementBar";
import { CategoryCarouselSection } from "./CategoryCarouselSection";
import { CategoryNavBar } from "./CategoryNavBar";
import { CommunityStorySection } from "./CommunityStorySection";
import { DiscoverSellersSection } from "./DiscoverSellersSection";
import { HeroSection } from "./HeroSection";
import { LandingFooter } from "./LandingFooter";
import { LandingHeader } from "./LandingHeader";
import { ProductShowcaseSection } from "./ProductShowcaseSection";

interface ActiveFilterBannerProps {
  readonly submittedQuery: string;
  readonly activeCategoryLabel: string | null;
  readonly onClearFilters: () => void;
}

function buildFilterSummary(
  submittedQuery: string,
  activeCategoryLabel: string | null
): string {
  const parts: string[] = [];
  if (submittedQuery) {
    parts.push(`"${submittedQuery}"`);
  }
  if (activeCategoryLabel) {
    parts.push(activeCategoryLabel);
  }
  return parts.join(" · ");
}

function ActiveFilterBanner({
  submittedQuery,
  activeCategoryLabel,
  onClearFilters,
}: ActiveFilterBannerProps) {
  return (
    <div className="mx-auto flex w-full max-w-[1536px] flex-wrap items-center justify-between gap-3 px-4 pt-6 sm:px-6 xl:px-10 2xl:px-0">
      <p className="font-[family-name:var(--font-manrope)] text-[15px] text-[#36413a]">
        {PRODUCT_SECTION_COPY.FILTER_RESULTS_PREFIX}{" "}
        <span className="font-semibold text-[#1e2621]">
          {buildFilterSummary(submittedQuery, activeCategoryLabel)}
        </span>
      </p>
      <button
        type="button"
        onClick={onClearFilters}
        className="cursor-pointer rounded-[6px] border border-[#5e7563] bg-[#eff1ef] px-3.5 py-1.5 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-[#27312a] transition-colors hover:bg-[#e1e7e2]"
      >
        {PRODUCT_SECTION_COPY.CLEAR_FILTERS_CTA}
      </button>
    </div>
  );
}

interface BagNotificationToastProps {
  readonly itemTitle: string | null;
  readonly onDismiss: () => void;
}

function BagNotificationToast({
  itemTitle,
  onDismiss,
}: BagNotificationToastProps) {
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
        {PRODUCT_SECTION_COPY.BAG_TOAST_PREFIX} {itemTitle}{" "}
        {PRODUCT_SECTION_COPY.BAG_TOAST_SUFFIX}
      </span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={PRODUCT_SECTION_COPY.DISMISS_TOAST_ARIA}
        className="cursor-pointer rounded p-1 text-[#f3efe4]/80 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

const LANDING_NAV_CATEGORY_LINKS: Readonly<Record<string, string>> = {
  abayas: LANDING_ROUTES.ABAYAS,
};

export function LandingPage() {
  const search = useLandingSearch();
  const catalog = useFilteredLandingCatalog(
    search.submittedQuery,
    search.activeCategorySlug
  );
  const wishlist = useLandingWishlist();
  const bag = useLandingBag();
  const carousel = useCategoryCarousel(CATEGORY_CAROUSEL_ITEMS.length);
  const sellers = useSellerFollow();
  const mobileNav = useMobileNav();

  const clearFiltersHandler = search.hasActiveFilter
    ? search.clearFilters
    : undefined;

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#1e2621]">
      <a
        href={`#${A11Y_COPY.MAIN_CONTENT_ID}`}
        className="sr-only z-50 rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-2 focus:outline-offset-2 focus:outline-[#5e7563]"
      >
        {A11Y_COPY.SKIP_TO_CONTENT}
      </a>

      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(30,38,33,0.06)]">
        <AnnouncementBar />
        <LandingHeader
          draftQuery={search.draftQuery}
          wishlistCount={wishlist.wishlistCount}
          bagCount={bag.bagCount}
          isMobileMenuOpen={mobileNav.isOpen}
          categories={NAV_CATEGORIES}
          activeCategorySlug={search.activeCategorySlug}
          categoryLinks={LANDING_NAV_CATEGORY_LINKS}
          onDraftQueryChange={search.setDraftQuery}
          onSubmitSearch={search.submitSearch}
          onToggleMobileMenu={mobileNav.toggle}
          onCloseMobileMenu={mobileNav.close}
          onSelectCategory={search.toggleCategory}
        />
        <CategoryNavBar
          categories={NAV_CATEGORIES}
          activeCategorySlug={search.activeCategorySlug}
          categoryLinks={LANDING_NAV_CATEGORY_LINKS}
          onSelectCategory={search.toggleCategory}
        />
      </header>

      <main id={A11Y_COPY.MAIN_CONTENT_ID} className="flex-1">
        <HeroSection highlights={HERO_HIGHLIGHTS} />

        {search.hasActiveFilter && (
          <ActiveFilterBanner
            submittedQuery={search.submittedQuery}
            activeCategoryLabel={catalog.activeCategoryLabel}
            onClearFilters={search.clearFilters}
          />
        )}

        <ProductShowcaseSection
          id="suggested-for-you"
          title={PRODUCT_SECTION_COPY.SUGGESTED_TITLE}
          subtitle={PRODUCT_SECTION_COPY.SUGGESTED_SUBTITLE}
          products={catalog.suggestedProducts}
          isWishlisted={wishlist.isWishlisted}
          onToggleWishlist={wishlist.toggleWishlist}
          onAddToBag={bag.addToBag}
          onClearFilters={clearFiltersHandler}
        />

        <ProductShowcaseSection
          id="recently-viewed"
          title={PRODUCT_SECTION_COPY.RECENTLY_VIEWED_TITLE}
          products={catalog.recentlyViewedProducts}
          isWishlisted={wishlist.isWishlisted}
          onToggleWishlist={wishlist.toggleWishlist}
          onAddToBag={bag.addToBag}
          onClearFilters={clearFiltersHandler}
        />

        <CategoryCarouselSection
          items={CATEGORY_CAROUSEL_ITEMS}
          visibleCount={carousel.visibleCount}
          translatePercent={carousel.translatePercent}
          canGoPrev={carousel.canGoPrev}
          canGoNext={carousel.canGoNext}
          onPrev={carousel.goPrev}
          onNext={carousel.goNext}
        />

        <ProductShowcaseSection
          id="you-likes"
          title={PRODUCT_SECTION_COPY.YOU_LIKES_TITLE}
          products={catalog.youLikesProducts}
          isWishlisted={wishlist.isWishlisted}
          onToggleWishlist={wishlist.toggleWishlist}
          onAddToBag={bag.addToBag}
          onClearFilters={clearFiltersHandler}
        />

        <CommunityStorySection />

        <DiscoverSellersSection
          sellers={DISCOVER_SELLERS}
          isFollowing={sellers.isFollowing}
          onToggleFollow={sellers.toggleFollow}
        />
      </main>

      <LandingFooter />

      <BagNotificationToast
        itemTitle={bag.lastAddedItemTitle}
        onDismiss={bag.dismissNotification}
      />
    </div>
  );
}
