"use client";

import { useCallback, useState } from "react";
import { Star, X } from "lucide-react";
import { useAbayasMobileNav } from "@/modules/abayas/hooks/useAbayasMobileNav";
import { useAbayasWishlist } from "@/modules/abayas/hooks/useAbayasWishlist";
import { formatAbayaPrice } from "@/modules/abayas/utils";
import { AnnouncementBar } from "@/modules/landing/components/AnnouncementBar";
import { CategoryNavBar } from "@/modules/landing/components/CategoryNavBar";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { LandingHeader } from "@/modules/landing/components/LandingHeader";
import {
  FRAUNCES_VARIATION_STYLE,
  LANDING_ROUTES,
} from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { Breadcrumb } from "@/shared/ui";
import { createDetailCartItem } from "../cart-item";
import {
  ABAYA_DETAILS_COPY,
  ABAYA_DETAILS_IDS,
  ABAYA_DETAILS_ROUTES,
} from "../constants";
import { ABAYA_CUSTOMER_REVIEWS } from "../data";
import { useAbayaGallery } from "../hooks/useAbayaGallery";
import { useAbayaPurchaseOptions } from "../hooks/useAbayaPurchaseOptions";
import { useAbayasDetailsBag } from "../hooks/useAbayasDetailsBag";
import { useReviewModal } from "../hooks/useReviewModal";
import { useSellerMessageModal } from "../hooks/useSellerMessageModal";
import type { AbayaDetailProduct } from "../types";
import { buildStarIndices } from "../utils";
import { AbayaGallery } from "./AbayaGallery";
import { AbayaGarmentSpecs } from "./AbayaGarmentSpecs";
import { AbayaPurchaseControls } from "./AbayaPurchaseControls";
import { AbayaRecommendationShelf } from "./AbayaRecommendationShelf";
import { AbayaReviewModal } from "./AbayaReviewModal";
import { AbayaSellerCard } from "./AbayaSellerCard";
import { SellerMessageModal } from "./SellerMessageModal";

export interface AbayasDetailsPageProps {
  readonly product: AbayaDetailProduct;
}

const DETAILS_NAV_CATEGORY_LINKS: Readonly<Record<string, string>> = {
  abayas: LANDING_ROUTES.ABAYAS,
};

function buildAbayaDetailBreadcrumbs(title: string) {
  return [
    {
      label: ABAYA_DETAILS_COPY.BREADCRUMB_HOME,
      href: ABAYA_DETAILS_ROUTES.HOME,
    },
    {
      label: ABAYA_DETAILS_COPY.BREADCRUMB_ABAYAS,
      href: ABAYA_DETAILS_ROUTES.ABAYAS,
    },
    { label: title },
  ] as const;
}

interface AbayaProductSummaryProps {
  readonly title: string;
  readonly price: number;
  readonly ratingValue: string;
  readonly ratingCountLabel: string;
  readonly starCount: number;
  readonly description: string;
  readonly isReviewsOpen: boolean;
  readonly onOpenReviews: () => void;
}

function AbayaProductSummary({
  title,
  price,
  ratingValue,
  ratingCountLabel,
  starCount,
  description,
  isReviewsOpen,
  onOpenReviews,
}: AbayaProductSummaryProps) {
  const starIndices = buildStarIndices(starCount);

  return (
    <div className="flex flex-col gap-[16px]">
      <div className="flex flex-col gap-[10px]">
        <div className="flex flex-col gap-[4px]">
          <button
            type="button"
            onClick={onOpenReviews}
            aria-haspopup="dialog"
            aria-expanded={isReviewsOpen}
            aria-label={`View customer feedback: rated ${ratingValue} out of ${starCount} ${ratingCountLabel}`}
            className="group inline-flex w-fit cursor-pointer items-center gap-[4px] rounded-[4px] py-[2px] text-left transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f3d33]"
          >
            <span className="flex items-center gap-[2px]" aria-hidden="true">
              {starIndices.map((starIndex) => (
                <Star
                  key={starIndex}
                  className="size-[12px] shrink-0 fill-[#f59e0b] text-[#f59e0b] sm:size-[13px]"
                />
              ))}
            </span>
            <span className="font-[family-name:var(--font-inter)] text-[12px] font-normal leading-[16px] group-hover:underline">
              <span className="text-[#6a7282]">{ratingValue} </span>
              <span className="text-[#191919]">{ratingCountLabel}</span>
            </span>
          </button>

          <h1
            className="font-[family-name:var(--font-fraunces)] text-[24px] font-semibold leading-[1.2] text-[#1e2621] sm:text-[26px] xl:text-[28px]"
            style={FRAUNCES_VARIATION_STYLE}
          >
            {title}
          </h1>
        </div>

        <p
          className="font-[family-name:var(--font-fraunces)] text-[26px] font-semibold leading-[1.2] text-[#27312a] sm:text-[30px] xl:text-[32px]"
          style={FRAUNCES_VARIATION_STYLE}
        >
          {formatAbayaPrice(price)}
        </p>
      </div>

      <p className="font-[family-name:var(--font-manrope)] text-[15px] font-normal leading-[24px] text-[#1c1b1b] sm:text-[16px]">
        {description}
      </p>
    </div>
  );
}

