import { z } from "zod";
import { LANDING_SEARCH } from "./constants";

const HTML_TAG_PATTERN = /<[^>]*>/g;
const CONTROL_CHAR_PATTERN = /[\u0000-\u001F\u007F]/g;
const MULTI_WHITESPACE_PATTERN = /\s+/g;

export const landingSearchSchema = z.object({
  query: z.string().max(LANDING_SEARCH.MAX_QUERY_LENGTH),
});

export type LandingSearchInput = z.infer<typeof landingSearchSchema>;

function stripUnsafeCharacters(rawValue: string): string {
  return rawValue
    .replace(HTML_TAG_PATTERN, "")
    .replace(CONTROL_CHAR_PATTERN, "");
}

function normalizeWhitespace(value: string): string {
  return value.replace(MULTI_WHITESPACE_PATTERN, " ").trim();
}

export function sanitizeSearchQuery(rawInput: string): string {
  const cleaned = normalizeWhitespace(stripUnsafeCharacters(rawInput));
  return cleaned.slice(
    LANDING_SEARCH.SLICE_START,
    LANDING_SEARCH.MAX_QUERY_LENGTH
  );
}
