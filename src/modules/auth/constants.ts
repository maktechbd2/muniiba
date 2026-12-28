export const AUTH_VALIDATION = {
  EMPTY_LENGTH: 0,
  MIN_REQUIRED_LENGTH: 1,
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 128,
  MAX_EMAIL_LENGTH: 254,
} as const;

export const AUTH_ROUTES = {
  HOME: "/",
  AFTER_LOGIN: "/account",
  FORGOT_PASSWORD: "/forgot-password",
  REGISTER: "/register",
} as const;

export const LOGIN_ELEMENT_IDS = {
  HEADING: "login-heading",
  EMAIL_INPUT: "login-email",
  EMAIL_ERROR: "login-email-error",
  PASSWORD_INPUT: "login-password",
  PASSWORD_ERROR: "login-password-error",
} as const;

export const AUTH_ASSETS = {
  BRAND_WORDMARK: {
    SRC: "/assets/auth/brand-logo-wordmark.svg",
    WIDTH: 177,
    HEIGHT: 33,
  },
  BRAND_RULES: {
    SRC: "/assets/auth/brand-logo-rules.svg",
    WIDTH: 190,
    HEIGHT: 1,
  },
  BRAND_TAGLINE: {
    SRC: "/assets/auth/brand-logo-tagline.svg",
    WIDTH: 159,
    HEIGHT: 8,
  },
  GOOGLE_ICON: {
    SRC: "/assets/auth/icon-google.svg",
    WIDTH: 20,
    HEIGHT: 20,
  },
  APPLE_ICON: {
    SRC: "/assets/auth/icon-apple.svg",
    WIDTH: 20,
    HEIGHT: 20,
  },
  EYE_ICON: {
    SRC: "/assets/auth/icon-eye.svg",
    WIDTH: 32,
    HEIGHT: 37,
  },
} as const;

export const LOGIN_COPY = {
  HOME_ARIA: "Labiso home",
  BACK_TO_HOME: "Back to home",
  HEADING: "Welcome Back",
  SUBTITLE: "Log in to discover and shop pre-loved modest fashion.",
  GOOGLE_CTA: "Continue with Google",
  APPLE_CTA: "Continue with Apple",
  DIVIDER_TEXT: "OR",
  EMAIL_LABEL: "Email Address",
  EMAIL_PLACEHOLDER: "you@example.com",
  PASSWORD_LABEL: "Password",
  PASSWORD_PLACEHOLDER: "Enter your password",
  FORGOT_PASSWORD: "Forgot Password?",
  SHOW_PASSWORD_LABEL: "Show password",
  HIDE_PASSWORD_LABEL: "Hide password",
  SUBMIT_CTA: "Log In",
  SUBMITTING_CTA: "Logging in...",
  NO_ACCOUNT_PROMPT: "Don’t have an account?",
  SIGN_UP: "Sign Up",
} as const;

export const LOGIN_MESSAGES = {
  EMAIL_REQUIRED: "Email address is required.",
  EMAIL_INVALID: "Please enter a valid email address.",
  PASSWORD_REQUIRED: "Password is required.",
  PASSWORD_TOO_SHORT: `Password must be at least ${AUTH_VALIDATION.MIN_PASSWORD_LENGTH} characters.`,
  PASSWORD_TOO_LONG: `Password must be at most ${AUTH_VALIDATION.MAX_PASSWORD_LENGTH} characters.`,
  SESSION_SYNC_FAILED: "Failed to establish browser session.",
  GENERIC_ERROR: "Unable to log in right now. Please try again.",
} as const;

export const SOCIAL_PROVIDERS = [
  {
    id: "google",
    label: LOGIN_COPY.GOOGLE_CTA,
    icon: AUTH_ASSETS.GOOGLE_ICON,
  },
  {
    id: "apple",
    label: LOGIN_COPY.APPLE_CTA,
    icon: AUTH_ASSETS.APPLE_ICON,
  },
] as const;

export const FRAUNCES_FONT_VARIATION_SETTINGS = '"SOFT" 0, "WONK" 1';
