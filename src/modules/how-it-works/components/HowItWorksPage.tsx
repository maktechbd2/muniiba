import { AboutSiteHeader } from "@/modules/about/components/AboutSiteHeader";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { HOW_IT_WORKS_COPY, HOW_IT_WORKS_IDS } from "../constants";
import { BenefitsSection } from "./BenefitsSection";
import { BuyerStepsSection } from "./BuyerStepsSection";
import { HowItWorksHero } from "./HowItWorksHero";
import { SellerStepsSection } from "./SellerStepsSection";

function SkipToContentLink() {
  return (
    <a
      href={`#${HOW_IT_WORKS_IDS.MAIN_CONTENT}`}
      className="sr-only z-50 rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-2 focus:outline-offset-2 focus:outline-[#5e7563]"
    >
      {HOW_IT_WORKS_COPY.SKIP_TO_CONTENT}
    </a>
  );
}

export function HowItWorksPage() {
  return (
    <div
      className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#1e2621]"
      data-node-id="45:2329"
    >
      <SkipToContentLink />
      <AboutSiteHeader />
      <main
        id={HOW_IT_WORKS_IDS.MAIN_CONTENT}
        className="flex-1 font-[family-name:var(--font-manrope)]"
      >
        <HowItWorksHero />
        <BuyerStepsSection />
        <SellerStepsSection />
        <BenefitsSection />
      </main>
      <LandingFooter />
    </div>
  );
}
