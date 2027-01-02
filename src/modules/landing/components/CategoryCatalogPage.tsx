"use client";

import { useMemo } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { AbayasFilterBar } from "@/modules/abayas/components/AbayasFilterBar";
import { ABAYAS_COPY } from "@/modules/abayas/constants";
import { useAbayasFilters } from "@/modules/abayas/hooks/useAbayasFilters";
import {
  collectStorefrontBrands,
  getStorefrontFilterDefinitions,
  parsePriceBound,
} from "@/modules/abayas/storefront-filter-options";
import { filterAbayasCatalog } from "@/modules/abayas/utils";
import { Breadcrumb } from "@/shared/ui";
import {
  A11Y_COPY,
  FRAUNCES_VARIATION_STYLE,
  LANDING_ROUTES,
  PRODUCT_SECTION_COPY,
} from "../constants";
import {
  NAV_CATEGORIES,
  NAV_CATEGORY_LINKS,
  SUGGESTED_PRODUCTS,
} from "../data";
import { useLandingBag } from "../hooks/useLandingBag";
import { useLandingWishlist } from "../hooks/useLandingWishlist";
import { useMobileNav } from "../hooks/useMobileNav";
import type { LandingNavCategory } from "../types";
import { getUniqueCategoryProducts, toCategoryFilterProduct } from "../utils";
import { AnnouncementBar } from "./AnnouncementBar";
import { CategoryNavBar } from "./CategoryNavBar";
import { LandingFooter } from "./LandingFooter";
import { LandingHeader } from "./LandingHeader";
import { ProductCard } from "./ProductCard";

export interface CategoryCatalogPageProps {
  readonly category: LandingNavCategory;
}

function handleNoopCategory() {
  // Category items are links on this page.
}

