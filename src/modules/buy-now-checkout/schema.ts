import { z } from "zod";
import { CHECKOUT_COPY, CHECKOUT_COUNTS } from "./constants";

const PHONE_ALLOWED_PATTERN = /^[+\d\s().-]+$/;
const ZIP_ALLOWED_PATTERN = /^[A-Za-z0-9\s-]+$/;

export const billingFormSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(CHECKOUT_COUNTS.MIN_NAME_LENGTH, CHECKOUT_COPY.ERR_FIRST_NAME)
    .max(CHECKOUT_COUNTS.MAX_NAME_LENGTH, CHECKOUT_COPY.ERR_FIRST_NAME),
  lastName: z
    .string()
    .trim()
    .min(CHECKOUT_COUNTS.MIN_NAME_LENGTH, CHECKOUT_COPY.ERR_LAST_NAME)
    .max(CHECKOUT_COUNTS.MAX_NAME_LENGTH, CHECKOUT_COPY.ERR_LAST_NAME),
  email: z.string().trim().email(CHECKOUT_COPY.ERR_EMAIL),
  phone: z
    .string()
    .trim()
    .min(CHECKOUT_COUNTS.MIN_PHONE_LENGTH, CHECKOUT_COPY.ERR_PHONE)
    .max(CHECKOUT_COUNTS.MAX_PHONE_LENGTH, CHECKOUT_COPY.ERR_PHONE)
    .regex(PHONE_ALLOWED_PATTERN, CHECKOUT_COPY.ERR_PHONE),
  region: z
    .string()
    .trim()
    .min(CHECKOUT_COUNTS.MIN_REQUIRED_LENGTH, CHECKOUT_COPY.ERR_REGION),
  city: z
    .string()
    .trim()
    .min(CHECKOUT_COUNTS.MIN_REQUIRED_LENGTH, CHECKOUT_COPY.ERR_CITY),
  zipCode: z
    .string()
    .trim()
    .min(CHECKOUT_COUNTS.MIN_ZIP_LENGTH, CHECKOUT_COPY.ERR_ZIP)
    .max(CHECKOUT_COUNTS.MAX_ZIP_LENGTH, CHECKOUT_COPY.ERR_ZIP)
    .regex(ZIP_ALLOWED_PATTERN, CHECKOUT_COPY.ERR_ZIP),
  address: z
    .string()
    .trim()
    .min(CHECKOUT_COUNTS.MIN_ADDRESS_LENGTH, CHECKOUT_COPY.ERR_ADDRESS)
    .max(CHECKOUT_COUNTS.MAX_ADDRESS_LENGTH, CHECKOUT_COPY.ERR_ADDRESS),
});

export const promoCodeInputSchema = z
  .string()
  .trim()
  .min(CHECKOUT_COUNTS.MIN_REQUIRED_LENGTH, CHECKOUT_COPY.PROMO_EMPTY_ERROR)
  .max(CHECKOUT_COUNTS.MAX_PROMO_LENGTH, CHECKOUT_COPY.PROMO_INVALID_ERROR);
