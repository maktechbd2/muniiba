import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import { ABOUT_COPY, ABOUT_IDS } from "../constants";
import { ABOUT_STATS } from "../data";
import type { AboutStat } from "../types";

function StatItem({ value, label }: AboutStat) {
  return (
    <div className="flex flex-col-reverse not-first:border-t not-first:border-white not-first:pt-[8px]">
      <dt className="text-[16px] font-medium">{label}</dt>
      <dd className="text-[32px] font-bold sm:text-[40px]">{value}</dd>
    </div>
  );
}

function CreateStoreLink() {
  return (
    <Link
      href={LANDING_ROUTES.SELL}
      className="group flex h-[48px] w-full cursor-pointer items-center justify-between rounded-[30px] bg-[#5e7563] px-[24px] text-[16px] font-medium transition-colors duration-200 hover:bg-[#4e6353] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {ABOUT_COPY.CREATE_STORE_CTA}
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.5}
        className="size-[20px] shrink-0 transition-transform duration-200 group-hover:translate-x-1 sm:size-[24px]"
      />
    </Link>
  );
}

function InsightPanel() {
  return (
    <div className="flex flex-col justify-between gap-[24px]">
      <div className="flex flex-col gap-[4px]">
        <h2 className="text-[20px] font-medium">{ABOUT_COPY.INSIGHT_TITLE}</h2>
        <p className="text-[16px]">{ABOUT_COPY.INSIGHT_BODY}</p>
      </div>
      <CreateStoreLink />
    </div>
  );
}

/** Sits below the photo on small screens and overlaps it from `lg` up. */
export function AboutStatsCard() {
  return (
    <div
      id={ABOUT_IDS.STATS_CARD}
      className="relative mx-3 -mt-[40px] grid gap-[28px] rounded-[16px] bg-[#121212] p-[20px] font-[family-name:var(--font-inter)] leading-[1.5] text-white sm:mx-6 sm:grid-cols-2 sm:gap-[32px] sm:p-[24px] lg:absolute lg:top-0 lg:right-0 lg:mx-0 lg:mt-0 lg:w-[280px] lg:grid-cols-1 lg:gap-[28px] xl:w-[358px] xl:gap-[42px] min-[90rem]:right-[6%] 2xl:right-[187px]"
    >
      <dl className="flex flex-col gap-[16px]">
        {ABOUT_STATS.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </dl>
      <InsightPanel />
    </div>
  );
}
