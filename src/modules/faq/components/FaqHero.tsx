import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { FAQ_COPY, FAQ_IDS } from "../constants";
import { SERIF_HEADING_CLASSES } from "../styles";
import { TextLines } from "./TextLines";

function HeroBadge() {
  return (
    <p className="flex items-center gap-[8px] rounded-[12px] bg-[#f6f3f2] px-[12px] py-[4px] text-[13px] leading-[24px] tracking-[0.1em] text-[#7d5637] uppercase sm:text-[16px]">
      <span
        aria-hidden="true"
        className="size-[6px] shrink-0 rounded-full bg-[#7d5637]"
      />
      {FAQ_COPY.HERO_BADGE}
    </p>
  );
}

function HeroHeading() {
  return (
    <>
      <HeroBadge />
      <h1
        id={FAQ_IDS.HEADLINE}
        className={cn(
          SERIF_HEADING_CLASSES,
          "text-[32px] text-balance sm:text-[42px] lg:text-[52px] lg:leading-[64px] lg:whitespace-nowrap"
        )}
      >
        {FAQ_COPY.HEADLINE}
      </h1>
      <p className="text-center text-[16px] leading-[1.6] text-[#434844] sm:text-[18px] lg:pb-[16px] lg:text-[20px]">
        <TextLines lines={FAQ_COPY.HERO_INTRO} />
      </p>
    </>
  );
}

/** `children` holds the search field. */
export function FaqHero({ children }: { readonly children: ReactNode }) {
  return (
    <section
      aria-labelledby={FAQ_IDS.HEADLINE}
      className="flex w-full max-w-[849px] flex-col items-center gap-[16px] sm:gap-[24px]"
      data-node-id="80:4992"
    >
      <HeroHeading />
      {children}
    </section>
  );
}
