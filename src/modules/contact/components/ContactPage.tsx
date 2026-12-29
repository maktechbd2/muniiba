import { cn } from "@/shared/utils/cn";
import { AboutSiteHeader } from "@/modules/about/components/AboutSiteHeader";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { CONTACT_COPY, CONTACT_IDS, CONTACT_ROUTES } from "../constants";
import { FOCUS_RING_CLASSES } from "../styles";
import { ContactHero } from "./ContactHero";
import { ContactSection } from "./ContactSection";

function SkipToContentLink() {
  return (
    <a
      href={CONTACT_ROUTES.MAIN_CONTENT}
      className={cn(
        "sr-only z-50 cursor-pointer rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3",
        FOCUS_RING_CLASSES
      )}
    >
      {CONTACT_COPY.SKIP_TO_CONTENT}
    </a>
  );
}

function PageContent() {
  return (
    <main
      id={CONTACT_IDS.MAIN_CONTENT}
      className="flex-1 font-[family-name:var(--font-manrope)]"
    >
      <ContactHero />
      <ContactSection />
    </main>
  );
}

export function ContactPage() {
  return (
    <div
      className="flex min-h-screen w-full flex-col bg-white text-[#1e2621]"
      data-node-id="81:5060"
    >
      <SkipToContentLink />
      <AboutSiteHeader />
      <PageContent />
      <LandingFooter />
    </div>
  );
}
