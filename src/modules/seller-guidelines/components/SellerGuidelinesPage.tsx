import { cn } from "@/shared/utils/cn";
import { AboutSiteHeader } from "@/modules/about/components/AboutSiteHeader";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import {
  SELLER_GUIDELINES_COPY,
  SELLER_GUIDELINES_IDS,
  SELLER_GUIDELINES_ROUTES,
} from "../constants";
import { FOCUS_RING_CLASSES } from "../styles";
import { GuidelinesSection } from "./GuidelinesSection";
import { OrdersSection } from "./OrdersSection";
import { SellerGuidelinesHero } from "./SellerGuidelinesHero";
import { StepsSection } from "./StepsSection";
import { TrustSection } from "./TrustSection";

function SkipToContentLink() {
  return (
    <a
      href={SELLER_GUIDELINES_ROUTES.MAIN_CONTENT}
      className={cn(
        "sr-only z-50 cursor-pointer rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3",
        FOCUS_RING_CLASSES
      )}
    >
      {SELLER_GUIDELINES_COPY.SKIP_TO_CONTENT}
    </a>
  );
}

function GuideSections() {
  return (
    <div className="flex flex-col gap-[56px] py-[56px] md:gap-[80px] md:py-[80px] xl:gap-[120px] xl:py-[120px]">
      <StepsSection />
      <GuidelinesSection />
      <OrdersSection />
      <TrustSection />
    </div>
  );
}

function PageContent() {
  return (
    <main
      id={SELLER_GUIDELINES_IDS.MAIN_CONTENT}
      className="flex-1 font-[family-name:var(--font-manrope)]"
    >
      <SellerGuidelinesHero />
      <GuideSections />
    </main>
  );
}

export function SellerGuidelinesPage() {
  return (
    <div
      className="flex min-h-screen w-full flex-col bg-white text-[#1e2621]"
      data-node-id="75:3242"
    >
      <SkipToContentLink />
      <AboutSiteHeader />
      <PageContent />
      <LandingFooter />
    </div>
  );
}
