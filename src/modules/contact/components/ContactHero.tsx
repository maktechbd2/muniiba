import { cn } from "@/shared/utils/cn";
import { CONTACT_COPY, CONTACT_IDS, TEXT } from "../constants";
import { CONTACT_FACTS } from "../data";
import { BODY_SIZE_CLASSES, EYEBROW_CLASSES, SERIF_CLASSES } from "../styles";
import type { ContactFact } from "../types";
import { getLineSeparator } from "../utils";

const HERO_LINES: readonly string[] = CONTACT_COPY.HERO_INTRO;

/** Radial gradients reproduce Figma's blurred glows without large filters. */
function HeroGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_640px_at_40px_60px,#f5f2e956,#f5f2e940_30%,#f5f2e914_58%,#f5f2e900_92%),radial-gradient(circle_400px_at_calc(100%-40px)_calc(50%+160px),#05966924,#05966910_50%,#05966900)]"
    />
  );
}

/** The accent is lighter than Figma's #5e7563 to reach 3:1 contrast. */
function HeroTitle() {
  return (
    <h1
      id={CONTACT_IDS.HEADLINE}
      className={cn(
        SERIF_CLASSES,
        "text-center text-[36px] leading-[1.23] text-white sm:text-[44px] lg:text-[52px] lg:leading-[64px]"
      )}
    >
      {CONTACT_COPY.HEADLINE_START}
      {TEXT.SPACE}
      <span className="text-[#708a76]">{CONTACT_COPY.HEADLINE_ACCENT}</span>
      {CONTACT_COPY.HEADLINE_END}
    </h1>
  );
}

function HeroIntro() {
  const [firstLine] = HERO_LINES;
  return (
    <p
      className={cn(
        BODY_SIZE_CLASSES,
        "max-w-[720px] text-center text-[#d2d0cd] xl:max-w-none"
      )}
    >
      {HERO_LINES.map((line) => (
        <span key={line} className="lg:block">
          {getLineSeparator(line, firstLine)}
          {line}
        </span>
      ))}
    </p>
  );
}

function HeroHeading() {
  return (
    <div className="flex flex-col items-center gap-[15px]">
      <HeroTitle />
      <HeroIntro />
    </div>
  );
}

function FactItem({ fact }: { readonly fact: ContactFact }) {
  return (
    <div className="flex min-w-0 flex-col gap-[2px]">
      <dt className={cn(EYEBROW_CLASSES, "font-bold text-[#a4a4a4]")}>
        {fact.label}
      </dt>
      <dd className="text-[15px] leading-[22px] font-semibold text-white sm:text-[17px] xl:text-[18px] xl:leading-[26px]">
        {fact.value}
      </dd>
    </div>
  );
}

function FactStrip() {
  return (
    <dl className="grid grid-cols-2 gap-[16px] rounded-[16px] bg-[#ffffff08] px-[16px] pt-[24px] pb-[16px] backdrop-blur-[12px] lg:grid-cols-4 lg:gap-[24px]">
      {CONTACT_FACTS.map((fact) => (
        <FactItem key={fact.label} fact={fact} />
      ))}
    </dl>
  );
}

function HeroContent() {
  return (
    <div className="relative mx-auto flex w-full max-w-[896px] flex-col gap-[27px]">
      <HeroHeading />
      <FactStrip />
    </div>
  );
}

/** Desktop top padding includes the empty 40px slot Figma reserves. */
export function ContactHero() {
  return (
    <section
      aria-labelledby={CONTACT_IDS.HEADLINE}
      className="relative w-full overflow-hidden bg-[#141a15] px-4 py-[56px] sm:px-6 md:py-[80px] xl:pt-[152px] xl:pb-[112px]"
      data-node-id="81:5317"
    >
      <HeroGlow />
      <HeroContent />
    </section>
  );
}
