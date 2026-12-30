import { notFound } from "next/navigation";
import { cn } from "@/shared/utils/cn";
import { SHELL_COPY } from "../constants";
import { ENTER_ANIMATION_CLASSES, FRAUNCES_CLASSES } from "../styles";
import { findComingSoonSection } from "../utils";
import { SidebarIcon } from "./SidebarIcon";

export function ComingSoonPage({ slug }: { readonly slug: string }) {
  const section = findComingSoonSection(slug);

  if (!section) {
    notFound();
  }

  return (
    <div className={ENTER_ANIMATION_CLASSES}>
      <h1
        className={cn(
          "text-[26px] text-[#121212] sm:text-[32px]",
          FRAUNCES_CLASSES
        )}
      >
        {section.label}
      </h1>
      <div className="mt-5 flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-[12px] border border-[#e2e5df] bg-white px-4 py-12 text-center sm:mt-[30px] sm:min-h-[360px]">
        <span className="flex size-14 items-center justify-center rounded-full bg-[#eff1ef] text-[#5e7563] sm:size-16">
          <SidebarIcon iconKey={section.iconKey} className="size-6 sm:size-7" />
        </span>
        <p
          className={cn(
            "text-[22px] text-[#1e2621] sm:text-[28px]",
            FRAUNCES_CLASSES
          )}
        >
          {SHELL_COPY.COMING_SOON}
        </p>
      </div>
    </div>
  );
}
