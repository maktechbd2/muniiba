export interface PrivacyParagraphsBlock {
  readonly kind: "paragraphs";
  readonly paragraphs: readonly string[];
}

export interface PrivacySubsectionBlock {
  readonly kind: "subsection";
  readonly heading: string;
  readonly items?: readonly string[];
  readonly paragraphs?: readonly string[];
}

export interface PrivacyLabeledEntry {
  readonly label: string;
  readonly text: string;
}

export interface PrivacyLabeledBlock {
  readonly kind: "labeled";
  readonly lead: readonly string[];
  readonly entries: readonly PrivacyLabeledEntry[];
  readonly close?: string;
}

export type PrivacyBlock =
  | PrivacyParagraphsBlock
  | PrivacySubsectionBlock
  | PrivacyLabeledBlock;

export interface PrivacySectionContent {
  readonly id: string;
  readonly title: string;
  readonly dividedAfter?: boolean;
  readonly blocks: readonly PrivacyBlock[];
}
