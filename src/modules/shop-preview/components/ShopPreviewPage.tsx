"use client";

import { useCallback } from "react";
import { X } from "lucide-react";
import { useAbayasMobileNav } from "@/modules/abayas/hooks/useAbayasMobileNav";
import { useAbayasWishlist } from "@/modules/abayas/hooks/useAbayasWishlist";
import { ABAYA_CUSTOMER_REVIEWS } from "@/modules/abayas-details/data";
import { useAbayasDetailsBag } from "@/modules/abayas-details/hooks/useAbayasDetailsBag";
import { useSellerMessageModal } from "@/modules/abayas-details/hooks/useSellerMessageModal";
import { AnnouncementBar } from "@/modules/landing/components/AnnouncementBar";
import { CategoryNavBar } from "@/modules/landing/components/CategoryNavBar";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { LandingHeader } from "@/modules/landing/components/LandingHeader";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { Breadcrumb } from "@/shared/ui";
import {
  SHOP_PREVIEW_COPY,
  SHOP_PREVIEW_IDS,
  SHOP_PREVIEW_ROUTES,
  SHOP_PREVIEW_TABS,
} from "../constants";
import {
  SHOP_PREVIEW_LIKED_PRODUCTS,
  SHOP_PREVIEW_PRODUCTS,
  SHOP_PREVIEW_PROFILE,
} from "../data";
import type { UseShopPreviewFiltersResult } from "../hooks/useShopPreviewFilters";
import { useShopPreviewFilters } from "../hooks/useShopPreviewFilters";
import { useShopPreviewFollow } from "../hooks/useShopPreviewFollow";
import type { UseShopPreviewLikesResult } from "../hooks/useShopPreviewLikes";
import { useShopPreviewLikes } from "../hooks/useShopPreviewLikes";
import { useShopPreviewTabs } from "../hooks/useShopPreviewTabs";
import type { ShopPreviewTab } from "../types";
import { ShopCatalogPanel } from "./ShopCatalogPanel";
import { ShopMessageModal } from "./ShopMessageModal";
import { ShopPreviewLikesPanel } from "./ShopPreviewLikesPanel";
import { ShopPreviewReviewsPanel } from "./ShopPreviewReviewsPanel";
import { ShopPreviewTabs } from "./ShopPreviewTabs";
import { ShopProfileHeader } from "./ShopProfileHeader";

const SHOP_NAV_CATEGORY_LINKS: Readonly<Record<string, string>> = {
  abayas: LANDING_ROUTES.ABAYAS,
};

const SHOP_BREADCRUMBS = [
  {
    label: SHOP_PREVIEW_COPY.BREADCRUMB_HOME,
    href: SHOP_PREVIEW_ROUTES.HOME,
  },
  {
    label: SHOP_PREVIEW_COPY.BREADCRUMB_ABAYAS,
    href: SHOP_PREVIEW_ROUTES.ABAYAS,
  },
  { label: SHOP_PREVIEW_COPY.BREADCRUMB_SHOP_PREVIEW },
] as const;

interface ShopBagToastProps {
  readonly itemTitle: string | null;
  readonly onDismiss: () => void;
}

