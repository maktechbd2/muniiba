import { z } from "zod";
import { CONTACT_ERRORS, CONTACT_LIMITS } from "./constants";
import { isValidPhone, sanitizeText } from "./utils";

const cleanText = z
  .string()
  .transform((value) => sanitizeText(value).trim());

function boundedText(min: number, max: number, message: string) {
  return cleanText.pipe(z.string().min(min, message).max(max, message));
}

export const contactFormSchema = z.object({
  fullName: boundedText(
    CONTACT_LIMITS.NAME_MIN,
    CONTACT_LIMITS.NAME_MAX,
    CONTACT_ERRORS.fullName
  ),
  phone: cleanText.pipe(
    z
      .string()
      .max(CONTACT_LIMITS.PHONE_MAX, CONTACT_ERRORS.phone)
      .refine(isValidPhone, CONTACT_ERRORS.phone)
  ),
  email: cleanText.pipe(
    z
      .string()
      .max(CONTACT_LIMITS.EMAIL_MAX, CONTACT_ERRORS.email)
      .pipe(z.email(CONTACT_ERRORS.email))
  ),
  subject: boundedText(
    CONTACT_LIMITS.SUBJECT_MIN,
    CONTACT_LIMITS.SUBJECT_MAX,
    CONTACT_ERRORS.subject
  ),
  message: boundedText(
    CONTACT_LIMITS.MESSAGE_MIN,
    CONTACT_LIMITS.MESSAGE_MAX,
    CONTACT_ERRORS.message
  ),
  consent: z.boolean(),
});
