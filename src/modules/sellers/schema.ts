import { z } from "zod";
import { SELLERS_PAGE_COUNTS, SELLERS_PAGE_PATTERNS } from "./constants";

export const sellerSearchSchema = z.object({
  query: z.string().max(SELLERS_PAGE_COUNTS.MAX_QUERY_LENGTH),
});

export type SellerSearchInput = z.infer<typeof sellerSearchSchema>;

function stripUnsafeCharacters(rawValue: string): string {
  return rawValue
    .replace(SELLERS_PAGE_PATTERNS.HTML_TAGS, " ")
    .replace(SELLERS_PAGE_PATTERNS.CONTROL_CHARS, "");
}

function normalizeWhitespace(value: string): string {
  return value.replace(SELLERS_PAGE_PATTERNS.MULTI_WHITESPACE, " ").trim();
}

export function sanitizeSellerSearchQuery(rawInput: string): string {
  const cleaned = normalizeWhitespace(stripUnsafeCharacters(rawInput));
  return cleaned.slice(
    SELLERS_PAGE_COUNTS.SLICE_START,
    SELLERS_PAGE_COUNTS.MAX_QUERY_LENGTH
  );
}
