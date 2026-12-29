import type { LucideIcon } from "lucide-react";
import type { CONTACT_STATUS } from "./constants";

export interface ContactFact {
  readonly label: string;
  readonly value: string;
}

export type ChannelEmphasis = "primary" | "address" | "schedule";

export interface ContactChannel {
  readonly label: string;
  readonly lines: readonly string[];
  readonly note: string;
  readonly icon: LucideIcon;
  readonly emphasis: ChannelEmphasis;
  readonly href?: string;
  /** Shows the note as an onward link with an arrow. */
  readonly isNoteAction?: boolean;
}

export interface ContactSocialLink {
  readonly label: string;
  readonly href: string;
  readonly icon: LucideIcon;
}

export type ContactStatus =
  (typeof CONTACT_STATUS)[keyof typeof CONTACT_STATUS];

export type ContactTextField =
  | "fullName"
  | "phone"
  | "email"
  | "subject"
  | "message";

export type ContactFormValues = Record<ContactTextField, string> & {
  consent: boolean;
};

export interface ContactFieldConfig {
  readonly name: Exclude<ContactTextField, "message">;
  readonly label: string;
  readonly placeholder: string;
  readonly type: "text" | "tel" | "email";
  readonly autoComplete: string;
  readonly maxLength: number;
  readonly icon: LucideIcon;
}

export type SendContactMessage = (values: ContactFormValues) => Promise<void>;
