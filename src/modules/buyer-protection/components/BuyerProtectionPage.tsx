import { cn } from "@/shared/utils/cn";
import { AboutSiteHeader } from "@/modules/about/components/AboutSiteHeader";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import {
  BUYER_PROTECTION_COPY,
  BUYER_PROTECTION_IDS,
  BUYER_PROTECTION_ROUTES,
} from "../constants";
import { FOCUS_RING_CLASSES } from "../styles";
import { BuyerProtectionHero } from "./BuyerProtectionHero";
import { ProtectionsSection } from "./ProtectionsSection";

function SkipToContentLink() {
  return (
    <a
      href={BUYER_PROTECTION_ROUTES.MAIN_CONTENT}
      className={cn(
        "sr-only z-50 cursor-pointer rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3",
        FOCUS_RING_CLASSES
      )}
    >
      {BUYER_PROTECTION_COPY.SKIP_TO_CONTENT}
    </a>
  );
}

export function BuyerProtectionPage() {
  return (
    <div
      className="flex min-h-screen w-full flex-col bg-white text-[#1e2621]"
      data-node-id="74:2256"
    >
      <SkipToContentLink />
      <AboutSiteHeader />
      <main
        id={BUYER_PROTECTION_IDS.MAIN_CONTENT}
        className="flex-1 font-[family-name:var(--font-manrope)]"
      >
        <BuyerProtectionHero />
        <ProtectionsSection />
      </main>
      <LandingFooter />
    </div>
  );
}
