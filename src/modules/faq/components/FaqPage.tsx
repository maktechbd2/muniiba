import { cn } from "@/shared/utils/cn";
import { AboutSiteHeader } from "@/modules/about/components/AboutSiteHeader";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { FAQ_COPY, FAQ_IDS, FAQ_ROUTES } from "../constants";
import { FOCUS_RING_CLASSES } from "../styles";
import { FaqContent } from "./FaqContent";

function SkipToContentLink() {
  return (
    <a
      href={FAQ_ROUTES.MAIN_CONTENT}
      className={cn(
        "sr-only z-50 cursor-pointer rounded-[6px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3",
        FOCUS_RING_CLASSES
      )}
    >
      {FAQ_COPY.SKIP_TO_CONTENT}
    </a>
  );
}

function PageContent() {
  return (
    <main
      id={FAQ_IDS.MAIN_CONTENT}
      className="flex flex-1 flex-col items-center gap-[32px] px-4 pt-[33px] pb-[64px] font-[family-name:var(--font-manrope)] sm:gap-[40px] sm:px-6 md:pb-[96px] xl:pb-[140px]"
    >
      <FaqContent />
    </main>
  );
}

export function FaqPage() {
  return (
    <div
      className="flex min-h-screen w-full flex-col bg-white text-[#1e2621]"
      data-node-id="80:4244"
    >
      <SkipToContentLink />
      <AboutSiteHeader />
      <PageContent />
      <LandingFooter />
    </div>
  );
}