function ShopBagToast({ itemTitle, onDismiss }: ShopBagToastProps) {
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
        {SHOP_PREVIEW_COPY.BAG_TOAST_PREFIX} {itemTitle}{" "}
        {SHOP_PREVIEW_COPY.BAG_TOAST_SUFFIX}
      </span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={SHOP_PREVIEW_COPY.DISMISS_TOAST_ARIA}
        className="cursor-pointer rounded p-1 text-[#f3efe4]/80 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

interface ShopTabContentProps {
  readonly activeTab: ShopPreviewTab;
  readonly shopFilters: UseShopPreviewFiltersResult;
  readonly likesFilters: UseShopPreviewFiltersResult;
  readonly likes: UseShopPreviewLikesResult;
  readonly isWishlisted: (productId: string) => boolean;
  readonly onToggleWishlist: (productId: string) => void;
  readonly onAddToBag: (productId: string, title: string) => void;
}

function ShopTabContent({
  activeTab,
  shopFilters,
  likesFilters,
  likes,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
}: ShopTabContentProps) {
  if (activeTab === SHOP_PREVIEW_TABS.LIKES) {
    return (
      <ShopPreviewLikesPanel
        filters={likesFilters}
        isLiked={likes.isLiked}
        onToggleLike={likes.toggleLike}
        onAddToBag={onAddToBag}
      />
    );
  }

  if (activeTab === SHOP_PREVIEW_TABS.REVIEWS) {
    return <ShopPreviewReviewsPanel reviews={ABAYA_CUSTOMER_REVIEWS} />;
  }

  return (
    <ShopCatalogPanel
      toolbarId={SHOP_PREVIEW_IDS.FILTER_TOOLBAR}
      regionAriaLabel={SHOP_PREVIEW_COPY.FILTERS_REGION_ARIA}
      gridId={SHOP_PREVIEW_IDS.PRODUCTS_GRID}
      filters={shopFilters}
      isWishlisted={isWishlisted}
      onToggleWishlist={onToggleWishlist}
      onAddToBag={onAddToBag}
    />
  );
}

export function ShopPreviewPage() {
  const shopFilters = useShopPreviewFilters(SHOP_PREVIEW_PRODUCTS);
  const likesFilters = useShopPreviewFilters(SHOP_PREVIEW_LIKED_PRODUCTS);
  const likes = useShopPreviewLikes(SHOP_PREVIEW_LIKED_PRODUCTS);
  const follow = useShopPreviewFollow(SHOP_PREVIEW_PROFILE.initialFollowers);
  const tabs = useShopPreviewTabs();
  const wishlist = useAbayasWishlist();
  const bag = useAbayasDetailsBag();
  const mobileNav = useAbayasMobileNav();
  const messageModal = useSellerMessageModal();

  const activeSearchFilters =
    tabs.activeTab === SHOP_PREVIEW_TABS.LIKES ? likesFilters : shopFilters;

  const handleOpenReviewsTab = useCallback(() => {
    tabs.selectTab(SHOP_PREVIEW_TABS.REVIEWS);
  }, [tabs]);

  const handleNoopCategory = useCallback(() => {
    // Category links route directly to catalog pages.
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#1e2621]">
      <a
        href={`#${SHOP_PREVIEW_IDS.MAIN_CONTENT}`}
        className="sr-only z-50 rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-2 focus:outline-offset-2 focus:outline-[#5e7563]"
      >
        {SHOP_PREVIEW_COPY.SKIP_TO_CONTENT}
      </a>

      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(30,38,33,0.06)]">
        <AnnouncementBar />
        <LandingHeader
          draftQuery={activeSearchFilters.draftQuery}
          wishlistCount={wishlist.wishlistCount}
          bagCount={bag.bagCount}
          isMobileMenuOpen={mobileNav.isOpen}
          categories={NAV_CATEGORIES}
          activeCategorySlug={SHOP_PREVIEW_COPY.ACTIVE_NAV_SLUG}
          categoryLinks={SHOP_NAV_CATEGORY_LINKS}
          onDraftQueryChange={activeSearchFilters.setDraftQuery}
          onSubmitSearch={activeSearchFilters.submitSearch}
          onToggleMobileMenu={mobileNav.toggle}
          onCloseMobileMenu={mobileNav.close}
          onSelectCategory={handleNoopCategory}
        />
        <CategoryNavBar
          categories={NAV_CATEGORIES}
          activeCategorySlug={SHOP_PREVIEW_COPY.ACTIVE_NAV_SLUG}
          categoryLinks={SHOP_NAV_CATEGORY_LINKS}
          activeVariant="text"
          onSelectCategory={handleNoopCategory}
        />
      </header>

      <main
        id={SHOP_PREVIEW_IDS.MAIN_CONTENT}
        className="flex-1 pb-[72px] sm:pb-[96px] xl:pb-[120px]"
      >
        <section
          id={SHOP_PREVIEW_IDS.PROFILE_SECTION}
          className="mx-auto flex w-full max-w-[1536px] flex-col gap-[32px] px-4 pt-[20px] sm:gap-[40px] sm:px-6 sm:pt-[28px] xl:gap-[48px] xl:px-10 xl:pt-[36px] 2xl:px-0"
        >
          <div className="flex flex-col gap-[20px] sm:gap-[24px]">
            <Breadcrumb items={SHOP_BREADCRUMBS} />

            <ShopProfileHeader
              profile={SHOP_PREVIEW_PROFILE}
              followerCount={follow.followerCount}
              isFollowing={follow.isFollowing}
              onToggleFollow={follow.toggleFollow}
              onOpenMessageModal={messageModal.open}
              onOpenReviewsTab={handleOpenReviewsTab}
            />
          </div>

          <div className="flex flex-col gap-[28px] sm:gap-[35px]">
            <ShopPreviewTabs
              activeTab={tabs.activeTab}
              onSelectTab={tabs.selectTab}
            />

            <ShopTabContent
              activeTab={tabs.activeTab}
              shopFilters={shopFilters}
              likesFilters={likesFilters}
              likes={likes}
              isWishlisted={wishlist.isWishlisted}
              onToggleWishlist={wishlist.toggleWishlist}
              onAddToBag={bag.addToBag}
            />
          </div>
        </section>
      </main>

      <LandingFooter />

      <ShopMessageModal
        isOpen={messageModal.isOpen}
        draftMessage={messageModal.draftMessage}
        errorMessage={messageModal.errorMessage}
        submittedMessage={messageModal.submittedMessage}
        onDraftChange={messageModal.setDraftMessage}
        onSubmit={messageModal.submit}
        onClose={messageModal.close}
      />

      <ShopBagToast
        itemTitle={bag.lastAddedMessage}
        onDismiss={bag.dismissNotification}
      />
    </div>
  );
}
