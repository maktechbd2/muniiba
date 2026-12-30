/** One sentence, split where Figma breaks the line on larger screens. */
export type WrappedText = readonly string[];

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: WrappedText;
}
