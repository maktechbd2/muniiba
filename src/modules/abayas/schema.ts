import { z } from "zod";
import { ABAYAS_COUNTS } from "./constants";

const HTML_TAG_PATTERN = /<[^>]*>/g;
const CONTROL_CHAR_PATTERN = /[\u0000-\u001F\u007F]/g;
const MULTI_WHITESPACE_PATTERN = /\s+/g;

export function sanitizeAbayasSearchQuery(rawQuery: string): string {
  return rawQuery
    .replace(HTML_TAG_PATTERN, "")
    .replace(CONTROL_CHAR_PATTERN, "")
    .replace(MULTI_WHITESPACE_PATTERN, " ")
    .trim()
    .slice(ABAYAS_COUNTS.SLICE_START, ABAYAS_COUNTS.MAX_QUERY_LENGTH);
}

export const abayasSearchSchema = z.object({
  query: z.string().max(ABAYAS_COUNTS.MAX_QUERY_LENGTH),
});
