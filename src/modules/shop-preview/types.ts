import type { AbayaCatalogProduct } from "@/modules/abayas/types";

export type ShopPreviewTab = "shop" | "likes" | "reviews";

export type ShopPreviewFilterKey =
  | "category"
  | "brand"
  | "price"
  | "size"
  | "color"
  | "condition";

export interface ShopPreviewProfile {
  readonly name: string;
  readonly avatarSrc: string;
  readonly avatarAlt: string;
  readonly starCount: number;
  readonly reviewsCountLabel: string;
  readonly soldLabel: string;
  readonly location: string;
  readonly initialFollowers: number;
  readonly followingLabel: string;
  readonly bio: string;
}

export interface ShopPreviewFilterDefinition {
  readonly key: ShopPreviewFilterKey;
  readonly label: string;
  readonly options: readonly string[];
}

export type ShopPreviewFilterSelections = Readonly<
  Record<ShopPreviewFilterKey, readonly string[]>
>;

export interface ShopPreviewActiveChip {
  readonly filterKey: ShopPreviewFilterKey;
  readonly value: string;
}

export interface ShopPreviewProduct extends AbayaCatalogProduct {
  readonly shopCategory: string;
}
