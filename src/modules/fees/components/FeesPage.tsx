import { AboutSiteHeader } from "@/modules/about/components/AboutSiteHeader";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { FEES_COPY, FEES_IDS } from "../constants";
import { EarningStepsSection } from "./EarningStepsSection";
import { FeesHero } from "./FeesHero";
import { FoundingOfferSection } from "./FoundingOfferSection";
import { PayoutSection } from "./PayoutSection";
import { PricingTiersSection } from "./PricingTiersSection";

function SkipToContentLink() {
  return (
    <a
      href={`#${FEES_IDS.MAIN_CONTENT}`}
      className="sr-only z-50 rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-2 focus:outline-offset-2 focus:outline-[#5e7563]"
    >
      {FEES_COPY.SKIP_TO_CONTENT}
    </a>
  );
}

export function FeesPage() {
  return (
    <div
      className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#1e2621]"
      data-node-id="74:1064"
    >
      <SkipToContentLink />
      <AboutSiteHeader />
      <main
        id={FEES_IDS.MAIN_CONTENT}
        className="flex-1 font-[family-name:var(--font-manrope)]"
      >
        <FeesHero />
        <FoundingOfferSection />
        <PricingTiersSection />
        <EarningStepsSection />
        <PayoutSection />
      </main>
      <LandingFooter />
    </div>
  );
}
