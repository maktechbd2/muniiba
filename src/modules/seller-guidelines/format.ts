import {
  FIRST_LINE_INDEX,
  STEP_NUMBER_FORMAT,
  TEXT_LINE_SEPARATOR,
} from "./constants";
import type { WrappedText } from "./types";

export function formatStepNumber(index: number): string {
  const { FIRST, DIGITS, PADDING } = STEP_NUMBER_FORMAT;
  return String(index + FIRST).padStart(DIGITS, PADDING);
}

export function getLineSeparator(index: number): string {
  return index === FIRST_LINE_INDEX ? "" : TEXT_LINE_SEPARATOR;
}

export function joinLines(lines: WrappedText): string {
  return lines.join(TEXT_LINE_SEPARATOR);
}
