import {
  CONTACT_COPY,
  CONTACT_IDS,
  CONTACT_LIMITS,
  CONTACT_PATTERNS,
  CONTACT_ROUTES,
  CONTACT_STATUS,
  TEXT,
} from "./constants";
import type { ContactStatus } from "./types";

export function getSubmitLabel(status: ContactStatus): string {
  return status === CONTACT_STATUS.SENDING
    ? CONTACT_COPY.SENDING
    : CONTACT_COPY.SUBMIT;
}

export function getSuccessMessage(status: ContactStatus): string {
  return status === CONTACT_STATUS.SENT ? CONTACT_COPY.SENT : TEXT.EMPTY;
}

/** Repeats so that removing one tag cannot expose another nested one. */
function stripTags(value: string): string {
  const stripped = value.replace(CONTACT_PATTERNS.HTML_TAG, TEXT.EMPTY);
  return stripped === value ? stripped : stripTags(stripped);
}

export function sanitizeText(value: string): string {
  return stripTags(value.replace(CONTACT_PATTERNS.CONTROL_CHAR, TEXT.EMPTY));
}

export function isValidPhone(value: string): boolean {
  if (!CONTACT_PATTERNS.PHONE.test(value)) return false;
  const digits = value.replace(CONTACT_PATTERNS.NON_DIGIT, TEXT.EMPTY).length;
  return (
    digits >= CONTACT_LIMITS.PHONE_MIN_DIGITS &&
    digits <= CONTACT_LIMITS.PHONE_MAX_DIGITS
  );
}

export function toTelHref(phone: string): string {
  const dialable = phone.replace(CONTACT_PATTERNS.NON_TEL_CHAR, TEXT.EMPTY);
  return `${CONTACT_ROUTES.TEL_PREFIX}${dialable}`;
}

export function toMailtoHref(email: string): string {
  return `${CONTACT_ROUTES.MAILTO_PREFIX}${email}`;
}

export function getFieldIds(name: string) {
  const inputId = `${CONTACT_IDS.FIELD_PREFIX}-${name}`;
  return { inputId, errorId: `${inputId}-${CONTACT_IDS.ERROR_SUFFIX}` };
}

export function getFieldA11yProps(name: string, error?: string) {
  const { inputId, errorId } = getFieldIds(name);
  return {
    id: inputId,
    required: true,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
  };
}

export function getLineSeparator(line: string, firstLine?: string): string {
  return line === firstLine ? TEXT.EMPTY : TEXT.SPACE;
}