interface DetailsBagToastProps {
  readonly itemTitle: string | null;
  readonly onDismiss: () => void;
}

function DetailsBagToast({ itemTitle, onDismiss }: DetailsBagToastProps) {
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
        {ABAYA_DETAILS_COPY.BAG_TOAST_PREFIX} {itemTitle}{" "}
        {ABAYA_DETAILS_COPY.BAG_TOAST_SUFFIX}
      </span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={ABAYA_DETAILS_COPY.DISMISS_TOAST_ARIA}
        className="cursor-pointer rounded p-1 text-[#f3efe4]/80 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

export function AbayasDetailsPage({ product }: AbayasDetailsPageProps) {
  const [headerQuery, setHeaderQuery] = useState("");
  const gallery = useAbayaGallery(product.gallery);
  const purchase = useAbayaPurchaseOptions(product.colors, product.sizes);
  const wishlist = useAbayasWishlist();
  const bag = useAbayasDetailsBag();
  const mobileNav = useAbayasMobileNav();
  const messageModal = useSellerMessageModal();
  const reviewModal = useReviewModal();

  const breadcrumbItems = buildAbayaDetailBreadcrumbs(product.title);

  const handlePrimaryAddToBag = useCallback(() => {
    bag.addItemToBag(
      createDetailCartItem(product, {
        color: purchase.selectedColor,
        size: purchase.selectedSize,
        quantity: purchase.quantity,
      })
    );
  }, [
    bag,
    product,
    purchase.selectedColor,
    purchase.selectedSize,
    purchase.quantity,
  ]);

  const handlePrimaryLikeToggle = useCallback(() => {
    wishlist.toggleWishlist(product.id);
  }, [wishlist, product.id]);

  const handleNoopAction = useCallback(() => {
    // Search & category navigation are handled via links on the detail route.
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#1e2621]">
      <a
        href={`#${ABAYA_DETAILS_IDS.MAIN_CONTENT}`}
        className="sr-only z-50 rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-2 focus:outline-offset-2 focus:outline-[#5e7563]"
      >
        {ABAYA_DETAILS_COPY.SKIP_TO_CONTENT}
      </a>

      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(30,38,33,0.06)]">
        <AnnouncementBar />
        <LandingHeader
          draftQuery={headerQuery}
          wishlistCount={wishlist.wishlistCount}
          bagCount={bag.bagCount}
          isMobileMenuOpen={mobileNav.isOpen}
          categories={NAV_CATEGORIES}
          activeCategorySlug={ABAYA_DETAILS_COPY.ACTIVE_NAV_SLUG}
          categoryLinks={DETAILS_NAV_CATEGORY_LINKS}
          onDraftQueryChange={setHeaderQuery}
          onSubmitSearch={handleNoopAction}
          onToggleMobileMenu={mobileNav.toggle}
          onCloseMobileMenu={mobileNav.close}
          onSelectCategory={handleNoopAction}
        />
        <CategoryNavBar
          categories={NAV_CATEGORIES}
          activeCategorySlug={ABAYA_DETAILS_COPY.ACTIVE_NAV_SLUG}
          categoryLinks={DETAILS_NAV_CATEGORY_LINKS}
          activeVariant="text"
          onSelectCategory={handleNoopAction}
        />
      </header>

      <main
        id={ABAYA_DETAILS_IDS.MAIN_CONTENT}
        className="flex-1 pb-[64px] sm:pb-[80px] xl:pb-[96px]"
      >
        <section
          id={ABAYA_DETAILS_IDS.PRODUCT_SECTION}
          className="mx-auto w-full max-w-[1536px] px-4 pt-[20px] sm:px-6 sm:pt-[28px] xl:px-10 xl:pt-[34px] 2xl:px-0"
        >
          <Breadcrumb items={breadcrumbItems} className="mb-5 sm:mb-6" />

          <div className="grid grid-cols-1 items-start gap-[28px] lg:grid-cols-2 lg:gap-[30px] xl:grid-cols-[minmax(0,758fr)_minmax(0,748fr)]">
            <AbayaGallery
              images={product.gallery}
              activeIndex={gallery.activeIndex}
              activeImage={gallery.activeImage}
              conditionBadge={product.conditionBadge}
              onSelectImage={gallery.selectImage}
            />

            <div className="flex min-w-0 flex-col gap-[20px] lg:pt-[6px]">
              <AbayaProductSummary
                title={product.title}
                price={product.price}
                ratingValue={product.ratingValue}
                ratingCountLabel={product.ratingCountLabel}
                starCount={product.starCount}
                description={product.description}
                isReviewsOpen={reviewModal.isOpen}
                onOpenReviews={reviewModal.open}
              />

              <AbayaGarmentSpecs specifications={product.specifications} />

              <AbayaSellerCard seller={product.seller} />

              <AbayaPurchaseControls
                colors={product.colors}
                selectedColor={purchase.selectedColor}
                sizes={product.sizes}
                selectedSize={purchase.selectedSize}
                formattedQuantity={purchase.formattedQuantity}
                canDecrement={purchase.canDecrement}
                canIncrement={purchase.canIncrement}
                isLiked={wishlist.isWishlisted(product.id)}
                onSelectColor={purchase.selectColor}
                onSelectSize={purchase.selectSize}
                onDecrementQuantity={purchase.decrementQuantity}
                onIncrementQuantity={purchase.incrementQuantity}
                onAddToBag={handlePrimaryAddToBag}
                onToggleLike={handlePrimaryLikeToggle}
                onOpenMessageModal={messageModal.open}
              />
            </div>
          </div>
        </section>

        <AbayaRecommendationShelf
          id={ABAYA_DETAILS_IDS.MORE_FROM_SELLER}
          headingId={ABAYA_DETAILS_IDS.MORE_FROM_SELLER_HEADING}
          title={ABAYA_DETAILS_COPY.MORE_FROM_SELLER_HEADING}
          products={product.moreFromSeller}
          isWishlisted={wishlist.isWishlisted}
          onToggleWishlist={wishlist.toggleWishlist}
          onAddToBag={bag.addToBag}
        />

        <AbayaRecommendationShelf
          id={ABAYA_DETAILS_IDS.YOU_MIGHT_ALSO_LIKE}
          headingId={ABAYA_DETAILS_IDS.YOU_MIGHT_ALSO_LIKE_HEADING}
          title={ABAYA_DETAILS_COPY.YOU_MIGHT_ALSO_LIKE_HEADING}
          products={product.youMightAlsoLike}
          isWishlisted={wishlist.isWishlisted}
          onToggleWishlist={wishlist.toggleWishlist}
          onAddToBag={bag.addToBag}
        />
      </main>

      <LandingFooter />

      <AbayaReviewModal
        isOpen={reviewModal.isOpen}
        reviews={ABAYA_CUSTOMER_REVIEWS}
        onClose={reviewModal.close}
      />

      <SellerMessageModal
        isOpen={messageModal.isOpen}
        draftMessage={messageModal.draftMessage}
        errorMessage={messageModal.errorMessage}
        submittedMessage={messageModal.submittedMessage}
        onDraftChange={messageModal.setDraftMessage}
        onSubmit={messageModal.submit}
        onClose={messageModal.close}
      />

      <DetailsBagToast
        itemTitle={bag.lastAddedMessage}
        onDismiss={bag.dismissNotification}
      />
    </div>
  );
}