function BagNotificationToast({
  itemTitle,
  onDismiss,
}: {
  readonly itemTitle: string;
  readonly onDismiss: () => void;
}) {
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

export function CategoryCatalogPage({ category }: CategoryCatalogPageProps) {
  const filters = useAbayasFilters();
  const wishlist = useLandingWishlist();
  const bag = useLandingBag();
  const mobileNav = useMobileNav();
  const categoryProducts = useMemo(
    () => getUniqueCategoryProducts(SUGGESTED_PRODUCTS, category.slug),
    [category.slug]
  );
  const filterProducts = useMemo(
    () => categoryProducts.map(toCategoryFilterProduct),
    [categoryProducts]
  );
  const filterDefinitions = useMemo(
    () =>
      getStorefrontFilterDefinitions(
        category.slug,
        collectStorefrontBrands(filterProducts)
      ),
    [category.slug, filterProducts]
  );
  const visibleProductIds = useMemo(() => {
    const matched = filterAbayasCatalog(filterProducts, {
      query: filters.submittedQuery,
      selections: filters.selections,
      minPrice: parsePriceBound(filters.minPrice),
      maxPrice: parsePriceBound(filters.maxPrice),
    });
    return new Set(matched.map((product) => product.id));
  }, [
    filterProducts,
    filters.maxPrice,
    filters.minPrice,
    filters.selections,
    filters.submittedQuery,
  ]);
  const visibleProducts = useMemo(
    () =>
      categoryProducts.filter((product) => visibleProductIds.has(product.id)),
    [categoryProducts, visibleProductIds]
  );

  const breadcrumbItems = [
    { label: "Home", href: LANDING_ROUTES.HOME },
    { label: category.label },
  ] as const;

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
          draftQuery={filters.draftQuery}
          wishlistCount={wishlist.wishlistCount}
          bagCount={bag.bagCount}
          isMobileMenuOpen={mobileNav.isOpen}
          categories={NAV_CATEGORIES}
          activeCategorySlug={category.slug}
          categoryLinks={NAV_CATEGORY_LINKS}
          onDraftQueryChange={filters.setDraftQuery}
          onSubmitSearch={filters.submitSearch}
          onToggleMobileMenu={mobileNav.toggle}
          onCloseMobileMenu={mobileNav.close}
          onSelectCategory={handleNoopCategory}
        />
        <CategoryNavBar
          categories={NAV_CATEGORIES}
          activeCategorySlug={category.slug}
          categoryLinks={NAV_CATEGORY_LINKS}
          activeVariant="text"
          onSelectCategory={handleNoopCategory}
        />
      </header>

      <main
        id={A11Y_COPY.MAIN_CONTENT_ID}
        className="mx-auto w-full max-w-[1536px] flex-1 px-4 pt-[24px] pb-[64px] sm:px-6 sm:pt-[32px] sm:pb-[84px] xl:px-10 xl:pt-[40px] xl:pb-[104px] 2xl:px-0"
      >
        <Breadcrumb items={breadcrumbItems} className="mb-4 sm:mb-5" />

        <div className="flex flex-col gap-[8px]">
          <h1
            className="font-[family-name:var(--font-fraunces)] text-[30px] font-semibold leading-[1.2] text-[#1e2621] sm:text-[36px] xl:text-[40px]"
            style={FRAUNCES_VARIATION_STYLE}
          >
            {category.label}
          </h1>
          <p className="font-[family-name:var(--font-manrope)] text-[16px] font-normal leading-[1.6] text-[#4b514d] sm:text-[18px] xl:text-[20px]">
            Shop new and pre-loved {category.label.toLowerCase()} from
            independent sellers.
          </p>
        </div>

        <div className="mt-[24px] sm:mt-[32px]">
          <AbayasFilterBar
            definitions={filterDefinitions}
            selections={filters.selections}
            minPrice={filters.minPrice}
            maxPrice={filters.maxPrice}
            activeChips={filters.activeChips}
            openDropdownKey={filters.openDropdownKey}
            submittedQuery={filters.submittedQuery}
            hasActiveFilters={filters.hasActiveFilters}
            toolbarRef={filters.toolbarRef}
            regionLabel={`Filter ${category.label.toLowerCase()}`}
            onToggleDropdown={filters.toggleDropdown}
            onToggleOption={filters.toggleFilterOption}
            onMinPriceChange={filters.setMinPrice}
            onMaxPriceChange={filters.setMaxPrice}
            onRemoveChip={filters.removeChip}
            onClearAll={filters.clearAllFilters}
          />
        </div>

        {categoryProducts.length === 0 ? (
          <div className="mt-[32px] flex flex-col items-center justify-center gap-4 rounded-[8px] border border-[#eff1ef] bg-[#fafaf9] px-6 py-16 text-center">
            <p className="font-[family-name:var(--font-manrope)] text-[16px] text-[#4b514d]">
              No pieces are listed in {category.label} yet.
            </p>
            <Link
              href={LANDING_ROUTES.HOME}
              className="cursor-pointer rounded-[8px] border border-[#5e7563] bg-[#eff1ef] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-medium text-[#27312a] transition-colors hover:bg-[#e1e7e2]"
            >
              Back to home
            </Link>
          </div>
        ) : visibleProducts.length === 0 ? (
          <div className="mt-[32px] flex flex-col items-center justify-center gap-4 rounded-[8px] border border-[#eff1ef] bg-[#fafaf9] px-6 py-16 text-center">
            <p className="font-[family-name:var(--font-manrope)] text-[16px] text-[#4b514d]">
              No {category.label.toLowerCase()} match your current filters. Clear
              filters to view the full collection.
            </p>
            <button
              type="button"
              onClick={filters.clearAllFilters}
              className="cursor-pointer rounded-[8px] border border-[#5e7563] bg-[#eff1ef] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-medium text-[#27312a] transition-colors hover:bg-[#e1e7e2]"
            >
              {ABAYAS_COPY.CLEAR_ALL_CTA}
            </button>
          </div>
        ) : (
          <div className="mt-[28px] grid grid-cols-1 gap-x-[20px] gap-y-[28px] min-[425px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:mt-[36px] xl:grid-cols-5 xl:gap-y-[30px]">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.isWishlisted(product.id)}
                onToggleWishlist={wishlist.toggleWishlist}
                onAddToBag={bag.addToBag}
              />
            ))}
          </div>
        )}
      </main>

      <LandingFooter />

      {bag.lastAddedItemTitle && (
        <BagNotificationToast
          itemTitle={bag.lastAddedItemTitle}
          onDismiss={bag.dismissNotification}
        />
      )}
    </div>
  );
}
