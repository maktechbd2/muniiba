export interface AboutStat {
  readonly value: string;
  readonly label: string;
}

export type AboutCollageSlot =
  | "workspace"
  | "boardroom"
  | "planning"
  | "review"
  | "celebration";

export interface AboutCollagePhoto {
  readonly slot: AboutCollageSlot;
  readonly src: string;
  readonly alt: string;
}
