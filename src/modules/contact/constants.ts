export const CONTACT_IDS = {
  MAIN_CONTENT: "contact-main-content",
  HEADLINE: "contact-headline",
  HELP_HEADING: "contact-help-heading",
  DETAILS_HEADING: "contact-details-heading",
  FORM_HEADING: "contact-form-heading",
  SOCIAL_LABEL: "contact-social-label",
  FIELD_PREFIX: "contact-field",
  ERROR_SUFFIX: "error",
} as const;

export const CONTACT_ROUTES = {
  MAIN_CONTENT: `#${CONTACT_IDS.MAIN_CONTENT}`,
  TEL_PREFIX: "tel:",
  MAILTO_PREFIX: "mailto:",
} as const;

/** Placeholder details until Labiso's real contact information is ready. */
export const CONTACT_DETAILS = {
  PHONE: "+1 (206) 555-0100",
  EMAIL: "hello@example.com",
} as const;

export const CONTACT_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 80,
  PHONE_MIN_DIGITS: 7,
  PHONE_MAX_DIGITS: 15,
  PHONE_MAX: 24,
  EMAIL_MAX: 254,
  SUBJECT_MIN: 3,
  SUBJECT_MAX: 120,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 2000,
} as const;

export const CONTACT_PATTERNS = {
  HTML_TAG: /<\/?[a-z!][^>]*>/gi,
  CONTROL_CHAR: /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,
  PHONE: /^\+?[\d\s().-]+$/,
  NON_DIGIT: /\D/g,
  NON_TEL_CHAR: /[^\d+]/g,
} as const;

export const TEXT = {
  EMPTY: "",
  SPACE: " ",
} as const;

export const CONTACT_STATUS = {
  IDLE: "idle",
  SENDING: "sending",
  SENT: "sent",
  FAILED: "failed",
} as const;

export const CONTACT_ERRORS = {
  fullName: "Please enter your full name.",
  phone: "Please enter a valid phone number.",
  email: "Please enter a valid email address.",
  subject: "Please enter a subject.",
  message: `Please write a message of ${CONTACT_LIMITS.MESSAGE_MIN} to ${CONTACT_LIMITS.MESSAGE_MAX} characters.`,
} as const;

export const CONTACT_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  HEADLINE_START: "Contact",
  HEADLINE_ACCENT: "Us",
  HEADLINE_END: ".",
  HERO_INTRO: [
    "Have questions about an order, selling your collection on Labiso, or",
    "payments and brand partnerships? We’re here to assist. Connect directly",
    "with the friendly Labiso support team.",
  ],
  HELP_HEADING: "We’re Here to Help",
  HELP_INTRO:
    "Whether you need help with an order, guidance on selling fees, payment details, or support getting your store started, reach out via your preferred channel.",
  DETAILS_HEADING: "Get in Touch Directly",
  DETAILS_INTRO:
    "Connect with our support team for help with your orders, payments, or getting your own store set up on Labiso. We’re happy to help.",
  NOTE: "Many common questions about orders, selling, and payments are already answered on our FAQ page.",
  SOCIAL_LABEL: "Connect on Official Social Hubs",
  FORM_EYEBROW: "Online Inquiry Desk",
  FORM_BADGE: "Private & Secure",
  FORM_HEADING: "Send Us a Message",
  FORM_INTRO:
    "Fill out the form below, and our team will get back to you with helpful answers and clear next steps for buying or selling on Labiso.",
  REQUIRED_MARK: "*",
  MESSAGE_LABEL: "Your Message",
  MESSAGE_PLACEHOLDER:
    "Write your inquiry here... Tell us about your order, your store, or any questions you have about Labiso.",
  CONSENT:
    "I agree to receive updates about this inquiry and news from Labiso via SMS or WhatsApp. I can opt out at any time.",
  SUBMIT: "Send Message",
  SENDING: "Sending...",
  SENT: "Thank you! Your message has been sent. We’ll get back to you soon.",
  FAILED: "We couldn’t send your message. Please try again.",
  PRIVACY: "We protect your information. No spam.",
} as const;

export const CONTACT_SEO = {
  TITLE: "Contact | Labiso",
  DESCRIPTION:
    "Get in touch with the Labiso team for help with orders, payments, and selling.",
} as const;
