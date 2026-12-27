import { z } from "zod";
import { SIGN_UP_MESSAGES, SIGN_UP_VALIDATION } from "./sign-up-constants";
import type { RegisterCredentialsPayload, SignUpFormValues } from "./sign-up-types";

export const signUpFormSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(
        SIGN_UP_VALIDATION.MIN_REQUIRED_LENGTH,
        SIGN_UP_MESSAGES.FULL_NAME_REQUIRED
      )
      .min(
        SIGN_UP_VALIDATION.MIN_FULL_NAME_LENGTH,
        SIGN_UP_MESSAGES.FULL_NAME_TOO_SHORT
      )
      .max(SIGN_UP_VALIDATION.MAX_FULL_NAME_LENGTH),
    email: z
      .string()
      .trim()
      .min(
        SIGN_UP_VALIDATION.MIN_REQUIRED_LENGTH,
        SIGN_UP_MESSAGES.EMAIL_REQUIRED
      )
      .max(SIGN_UP_VALIDATION.MAX_EMAIL_LENGTH, SIGN_UP_MESSAGES.EMAIL_INVALID)
      .email(SIGN_UP_MESSAGES.EMAIL_INVALID)
      .transform((value) => value.toLowerCase()),
    password: z
      .string()
      .min(
        SIGN_UP_VALIDATION.MIN_REQUIRED_LENGTH,
        SIGN_UP_MESSAGES.PASSWORD_REQUIRED
      )
      .min(
        SIGN_UP_VALIDATION.MIN_PASSWORD_LENGTH,
        SIGN_UP_MESSAGES.PASSWORD_TOO_SHORT
      ),
    confirmPassword: z
      .string()
      .min(
        SIGN_UP_VALIDATION.MIN_REQUIRED_LENGTH,
        SIGN_UP_MESSAGES.CONFIRM_PASSWORD_REQUIRED
      ),
    acceptTerms: z.boolean().refine((accepted) => accepted, {
      message: SIGN_UP_MESSAGES.TERMS_REQUIRED,
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: SIGN_UP_MESSAGES.PASSWORDS_DO_NOT_MATCH,
    path: ["confirmPassword"],
  });

export function toRegisterPayload(
  values: SignUpFormValues
): RegisterCredentialsPayload {
  return {
    fullName: values.fullName.trim(),
    email: values.email.trim().toLowerCase(),
    password: values.password,
  };
}

export type SignUpFormDto = z.infer<typeof signUpFormSchema>;
