"use client";

import { useCallback, useMemo, useState } from "react";
import { useAbayasMobileNav } from "@/modules/abayas/hooks/useAbayasMobileNav";
import { useAbayasWishlist } from "@/modules/abayas/hooks/useAbayasWishlist";
import { useCartBag } from "@/modules/cart/hooks/useCartBag";
import { AnnouncementBar } from "@/modules/landing/components/AnnouncementBar";
import { CategoryNavBar } from "@/modules/landing/components/CategoryNavBar";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { LandingHeader } from "@/modules/landing/components/LandingHeader";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { Breadcrumb } from "@/shared/ui";
import {
  CHECKOUT_COPY,
  CHECKOUT_IDS,
  CHECKOUT_PRICING,
  CHECKOUT_ROUTES,
} from "../constants";
import { DEFAULT_CHECKOUT_ITEMS } from "../data";
import { useBillingForm } from "../hooks/useBillingForm";
import { useCheckoutOrder } from "../hooks/useCheckoutOrder";
import { useCheckoutPromo } from "../hooks/useCheckoutPromo";
import type { BillingFormValues } from "../types";
import { calculateOrderTotals } from "../utils";
import { BillingInformationForm } from "./BillingInformationForm";
import { OrderConfirmationDialog } from "./OrderConfirmationDialog";
import { OrderSummaryCard } from "./OrderSummaryCard";

const CHECKOUT_NAV_CATEGORY_LINKS: Readonly<Record<string, string>> = {
  abayas: LANDING_ROUTES.ABAYAS,
};

const CHECKOUT_BREADCRUMBS = [
  {
    label: CHECKOUT_COPY.BREADCRUMB_HOME,
    href: CHECKOUT_ROUTES.HOME,
  },
  {
    label: CHECKOUT_COPY.BREADCRUMB_ABAYAS,
    href: CHECKOUT_ROUTES.ABAYAS,
  },
  { label: CHECKOUT_COPY.BREADCRUMB_CHECKOUT },
] as const;

export function BuyNowCheckoutPage() {
  const [headerQuery, setHeaderQuery] = useState("");
  const mobileNav = useAbayasMobileNav();
  const wishlist = useAbayasWishlist();
  const { bagCount } = useCartBag();
  const promo = useCheckoutPromo();
  const order = useCheckoutOrder();

  const totals = useMemo(
    () =>
      calculateOrderTotals(
        CHECKOUT_PRICING.DEFAULT_SUBTOTAL,
        CHECKOUT_PRICING.DEFAULT_SHIPPING,
        CHECKOUT_PRICING.DEFAULT_TAX_AND_FEES,
        promo.appliedPromo
      ),
    [promo.appliedPromo]
  );

  const handleValidBillingSubmit = useCallback(
    (values: BillingFormValues) => {
      order.confirmOrder(values, totals.total);
    },
    [order, totals.total]
  );

  const billingForm = useBillingForm(handleValidBillingSubmit);

  const handleNoopNavAction = useCallback(() => {
    // Category links route directly to catalog pages.
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#1e2621]">
      <a
        href={`#${CHECKOUT_IDS.MAIN_CONTENT}`}
        className="sr-only z-50 rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-2 focus:outline-offset-2 focus:outline-[#5e7563]"
      >
        {CHECKOUT_COPY.SKIP_TO_CONTENT}
      </a>

      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(30,38,33,0.06)]">
        <AnnouncementBar />
        <LandingHeader
          draftQuery={headerQuery}
          wishlistCount={wishlist.wishlistCount}
          bagCount={bagCount}
          isMobileMenuOpen={mobileNav.isOpen}
          categories={NAV_CATEGORIES}
          activeCategorySlug={CHECKOUT_COPY.ACTIVE_NAV_SLUG}
          categoryLinks={CHECKOUT_NAV_CATEGORY_LINKS}
          onDraftQueryChange={setHeaderQuery}
          onSubmitSearch={handleNoopNavAction}
          onToggleMobileMenu={mobileNav.toggle}
          onCloseMobileMenu={mobileNav.close}
          onSelectCategory={handleNoopNavAction}
        />
        <CategoryNavBar
          categories={NAV_CATEGORIES}
          activeCategorySlug={CHECKOUT_COPY.ACTIVE_NAV_SLUG}
          categoryLinks={CHECKOUT_NAV_CATEGORY_LINKS}
          activeVariant="text"
          onSelectCategory={handleNoopNavAction}
        />
      </header>

      <main
        id={CHECKOUT_IDS.MAIN_CONTENT}
        className="flex-1 pb-[72px] sm:pb-[96px] xl:pb-[120px]"
      >
        <section className="mx-auto flex w-full max-w-[1536px] flex-col gap-[24px] px-4 pt-[20px] sm:gap-[32px] sm:px-6 sm:pt-[28px] xl:px-10 xl:pt-[40px] 2xl:px-0">
          <Breadcrumb items={CHECKOUT_BREADCRUMBS} />

          <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-[minmax(0,1012fr)_minmax(0,484fr)] xl:gap-[40px]">
            <BillingInformationForm
              values={billingForm.values}
              errors={billingForm.errors}
              availableCities={billingForm.availableCities}
              onFieldChange={billingForm.updateField}
              onSubmit={billingForm.submit}
            />

            <OrderSummaryCard
              items={DEFAULT_CHECKOUT_ITEMS}
              totals={totals}
              promoDraft={promo.draftCode}
              appliedPromo={promo.appliedPromo}
              promoError={promo.errorMessage}
              onPromoDraftChange={promo.setDraftCode}
              onApplyPromo={promo.applyPromo}
              onRemovePromo={promo.removePromo}
            />
          </div>
        </section>
      </main>

      <LandingFooter />

      <OrderConfirmationDialog
        order={order.confirmedOrder}
        onClose={order.closeConfirmation}
      />
    </div>
  );
}
