import { AUTH_VALIDATION } from "./constants";

export const SIGN_UP_VALIDATION = {
  MIN_REQUIRED_LENGTH: AUTH_VALIDATION.MIN_REQUIRED_LENGTH,
  MIN_FULL_NAME_LENGTH: 2,
  MAX_FULL_NAME_LENGTH: 120,
  MIN_PASSWORD_LENGTH: AUTH_VALIDATION.MIN_PASSWORD_LENGTH,
  MAX_PASSWORD_LENGTH: AUTH_VALIDATION.MAX_PASSWORD_LENGTH,
  MAX_EMAIL_LENGTH: AUTH_VALIDATION.MAX_EMAIL_LENGTH,
} as const;

export const SIGN_UP_PATTERNS = {
  HTML_TAGS: /<[^>]*>/g,
  CONTROL_CHARS: /[\u0000-\u001F\u007F]/g,
  MULTIPLE_SPACES: /\s+/g,
  SAFE_INTERNAL_PATH_PREFIX: "/",
  PROTOCOL_RELATIVE_PREFIX: "//",
} as const;

export const SIGN_UP_ROUTES = {
  AFTER_SIGN_UP: "/account",
  LOGIN: "/login",
  TERMS: "/terms",
  PRIVACY: "/privacy",
} as const;

export const SIGN_UP_ELEMENT_IDS = {
  HEADING: "sign-up-heading",
  FULL_NAME_INPUT: "sign-up-full-name",
  FULL_NAME_ERROR: "sign-up-full-name-error",
  EMAIL_INPUT: "sign-up-email",
  EMAIL_ERROR: "sign-up-email-error",
  PASSWORD_INPUT: "sign-up-password",
  PASSWORD_ERROR: "sign-up-password-error",
  CONFIRM_PASSWORD_INPUT: "sign-up-confirm-password",
  CONFIRM_PASSWORD_ERROR: "sign-up-confirm-password-error",
  ACCEPT_TERMS_INPUT: "sign-up-accept-terms",
  ACCEPT_TERMS_ERROR: "sign-up-accept-terms-error",
} as const;

export const SIGN_UP_COPY = {
  HEADING: "Welcome Back",
  SUBTITLE: "Log in to discover and shop pre-loved modest fashion.",
  FULL_NAME_LABEL: "Full Name",
  FULL_NAME_PLACEHOLDER: "Amina Al-Mansoor",
  EMAIL_LABEL: "Email Address",
  EMAIL_PLACEHOLDER: "amina@example.com",
  PASSWORD_LABEL: "Password",
  PASSWORD_PLACEHOLDER: "Minimum 8 characters",
  CONFIRM_PASSWORD_LABEL: "Confirm Password",
  CONFIRM_PASSWORD_PLACEHOLDER: "Re-enter your password",
  SHOW_PASSWORD_LABEL: "Show password",
  HIDE_PASSWORD_LABEL: "Hide password",
  SHOW_CONFIRM_PASSWORD_LABEL: "Show confirm password",
  HIDE_CONFIRM_PASSWORD_LABEL: "Hide confirm password",
  TERMS_PREFIX: "I agree to the ",
  TERMS_LINK: "Terms & Conditions",
  TERMS_CONNECTOR: " and ",
  PRIVACY_LINK: "Privacy Policy",
  TERMS_SUFFIX: ".",
  SUBMIT_CTA: "Create Account",
  SUBMITTING_CTA: "Creating account...",
  HAVE_ACCOUNT_PROMPT: "Already have an account?",
  LOG_IN_LINK: "Log In",
} as const;

export const SIGN_UP_MESSAGES = {
  FULL_NAME_REQUIRED: "Full name is required.",
  FULL_NAME_TOO_SHORT: `Full name must be at least ${SIGN_UP_VALIDATION.MIN_FULL_NAME_LENGTH} characters.`,
  FULL_NAME_TOO_LONG: `Full name must be at most ${SIGN_UP_VALIDATION.MAX_FULL_NAME_LENGTH} characters.`,
  EMAIL_REQUIRED: "Email address is required.",
  EMAIL_INVALID: "Please enter a valid email address.",
  PASSWORD_REQUIRED: "Password is required.",
  PASSWORD_TOO_SHORT: `Password must be at least ${SIGN_UP_VALIDATION.MIN_PASSWORD_LENGTH} characters.`,
  PASSWORD_TOO_LONG: `Password must be at most ${SIGN_UP_VALIDATION.MAX_PASSWORD_LENGTH} characters.`,
  CONFIRM_PASSWORD_REQUIRED: "Please confirm your password.",
  PASSWORDS_DO_NOT_MATCH: "Passwords do not match.",
  TERMS_REQUIRED: "You must agree to the Terms & Conditions and Privacy Policy.",
  SESSION_SYNC_FAILED: "Failed to establish browser session.",
  GENERIC_ERROR: "Unable to create your account right now. Please try again.",
} as const;
