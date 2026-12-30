import { Info } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { CONTACT_COPY, CONTACT_IDS } from "../constants";
import { CONTACT_CHANNELS, CONTACT_SOCIAL_LINKS } from "../data";
import {
  BODY_SIZE_CLASSES,
  DARK_FOCUS_RING_CLASSES,
  DARK_EYEBROW_CLASSES,
  JAKARTA_CLASSES,
  SERIF_CLASSES,
} from "../styles";
import type { ContactSocialLink } from "../types";
import { ChannelItem } from "./ChannelItem";

function DetailsHeader() {
  return (
    <>
      <h3
        id={CONTACT_IDS.DETAILS_HEADING}
        className={cn(
          SERIF_CLASSES,
          "text-[24px] leading-[1.25] text-white sm:text-[28px] xl:pt-[8px]"
        )}
      >
        {CONTACT_COPY.DETAILS_HEADING}
      </h3>
      <p className={cn(BODY_SIZE_CLASSES, "text-[#a8a49c]")}>
        {CONTACT_COPY.DETAILS_INTRO}
      </p>
    </>
  );
}

function ChannelList() {
  return (
    <ul className="flex flex-col gap-[16px] sm:gap-[20px]">
      {CONTACT_CHANNELS.map((channel) => (
        <ChannelItem key={channel.label} channel={channel} />
      ))}
    </ul>
  );
}

function DetailsNote() {
  return (
    <p
      className={cn(
        JAKARTA_CLASSES,
        "flex items-center gap-[10px] rounded-[12px] bg-[#202020] p-[16px] text-[13px] leading-[17.88px] text-[#c8c5be]"
      )}
    >
      <Info
        aria-hidden="true"
        className="-m-[2px] size-[20px] shrink-0 text-[#fe6510] sm:size-[22px]"
      />
      {CONTACT_COPY.NOTE}
    </p>
  );
}

function SocialLink({ link }: { readonly link: ContactSocialLink }) {
  const Icon = link.icon;
  return (
    <li>
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={link.label}
        className={cn(
          "flex size-[40px] cursor-pointer items-center justify-center rounded-full bg-[#ffffff1a] text-white transition-colors duration-200 hover:bg-[#ffffff33]",
          DARK_FOCUS_RING_CLASSES
        )}
      >
        <Icon aria-hidden="true" className="size-[18px]" />
      </a>
    </li>
  );
}

function SocialLinks() {
  return (
    <div className="flex flex-col gap-[8px]">
      <p id={CONTACT_IDS.SOCIAL_LABEL} className={cn(DARK_EYEBROW_CLASSES, "font-bold")}>
        {CONTACT_COPY.SOCIAL_LABEL}
      </p>
      <ul
        aria-labelledby={CONTACT_IDS.SOCIAL_LABEL}
        className="flex flex-wrap gap-[12px]"
      >
        {CONTACT_SOCIAL_LINKS.map((link) => (
          <SocialLink key={link.href} link={link} />
        ))}
      </ul>
    </div>
  );
}

function DetailsBody() {
  return (
    <div className="relative flex flex-col gap-[16px]">
      <DetailsHeader />
      <ChannelList />
    </div>
  );
}

function DetailsFooter() {
  return (
    <div className="relative flex flex-col gap-[24px] pt-[30px]">
      <DetailsNote />
      <SocialLinks />
    </div>
  );
}

function CornerGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[72px] right-[72px] size-0 rounded-full shadow-[0_0_64px_64px_#fe651012]"
    />
  );
}

export function ContactDetailsCard() {
  return (
    <section
      aria-labelledby={CONTACT_IDS.DETAILS_HEADING}
      className="relative overflow-hidden rounded-[16px] bg-[#141a15] p-[20px] shadow-[0_20px_25px_-5px_#0000001a,0_8px_10px_-6px_#0000001a] sm:p-[32px] xl:p-[40px]"
    >
      <CornerGlow />
      <DetailsBody />
      <DetailsFooter />
    </section>
  );
}
