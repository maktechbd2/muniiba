import { Camera, Clock4, Earth, Mail, MapPin, Phone, Shapes, User } from "lucide-react";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import { CONTACT_DETAILS, CONTACT_LIMITS, TEXT } from "./constants";
import type {
  ContactChannel,
  ContactFact,
  ContactFieldConfig,
  ContactFormValues,
  ContactSocialLink,
} from "./types";
import { toMailtoHref, toTelHref } from "./utils";

export const CONTACT_FACTS: readonly ContactFact[] = [
  { label: "Hotline", value: CONTACT_DETAILS.PHONE },
  { label: "Support Hours", value: "Mon – Fri, 9am – 6pm" },
  { label: "Support Team", value: "Available Online" },
  { label: "Based In", value: "Seattle, USA" },
];

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    label: "Official Phone Number",
    lines: [CONTACT_DETAILS.PHONE],
    note: "Direct line for buyers and sellers",
    icon: Phone,
    emphasis: "primary",
    href: toTelHref(CONTACT_DETAILS.PHONE),
  },
  {
    label: "Official Email Address",
    lines: [CONTACT_DETAILS.EMAIL],
    note: "For orders, payments, and seller questions",
    icon: Mail,
    emphasis: "primary",
    href: toMailtoHref(CONTACT_DETAILS.EMAIL),
  },
  {
    label: "Our Location",
    lines: ["Seattle, Washington,", "United States"],
    note: "Meet Our Independent Sellers",
    icon: MapPin,
    emphasis: "address",
    href: LANDING_ROUTES.SELLERS,
    isNoteAction: true,
  },
  {
    label: "Support Hours",
    lines: ["Monday – Friday: 9:00 AM – 6:00 PM"],
    note: "Saturday & Sunday: Closed",
    icon: Clock4,
    emphasis: "schedule",
  },
];

export const CONTACT_SOCIAL_LINKS: readonly ContactSocialLink[] = [
  {
    label: "Find Labiso on Facebook",
    href: "https://facebook.com",
    icon: Earth,
  },
  {
    label: "Find Labiso on Instagram",
    href: "https://instagram.com",
    icon: Camera,
  },
];

export const CONTACT_FIELDS: readonly ContactFieldConfig[] = [
  {
    name: "fullName",
    label: "Full Name",
    placeholder: "e.g. Amina Hassan",
    type: "text",
    autoComplete: "name",
    maxLength: CONTACT_LIMITS.NAME_MAX,
    icon: User,
  },
  {
    name: "phone",
    label: "Phone Number",
    placeholder: "+1 XXX XXX XXXX",
    type: "tel",
    autoComplete: "tel",
    maxLength: CONTACT_LIMITS.PHONE_MAX,
    icon: Phone,
  },
  {
    name: "email",
    label: "Email Address",
    placeholder: "name@example.com",
    type: "email",
    autoComplete: "email",
    maxLength: CONTACT_LIMITS.EMAIL_MAX,
    icon: Mail,
  },
  {
    name: "subject",
    label: "Inquiry Subject",
    placeholder: "Write Subject",
    type: "text",
    autoComplete: "off",
    maxLength: CONTACT_LIMITS.SUBJECT_MAX,
    icon: Shapes,
  },
];

export const EMPTY_CONTACT_FORM: ContactFormValues = {
  fullName: TEXT.EMPTY,
  phone: TEXT.EMPTY,
  email: TEXT.EMPTY,
  subject: TEXT.EMPTY,
  message: TEXT.EMPTY,
  consent: false,
};
