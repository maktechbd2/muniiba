import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import {
  DARK_FOCUS_RING_CLASSES,
  DARK_EYEBROW_CLASSES,
  JAKARTA_CLASSES,
} from "../styles";
import type { ChannelEmphasis, ContactChannel } from "../types";

const BOX_CLASSES = "flex items-start gap-[16px] rounded-[12px] bg-[#ffffff0a] p-[12px]";

const NOTE_BASE = `${JAKARTA_CLASSES} text-[13px] leading-[20px]`;

/** The action colour is lightened from Figma's #5e7563 for 4.5:1 contrast. */
const EMPHASIS_CLASSES: Record<
  ChannelEmphasis,
  { readonly value: string; readonly note: string }
> = {
  primary: {
    value:
      "mt-[2px] text-[16px] leading-[26px] font-bold wrap-break-word sm:text-[18px]",
    note: `${NOTE_BASE} mt-[2px] text-[#a8a49c]`,
  },
  address: {
    value: `${JAKARTA_CLASSES} mt-[1px] pb-[1px] text-[16px] leading-[1.375] font-semibold sm:text-[17px]`,
    note: `${NOTE_BASE} mt-[4px] flex items-center gap-[2px] font-medium text-[#8aa391]`,
  },
  schedule: {
    value: `${JAKARTA_CLASSES} mt-[2px] text-[15px] leading-[24px] font-medium`,
    note: `${NOTE_BASE} mt-[2px] font-medium text-[#bfc3c0]`,
  },
};

interface ChannelProps {
  readonly channel: ContactChannel;
}

function ChannelIcon({ channel: { icon: Icon } }: ChannelProps) {
  return (
    <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#eff1ef] text-[#5e7563] sm:size-[48px]">
      <Icon aria-hidden="true" className="size-[20px] sm:size-[22px]" />
    </span>
  );
}

function ChannelValue({
  channel,
  className,
}: ChannelProps & { readonly className: string }) {
  return (
    <span className={cn("text-white", className)}>
      {channel.lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </span>
  );
}

function ChannelText({ channel }: ChannelProps) {
  const classes = EMPHASIS_CLASSES[channel.emphasis];
  return (
    <span className="flex min-w-0 flex-1 flex-col">
      <span className={cn(DARK_EYEBROW_CLASSES, "font-semibold")}>
        {channel.label}
      </span>
      <ChannelValue channel={channel} className={classes.value} />
      <ChannelNote channel={channel} className={classes.note} />
    </span>
  );
}

function ChannelNote({
  channel,
  className,
}: ChannelProps & { readonly className: string }) {
  return (
    <span className={className}>
      {channel.note}
      {channel.isNoteAction && (
        <ArrowUpRight aria-hidden="true" className="size-[15px] shrink-0" />
      )}
    </span>
  );
}

function ChannelBox({
  href,
  children,
}: {
  readonly href?: string;
  readonly children: ReactNode;
}) {
  if (!href) return <div className={BOX_CLASSES}>{children}</div>;
  return (
    <a
      href={href}
      className={cn(
        BOX_CLASSES,
        "cursor-pointer transition-colors duration-200 hover:bg-[#ffffff14]",
        DARK_FOCUS_RING_CLASSES
      )}
    >
      {children}
    </a>
  );
}

export function ChannelItem({ channel }: ChannelProps) {
  return (
    <li>
      <ChannelBox href={channel.href}>
        <ChannelIcon channel={channel} />
        <ChannelText channel={channel} />
      </ChannelBox>
    </li>
  );
}
