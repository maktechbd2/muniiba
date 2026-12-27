import { z } from "zod";
import { ROLES } from "@/core/auth/rbac";
import { AUTH_VALIDATION, LOGIN_MESSAGES } from "./constants";

export const loginFormSchema = z.object({
  email: z
    .string()
    .trim()
    .min(AUTH_VALIDATION.MIN_REQUIRED_LENGTH, LOGIN_MESSAGES.EMAIL_REQUIRED)
    .max(AUTH_VALIDATION.MAX_EMAIL_LENGTH, LOGIN_MESSAGES.EMAIL_INVALID)
    .email(LOGIN_MESSAGES.EMAIL_INVALID)
    .transform((value) => value.toLowerCase()),
  password: z
    .string()
    .min(AUTH_VALIDATION.MIN_REQUIRED_LENGTH, LOGIN_MESSAGES.PASSWORD_REQUIRED)
    .min(
      AUTH_VALIDATION.MIN_PASSWORD_LENGTH,
      LOGIN_MESSAGES.PASSWORD_TOO_SHORT
    ),
});

export const loginApiResponseSchema = z.object({
  user: z.object({
    userId: z.string().min(AUTH_VALIDATION.MIN_REQUIRED_LENGTH),
    email: z.string().email(),
    name: z.string().min(AUTH_VALIDATION.MIN_REQUIRED_LENGTH),
    role: z.enum(ROLES),
  }),
});

export type LoginFormDto = z.infer<typeof loginFormSchema>;
export type LoginApiResponseDto = z.infer<typeof loginApiResponseSchema>;
