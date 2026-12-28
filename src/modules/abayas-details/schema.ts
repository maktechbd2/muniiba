import { z } from "zod";
import { ABAYA_DETAILS_COPY, ABAYA_DETAILS_COUNTS } from "./constants";

const HTML_TAG_PATTERN = /<[^>]*>/g;
const CONTROL_CHAR_PATTERN = /[\u0000-\u001F\u007F]/g;
const MULTI_WHITESPACE_PATTERN = /\s+/g;

export function sanitizeSellerMessage(rawMessage: string): string {
  return rawMessage
    .replace(HTML_TAG_PATTERN, "")
    .replace(CONTROL_CHAR_PATTERN, "")
    .replace(MULTI_WHITESPACE_PATTERN, " ")
    .trim()
    .slice(
      ABAYA_DETAILS_COUNTS.SLICE_START,
      ABAYA_DETAILS_COUNTS.MAX_MESSAGE_LENGTH
    );
}

export const sellerMessageSchema = z.object({
  message: z
    .string()
    .min(
      ABAYA_DETAILS_COUNTS.MIN_MESSAGE_LENGTH,
      ABAYA_DETAILS_COPY.MESSAGE_MIN_ERROR
    )
    .max(
      ABAYA_DETAILS_COUNTS.MAX_MESSAGE_LENGTH,
      ABAYA_DETAILS_COPY.MESSAGE_MAX_ERROR
    ),
});
