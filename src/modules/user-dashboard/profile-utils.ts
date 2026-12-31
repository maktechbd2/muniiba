import { PROFILE_COPY, PROFILE_RULES } from "./profile-constants";
import type { ProfileFormValues } from "./profile-data";

export function getProfileInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "";
  }
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

export function validateProfileForm(values: ProfileFormValues): string | null {
  if (!values.fullName.trim()) {
    return PROFILE_COPY.NAME_REQUIRED;
  }
  if (!PROFILE_RULES.EMAIL_PATTERN.test(values.email.trim())) {
    return PROFILE_COPY.EMAIL_INVALID;
  }
  return null;
}

export interface PasswordChangeValues {
  readonly currentPassword: string;
  readonly storedPassword: string;
  readonly nextPassword: string;
  readonly confirmPassword: string;
}

export function validatePasswordChange(
  values: PasswordChangeValues
): string | null {
  if (values.currentPassword !== values.storedPassword) {
    return PROFILE_COPY.CURRENT_WRONG;
  }
  if (values.nextPassword.length < PROFILE_RULES.MIN_PASSWORD_LENGTH) {
    return PROFILE_COPY.PASSWORD_SHORT;
  }
  if (values.nextPassword !== values.confirmPassword) {
    return PROFILE_COPY.PASSWORD_MISMATCH;
  }
  return null;
}
