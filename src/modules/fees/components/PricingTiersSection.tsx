import { CircleCheck, Info } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { FEES_COPY, FEES_IDS } from "../constants";
import { PRICING_TIERS } from "../data";
import { PAGE_CONTAINER_CLASSES, SECTION_HEADING_CLASSES } from "../styles";
import type { PricingTier } from "../types";
import { FeesLink } from "./FeesLink";

const PERIOD_CLASSES = {
  bronze: "text-[#7d5637]",
  ink: "text-[#1c1b1b]",
} as const;

function TierCard({ tier }: { readonly tier: PricingTier }) {
  const featured = tier.tone === "featured";
  return (
    <li
      data-fees-card=""
      className={cn(
        "flex flex-col justify-between rounded-[16px] p-[24px] sm:p-[32px] 2xl:min-h-[530px]",
        featured
          ? "bg-white shadow-[0_20px_25px_-5px_#0000001a,0_8px_10px_-6px_#0000001a]"
          : "bg-[#f7f4ed] shadow-[0_1px_1px_#0000000d]"
      )}
    >
      <div className="flex flex-col gap-[24px]">
        <div className="flex flex-wrap items-center justify-between gap-[8px]">
          <p
            className={cn(
              "rounded-[2px] px-[12px] py-[4px] text-[13px] font-semibold leading-[24px] tracking-[0.05em] uppercase sm:text-[16px]",
              featured
                ? "bg-[#eff1ef] text-[#5e7563]"
                : "bg-[#eae7e7] text-[#434844]"
            )}
          >
            {tier.badge}
          </p>
          <p
            className={cn(
              "text-[14px] leading-[24px] sm:text-[16px]",
              featured ? "font-medium text-[#1e2621]" : "text-[#434844]"
            )}
          >
            {tier.meta}
          </p>
        </div>
        <div>
          <p className="flex flex-wrap items-baseline gap-[8px]">
            <span
              className="font-[family-name:var(--font-fraunces)] text-[36px] font-semibold leading-none text-[#0a1b13] sm:text-[44px]"
              style={FRAUNCES_VARIATION_STYLE}
            >
              {tier.rate}
            </span>
            <span className="text-[16px] leading-none text-[#434844]">
              {tier.rateNote}
            </span>
          </p>
          <p
            className={cn(
              "mt-[4px] text-[16px] font-medium leading-[1.5]",
              PERIOD_CLASSES[tier.periodTone]
            )}
          >
            {tier.period}
          </p>
        </div>
        <p className="text-[15px] leading-[24px] text-[#434844]">{tier.summary}</p>
        <ul className="flex flex-col gap-[12px] pt-[16px]">
          {tier.features.map((feature) => (
            <li key={feature} className="flex items-start gap-[12px]">
              <CircleCheck
                aria-hidden="true"
                className="mt-[1px] size-[17px] shrink-0 text-[#506258]"
              />
              <span className="text-[14px] leading-[19px] text-[#1c1b1b]">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <FeesLink
        href={tier.href}
        className={cn(
          "mt-[32px] w-full rounded-[2px] py-[12px] font-normal",
          featured
            ? "bg-[#5e7563] text-white shadow-[0_1px_1px_#0000000d] hover:bg-[#4e6353]"
            : "bg-[#e5e2e1] text-[#1c1b1b] hover:bg-[#d9d5d3]"
        )}
      >
        {tier.cta}
      </FeesLink>
    </li>
  );
}

function CommissionNotice() {
  return (
    <aside className="flex gap-[16px] rounded-[8px] bg-[#eae7e799] p-[20px]">
      <Info
        aria-hidden="true"
        className="mt-[2px] size-[20px] shrink-0 text-[#7d5637]"
      />
      <div>
        <p className="text-[16px] font-semibold leading-[24px] text-[#1c1b1b]">
          {FEES_COPY.NOTICE_TITLE}
        </p>
        <p className="mt-[3px] text-[13px] leading-[21px] text-[#434844]">
          {FEES_COPY.NOTICE_BODY}
        </p>
      </div>
    </aside>
  );
}

export function PricingTiersSection() {
  return (
    <section
      aria-labelledby={FEES_IDS.TIERS_HEADING}
      className={`${PAGE_CONTAINER_CLASSES} flex flex-col items-center gap-[32px] pt-[56px] pb-[28px] md:pt-[72px] md:pb-[36px] xl:gap-[48px] xl:pt-[120px] xl:pb-0`}
      data-node-id="74:1667"
    >
      <div className="flex max-w-[744px] flex-col items-center gap-[16px] text-center">
        <h2
          id={FEES_IDS.TIERS_HEADING}
          className={SECTION_HEADING_CLASSES}
          style={FRAUNCES_VARIATION_STYLE}
        >
          {FEES_COPY.TIERS_HEADING_START}{" "}
          <br className="hidden xl:block" />
          {FEES_COPY.TIERS_HEADING_END}
        </h2>
        <p className="text-[16px] leading-[1.6] text-[#434844] sm:text-[18px] xl:text-[20px] xl:leading-[32px]">
          {FEES_COPY.TIERS_INTRO}
        </p>
      </div>
      <ul
        aria-label={FEES_COPY.TIERS_ARIA}
        className="grid w-full grid-cols-1 gap-[16px] lg:grid-cols-3 lg:gap-[24px] 2xl:gap-[32px]"
      >
        {PRICING_TIERS.map((tier) => (
          <TierCard key={tier.badge} tier={tier} />
        ))}
      </ul>
      <CommissionNotice />
    </section>
  );
}
