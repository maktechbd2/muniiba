import { ArrowRight, Sparkles } from "lucide-react";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { FEES_COPY, FEES_IDS, FEES_ROUTES } from "../constants";
import { OFFER_PERKS } from "../data";
import { PAGE_CONTAINER_CLASSES } from "../styles";
import { FeesLink } from "./FeesLink";

function OfferCopy() {
  return (
    <div className="flex flex-col items-start gap-[23px]">
      <p className="flex items-center gap-[8px] rounded-[12px] bg-[#ffdcc533] px-[14px] py-[4px] text-[13px] leading-[24px] text-[#fefdfc] uppercase sm:text-[16px]">
        <Sparkles aria-hidden="true" className="size-[12px]" />
        {FEES_COPY.OFFER_BADGE}
      </p>
      <h2
        id={FEES_IDS.FOUNDING_OFFER}
        className="font-[family-name:var(--font-fraunces)] text-[30px] font-semibold leading-[1.23] text-white sm:text-[40px] xl:text-[48px]"
        style={FRAUNCES_VARIATION_STYLE}
      >
        {FEES_COPY.OFFER_HEADING_START}{" "}
        <br className="hidden sm:block" />
        {FEES_COPY.OFFER_HEADING_END}
      </h2>
      <p className="text-[16px] leading-[1.6] text-[#b5c0b7] xl:text-[20px] xl:leading-[32px]">
        {FEES_COPY.OFFER_BODY}
      </p>
      <div className="flex flex-wrap items-center gap-[16px]">
        <FeesLink
          href={FEES_ROUTES.SELL}
          className="rounded-[8px] bg-[#5e7563] px-[32px] py-[14px] text-[#fefdfc] shadow-[0_4px_6px_-1px_#0000001a] hover:bg-[#4e6353]"
        >
          {FEES_COPY.FOUNDING_CTA}
          <ArrowRight aria-hidden="true" className="size-[12px]" />
        </FeesLink>
        <p className="text-[16px] leading-[24px] tracking-[0.025em] text-[#cdd4cf]">
          {FEES_COPY.OFFER_COHORT}
        </p>
      </div>
      <p className="text-[13px] leading-[20px] text-[#eaeceb]">
        {FEES_COPY.OFFER_NOTE}
      </p>
    </div>
  );
}

function OfferHighlights() {
  return (
    <div className="flex flex-col gap-[16px]">
      <div className="rounded-[8px] bg-white/10 p-[20px] backdrop-blur-[4px] sm:p-[24px]">
        <p className="flex flex-wrap items-baseline gap-[12px]">
          <span
            className="font-[family-name:var(--font-fraunces)] text-[40px] font-semibold leading-none text-[#f3efe4] sm:text-[52px]"
            style={FRAUNCES_VARIATION_STYLE}
          >
            {FEES_COPY.OFFER_RATE}
          </span>
          <span className="text-[16px] font-medium leading-[1.5] text-white">
            {FEES_COPY.OFFER_RATE_LABEL}
          </span>
        </p>
        <p className="mt-[12px] text-[13px] leading-[20px] text-[#eff1ef]">
          {FEES_COPY.OFFER_RATE_BODY}
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
        {OFFER_PERKS.map(({ title, description, icon: Icon }) => (
          <li
            key={title}
            className="flex flex-col gap-[6px] rounded-[4px] bg-white/5 p-[16px]"
          >
            <Icon aria-hidden="true" className="size-[20px] text-[#d3e7da]" />
            <p className="pt-[6px] text-[16px] font-semibold leading-[24px] text-white">
              {title}
            </p>
            <p className="text-[13px] leading-[20px] text-[#fefdfc]">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FoundingOfferSection() {
  return (
    <section
      aria-labelledby={FEES_IDS.FOUNDING_OFFER}
      className="w-full scroll-mt-[210px] bg-[#f3efe4] py-[48px] md:py-[72px] xl:py-[96px]"
      data-node-id="74:1611"
    >
      <div className={PAGE_CONTAINER_CLASSES}>
        <div className="relative overflow-hidden rounded-[16px] bg-[#212b24] p-[24px] shadow-[0_25px_50px_-12px_#00000040] sm:p-[40px] xl:p-[64px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[80px] -left-[80px] h-[358px] w-[384px] rounded-[12px] bg-[#7d563733] blur-[64px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[80px] -right-[80px] size-[384px] rounded-[12px] bg-[#50625833] blur-[64px]"
          />
          <div className="relative grid grid-cols-1 gap-[32px] lg:grid-cols-[minmax(0,805fr)_minmax(0,563fr)] lg:items-center lg:gap-[40px] xl:min-h-[481px]">
            <OfferCopy />
            <OfferHighlights />
          </div>
        </div>
      </div>
    </section>
  );
}
