import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { FEES_COPY, FEES_COUNTS, FEES_IDS } from "../constants";
import { EARNING_STEPS } from "../data";
import { PAGE_CONTAINER_CLASSES, SECTION_HEADING_CLASSES } from "../styles";
import type { EarningStep } from "../types";

function StepProgress({ progress }: { readonly progress: number }) {
  const width = `${(progress / FEES_COUNTS.PROGRESS_FULL) * 100}%`;
  return (
    <div
      aria-hidden="true"
      className="mt-auto h-[4px] w-full overflow-hidden rounded-[12px] bg-[#eae7e7]"
    >
      <div className="h-full bg-[#506258]" style={{ width }} />
    </div>
  );
}

function EarningStepCard({ step }: { readonly step: EarningStep }) {
  const { number, title, description, icon: Icon, progress } = step;
  return (
    <li
      data-fees-card=""
      className="flex min-h-[280px] flex-col gap-[21px] rounded-[8px] bg-[#eff1ef] p-[24px] shadow-[0_1px_1px_#0000000d] 2xl:min-h-[328px]"
    >
      <div className="flex flex-col gap-[15px]">
        <span className="flex size-[48px] items-center justify-center rounded-[12px] bg-[#eae7e7] text-[#0a1b13]">
          <Icon aria-hidden="true" className="size-[20px]" />
        </span>
        <p
          aria-hidden="true"
          className="font-[family-name:'Times_New_Roman','Liberation_Serif',serif] text-[22px] leading-none text-[#2f3d33]"
        >
          {number}
        </p>
        <h3 className="text-[20px] font-medium leading-[1.4] text-[#1c1b1b] xl:text-[24px]">
          {title}
        </h3>
        <p className="text-[16px] leading-[1.5] text-[#434844]">{description}</p>
      </div>
      <StepProgress progress={progress} />
    </li>
  );
}

export function EarningStepsSection() {
  return (
    <section
      aria-labelledby={FEES_IDS.STEPS_HEADING}
      className={`${PAGE_CONTAINER_CLASSES} flex flex-col gap-[28px] pt-[48px] pb-[24px] md:pt-[64px] md:pb-[32px] xl:gap-[36px] xl:pt-[120px] xl:pb-0`}
      data-node-id="74:1789"
    >
      <div className="flex max-w-[1155px] flex-col gap-[16px]">
        <h2
          id={FEES_IDS.STEPS_HEADING}
          className={SECTION_HEADING_CLASSES}
          style={FRAUNCES_VARIATION_STYLE}
        >
          {FEES_COPY.STEPS_HEADING}
        </h2>
        <p className="text-[16px] leading-[1.6] text-[#434844] sm:text-[18px] xl:text-[20px] xl:leading-[32px]">
          {FEES_COPY.STEPS_INTRO}
        </p>
      </div>
      <ol
        aria-label={FEES_COPY.STEPS_ARIA}
        className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-4 xl:gap-[24px]"
      >
        {EARNING_STEPS.map((step) => (
          <EarningStepCard key={step.number} step={step} />
        ))}
      </ol>
    </section>
  );
}
