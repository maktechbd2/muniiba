import { Lock, ShieldCheck } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { FEES_COPY, FEES_IDS } from "../constants";
import { PAYOUT_STAGES, PAYOUT_TRUST_NOTES } from "../data";
import { PAGE_CONTAINER_CLASSES, SECTION_HEADING_CLASSES } from "../styles";
import type { PayoutStage, TrustNote } from "../types";

function PayoutIntro() {
  return (
    <div className="flex flex-col gap-[24px] lg:flex-row lg:items-end lg:justify-between">
      <div className="flex max-w-[936px] flex-col items-start gap-[16px]">
        <p className="flex items-center gap-[8px] rounded-[2px] bg-[#d3e7da80] px-[12px] py-[4px] text-[13px] leading-[24px] tracking-[0.05em] text-[#0e1f17] uppercase sm:text-[16px]">
          <Lock aria-hidden="true" className="size-[14px]" />
          {FEES_COPY.PAYOUT_BADGE}
        </p>
        <h2
          id={FEES_IDS.PAYOUT_HEADING}
          className={SECTION_HEADING_CLASSES}
          style={FRAUNCES_VARIATION_STYLE}
        >
          {FEES_COPY.PAYOUT_HEADING_START}{" "}
          <span className="text-[#5e7563]">
            {FEES_COPY.PAYOUT_HEADING_ACCENT}
          </span>
        </h2>
        <p className="text-[16px] leading-[1.6] text-[#434844] sm:text-[18px] xl:text-[20px] xl:leading-[32px]">
          {FEES_COPY.PAYOUT_INTRO}
        </p>
      </div>
      <p className="flex items-center gap-[8px] self-start rounded-[4px] bg-[#eff1ef] px-[16px] py-[8px] text-[14px] leading-[24px] text-[#566a5a] lg:self-auto sm:text-[16px]">
        <ShieldCheck aria-hidden="true" className="size-[16px] shrink-0" />
        {FEES_COPY.ESCROW_PILL}
      </p>
    </div>
  );
}

function StageDescription({ stage }: { readonly stage: PayoutStage }) {
  if (!stage.emphasis) {
    return <>{stage.description}</>;
  }
  return (
    <>
      {stage.description}{" "}
      <span className="text-white">{stage.emphasis}</span> after tracking shows
      the package delivered if no dispute is initiated.
    </>
  );
}

function StageCard({ stage }: { readonly stage: PayoutStage }) {
  const { stage: label, title, chip, icon: Icon, highlighted } = stage;
  return (
    <li
      data-fees-card=""
      className={cn(
        "flex min-h-[260px] flex-col justify-between rounded-[8px] p-[24px] 2xl:min-h-[291px]",
        highlighted
          ? "bg-[#1f3027] text-white shadow-[0_4px_6px_-1px_#0000001a]"
          : "bg-[#f3efe4]"
      )}
    >
      <div className="flex flex-col gap-[12px]">
        <div className="flex items-center justify-between gap-[8px]">
          <p
            className={cn(
              "text-[14px] font-bold leading-[24px] tracking-[0.1em] uppercase sm:text-[16px]",
              highlighted ? "text-[#ffdcc5]" : "text-[#2f3d33]"
            )}
          >
            {label}
          </p>
          <Icon
            aria-hidden="true"
            className={cn(
              "size-[18px]",
              highlighted ? "text-[#d3e7da]" : "text-[#2f3d33]"
            )}
          />
        </div>
        <h3
          className={cn(
            "text-[20px] font-medium leading-[1.4] xl:text-[24px]",
            highlighted ? "text-white" : "text-[#0a1b13]"
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "text-[16px] leading-[1.5]",
            highlighted ? "text-[#eff1ef]" : "text-[#434844]"
          )}
        >
          <StageDescription stage={stage} />
        </p>
      </div>
      <p
        className={cn(
          "mt-[16px] self-start rounded-[2px] px-[10px] py-[4px] text-[14px] leading-[24px] sm:text-[16px]",
          highlighted
            ? "bg-white/15 text-[#d3e7da]"
            : "bg-[#5e7563] text-[#fefdfc]"
        )}
      >
        {chip}
      </p>
    </li>
  );
}

function TrustNoteCard({ note }: { readonly note: TrustNote }) {
  const { title, description, icon: Icon } = note;
  return (
    <li
      data-fees-card=""
      className="flex gap-[16px] rounded-[8px] bg-white p-[24px] shadow-[0_1px_1px_#0000000d]"
    >
      <Icon aria-hidden="true" className="mt-[4px] size-[22px] shrink-0 text-[#0a1b13]" />
      <div>
        <h3 className="text-[18px] font-medium leading-[32px] text-[#2f3d33] xl:text-[20px]">
          {title}
        </h3>
        <p className="mt-[8px] text-[16px] leading-[1.5] text-[#434844]">
          {description}
        </p>
      </div>
    </li>
  );
}

export function PayoutSection() {
  return (
    <section
      aria-labelledby={FEES_IDS.PAYOUT_HEADING}
      className={`${PAGE_CONTAINER_CLASSES} flex flex-col gap-[32px] pt-[48px] pb-[64px] md:pt-[64px] xl:gap-[48px] xl:pt-[120px] xl:pb-[104px]`}
      data-node-id="74:1853"
    >
      <PayoutIntro />
      <ol
        aria-label={FEES_COPY.STAGES_ARIA}
        className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-4 xl:gap-[24px]"
      >
        {PAYOUT_STAGES.map((stage) => (
          <StageCard key={stage.stage} stage={stage} />
        ))}
      </ol>
      <ul className="grid grid-cols-1 gap-[16px] lg:grid-cols-3 lg:gap-[24px]">
        {PAYOUT_TRUST_NOTES.map((note) => (
          <TrustNoteCard key={note.title} note={note} />
        ))}
      </ul>
    </section>
  );
}
