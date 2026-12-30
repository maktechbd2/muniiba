import { LockKeyhole } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { CONTACT_COPY, CONTACT_IDS } from "../constants";
import {
  BODY_SIZE_CLASSES,
  EYEBROW_CLASSES,
  FORM_INTRO_CLASSES,
  JAKARTA_CLASSES,
  PAGE_CONTAINER_CLASSES,
  SERIF_CLASSES,
} from "../styles";
import { ContactDetailsCard } from "./ContactDetailsCard";
import { ContactForm } from "./ContactForm";

function SectionHeader() {
  return (
    <div className="flex max-w-[768px] flex-col gap-[7px]">
      <h2
        id={CONTACT_IDS.HELP_HEADING}
        className={cn(
          SERIF_CLASSES,
          "text-[30px] leading-[1.23] text-[#1b1c1a] sm:text-[38px] xl:text-[48px] xl:leading-[59px]"
        )}
      >
        {CONTACT_COPY.HELP_HEADING}
      </h2>
      <p className={cn(BODY_SIZE_CLASSES, "text-[#444748]")}>
        {CONTACT_COPY.HELP_INTRO}
      </p>
    </div>
  );
}

function FormCardEyebrow() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-[8px]">
      <p className={cn(EYEBROW_CLASSES, "font-bold text-[#2f3d33]")}>
        {CONTACT_COPY.FORM_EYEBROW}
      </p>
      <p
        className={cn(
          JAKARTA_CLASSES,
          "flex items-center gap-[4px] text-[12px] leading-[16px] font-semibold text-[#444748]"
        )}
      >
        {/* The lock is bottom-heavy, so it sits 1px higher to look centred. */}
        <LockKeyhole
          aria-hidden="true"
          className="block size-[15px] shrink-0 -translate-y-px text-[#059669]"
        />
        <span className="block">{CONTACT_COPY.FORM_BADGE}</span>
      </p>
    </div>
  );
}

function FormCardHeader() {
  return (
    <div className="flex flex-col">
      <FormCardEyebrow />
      <h3
        id={CONTACT_IDS.FORM_HEADING}
        className="pt-[8px] text-[26px] leading-[1.25] font-bold tracking-[-0.025em] text-[#1b1c1a] sm:text-[32px]"
      >
        {CONTACT_COPY.FORM_HEADING}
      </h3>
      <p className={FORM_INTRO_CLASSES}>{CONTACT_COPY.FORM_INTRO}</p>
    </div>
  );
}

/** Desktop offsets place the card where Figma floats it beside the details. */
function FormCard() {
  return (
    <div className="rounded-[16px] border border-[#ececec] bg-white p-[20px] shadow-[0_1px_1px_#0000000d] sm:p-[32px] lg:border-0 xl:mt-[37px] xl:px-[48px] xl:pt-[48px] xl:pb-[36px]">
      <FormCardHeader />
      <ContactForm />
    </div>
  );
}

function ContactColumns() {
  return (
    <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-[minmax(0,617fr)_minmax(0,879fr)] lg:gap-[24px] xl:gap-[40px]">
      <ContactDetailsCard />
      <FormCard />
    </div>
  );
}

export function ContactSection() {
  return (
    <section
      aria-labelledby={CONTACT_IDS.HELP_HEADING}
      className={cn(
        PAGE_CONTAINER_CLASSES,
        "flex flex-col gap-[28px] py-[48px] md:py-[72px] xl:gap-[40px] xl:py-[90px]"
      )}
      data-node-id="81:5366"
    >
      <SectionHeader />
      <ContactColumns />
    </section>
  );
}
