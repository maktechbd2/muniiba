export const PROFILE_SEO = {
  TITLE: "My Profile",
  DESCRIPTION: "Update your contact details, public profile and password.",
} as const;

export const PROFILE_IDS = {
  HEADING: "profile-heading",
  PERSONAL: "profile-personal-heading",
  SECURITY: "profile-security-heading",
  PREVIEW: "profile-preview-heading",
} as const;

export const PROFILE_COPY = {
  HEADING: "My Profile",
  NAV_LABEL: "My Profile",
  PERSONAL_TITLE: "Personal information",
  PERSONAL_SUBTITLE: "Update your contact details and public profile.",
  FULL_NAME: "Full name",
  EMAIL: "Email address",
  PHONE: "Phone number",
  REGISTERED: "Registration date",
  LOCATION: "Location",
  LOCATION_PLACEHOLDER: "enter your address",
  BIO: "Bio",
  BIO_PLACEHOLDER: "write your bio",
  SAVE: "Save changes",
  SAVED: "Profile updated.",
  SECURITY_TITLE: "Security settings",
  SECURITY_SUBTITLE: "Choose a strong password you don’t use elsewhere.",
  CURRENT_PASSWORD: "Current password",
  CURRENT_PLACEHOLDER: "Enter current password",
  NEW_PASSWORD: "New password",
  NEW_PLACEHOLDER: "At least 8 characters",
  CONFIRM_PASSWORD: "Confirm new password",
  CONFIRM_PLACEHOLDER: "Repeat new password",
  CHANGE_PASSWORD: "Change password",
  PASSWORD_SAVED: "Password updated.",
  PREVIEW_LABEL: "PROFILE PREVIEW",
  VERIFIED: "VERIFIED SELLER",
  RATING: "RATING",
  FOLLOWERS: "FOLLOWERS",
  LISTINGS: "LISTINGS",
  FOLLOW: "Follow",
  FOLLOWING: "Following",
  NAME_REQUIRED: "Enter your full name.",
  EMAIL_INVALID: "Enter a valid email address.",
  CURRENT_WRONG: "Current password is incorrect.",
  PASSWORD_SHORT: "New password must be at least 8 characters.",
  PASSWORD_MISMATCH: "New passwords do not match.",
} as const;

export const PROFILE_RULES = {
  MIN_PASSWORD_LENGTH: 8,
  BIO_MAX_LENGTH: 280,
  NAME_MAX_LENGTH: 80,
  EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const;

export const PROFILE_SIZES = {
  SHIELD_PX: 24,
  PIN_PX: 14,
} as const;

export const PROFILE_ASSETS = {
  SHIELD: "/assets/user-dashboard/profile-shield.svg",
  PIN: "/assets/user-dashboard/profile-pin.svg",
} as const;
