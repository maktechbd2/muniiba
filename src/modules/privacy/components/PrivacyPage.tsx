import { cn } from "@/shared/utils/cn";
import { AboutSiteHeader } from "@/modules/about/components/AboutSiteHeader";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import {
  BACK_TO_TOP,
  PRIVACY_COPY,
  PRIVACY_IDS,
  PRIVACY_ROUTES,
} from "../constants";
import { PRIVACY_SECTIONS } from "../data";
import { FOCUS_RING_CLASSES, PAGE_CONTAINER_CLASSES } from "../styles";
import { PrivacyFooter } from "./PrivacyFooter";
import { PrivacySection } from "./PrivacySection";

function SkipToContentLink() {
  return (
    <a
      href={PRIVACY_ROUTES.MAIN_CONTENT}
      className={cn(
        "sr-only z-50 cursor-pointer rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3",
        FOCUS_RING_CLASSES
      )}
    >
      {PRIVACY_COPY.SKIP_TO_CONTENT}
    </a>
  );
}

/** Figma shows no page title, so the heading is for screen readers only. */
function PageTitle() {
  return <h1 className="sr-only">{PRIVACY_COPY.PAGE_TITLE}</h1>;
}

function PrivacySections() {
  return PRIVACY_SECTIONS.map((section, index) => (
    <PrivacySection key={section.id} section={section} index={index} />
  ));
}

function PrivacyDocument() {
  return (
    <article className={PAGE_CONTAINER_CLASSES} data-node-id="81:6634">
      <PageTitle />
      <PrivacySections />
      <PrivacyFooter />
    </article>
  );
}

function PageContent() {
  return (
    <main
      id={PRIVACY_IDS.MAIN_CONTENT}
      tabIndex={BACK_TO_TOP.FOCUS_INDEX}
      className="flex-1 pt-[8px] pb-[24px] font-[family-name:var(--font-manrope)] text-[#121212] outline-none md:pt-[24px] md:pb-[48px] xl:pt-[43px] xl:pb-[73px]"
    >
      <PrivacyDocument />
    </main>
  );
}

export function PrivacyPage() {
  return (
    <div
      className="flex min-h-screen w-full flex-col bg-white text-[#1e2621]"
      data-node-id="81:6459"
    >
      <SkipToContentLink />
      <AboutSiteHeader />
      <PageContent />
      <LandingFooter />
    </div>
  );
}
