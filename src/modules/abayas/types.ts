export type AbayaFilterKey =
  | "size"
  | "condition"
  | "price"
  | "sleeveLength"
  | "sheerness"
  | "length"
  | "fit"
  | "occasion"
  | "color"
  | "brand"
  | "fabric";

export type AbayaProductBadge = "New" | "Popular";

export interface AbayaFilterDefinition {
  readonly key: AbayaFilterKey;
  readonly label: string;
  readonly options: readonly string[];
}

export interface AbayaProductAttributes {
  readonly size: string;
  readonly condition: string;
  readonly priceRange: string;
  readonly sleeveLength: string;
  readonly sheerness: string;
  readonly length: string;
  readonly fit: string;
  readonly occasion: string;
  readonly color: string;
  readonly brands: readonly string[];
  readonly fabric: string;
}

export interface AbayaCatalogProduct {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly size: string;
  readonly seller: string;
  readonly price: number;
  readonly compareAtPrice?: number;
  readonly badge: AbayaProductBadge;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly attributes: AbayaProductAttributes;
}

export type AbayaFilterSelections = Partial<
  Readonly<Record<AbayaFilterKey, readonly string[]>>
>;

export interface AbayaActiveFilterChip {
  readonly filterKey: AbayaFilterKey;
  readonly value: string;
}

export interface AbayaCatalogCriteria {
  readonly query: string;
  readonly selections: AbayaFilterSelections;
  readonly minPrice?: number | null;
  readonly maxPrice?: number | null;
}
