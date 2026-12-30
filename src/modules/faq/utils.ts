import {
  FAQ_COPY,
  FAQ_IDS,
  FAQ_SEARCH,
  SINGLE_ITEM,
  WORD_SEPARATOR,
} from "./constants";
import type { FaqItem } from "./types";

export function limitSearchInput(value: string): string {
  return value.slice(FAQ_SEARCH.START_INDEX, FAQ_SEARCH.MAX_LENGTH);
}

function splitWords(value: string): string[] {
  return value.toLowerCase().split(FAQ_SEARCH.WHITESPACE).filter(Boolean);
}

export function normalizeSearch(value: string): string {
  return splitWords(value).join(WORD_SEPARATOR);
}

function getSearchableText({ question, answer }: FaqItem): string {
  return normalizeSearch([question, ...answer].join(WORD_SEPARATOR));
}

export function filterFaqs(
  items: readonly FaqItem[],
  query: string
): readonly FaqItem[] {
  const terms = splitWords(query);
  return items.filter((item) => {
    const text = getSearchableText(item);
    return terms.every((term) => text.includes(term));
  });
}

export function getFirstFaqId(items: readonly FaqItem[]): string | null {
  return items[FAQ_SEARCH.START_INDEX]?.id ?? null;
}

export function getNextOpenId(
  openId: string | null,
  toggledId: string
): string | null {
  return openId === toggledId ? null : toggledId;
}

export function getOpenIdAfterSearch(
  items: readonly FaqItem[],
  previousSearch: string,
  nextQuery: string,
  openId: string | null
): string | null {
  const hasChanged = normalizeSearch(nextQuery) !== previousSearch;
  return hasChanged ? getFirstFaqId(filterFaqs(items, nextQuery)) : openId;
}

export function getLineSeparator(line: string, firstLine?: string): string {
  return line === firstLine ? "" : WORD_SEPARATOR;
}

export function formatResultCount(count: number): string {
  const label =
    count === SINGLE_ITEM ? FAQ_COPY.RESULT_SINGULAR : FAQ_COPY.RESULT_PLURAL;
  return `${count}${WORD_SEPARATOR}${label}`;
}

export function getFaqElementIds(id: string) {
  const base = `${FAQ_IDS.ITEM_PREFIX}-${id}`;
  return {
    triggerId: `${base}-${FAQ_IDS.TRIGGER_SUFFIX}`,
    panelId: `${base}-${FAQ_IDS.PANEL_SUFFIX}`,
  };
}
