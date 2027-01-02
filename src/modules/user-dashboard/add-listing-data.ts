import {
  getCategoryFilterKeys,
  listingCategoryToSlug,
  STOREFRONT_COLOR_OPTIONS,
  STOREFRONT_FABRIC_OPTIONS,
  STOREFRONT_FIT_OPTIONS,
  STOREFRONT_LENGTH_OPTIONS,
  STOREFRONT_OCCASION_OPTIONS,
  STOREFRONT_SHEERNESS_OPTIONS,
  STOREFRONT_SIZE_OPTIONS,
  STOREFRONT_SLEEVE_LENGTH_OPTIONS,
} from "@/modules/abayas/storefront-filter-options";
import { LISTING_CONDITION_LABELS } from "./constants";
import {
  type AttributeField,
  type CommissionTier,
  type DraftOption,
  type ListingAttributes,
  type ListingDraft,
} from "./types";
import type { AbayaFilterKey } from "@/modules/abayas/types";

export const PHOTO_TIPS: readonly string[] = [
  "Use good lighting",
  "Choose a plain background",
  "Include a front view",
  "Include a back view",
  "Show the product label",
  "Show fabric details",
  "Clearly show any flaws",
];

export const LISTING_CATEGORIES: readonly string[] = [
  "Abayas",
  "Dresses",
  "Jilbabs",
  "Diracs",
  "Hijabs",
  "Tops",
  "Skirts",
  "Trousers",
  "Workwear",
  "Activewear",
  "Swimwear",
  "Occasion Wear",
  "Outerwear",
  "Accessories",
];

export const DEMO_COMMISSION_TIER: CommissionTier = {
  name: "Founding seller",
  percent: 0,
};

function toDraftOptions(values: readonly string[]): readonly DraftOption[] {
  return values.map((value) => ({ value, label: value }));
}

function selectField(
  field: keyof ListingAttributes,
  label: string,
  values: readonly string[],
  placeholder = label
): AttributeField {
  return {
    field,
    label,
    placeholder,
    options: toDraftOptions(values),
  };
}

const LISTING_CONDITION_OPTION_VALUES = [
  "brandNew",
  "likeNew",
  "usedGood",
  "usedFair",
] as const;

const CONDITION_OPTIONS: readonly DraftOption[] =
  LISTING_CONDITION_OPTION_VALUES.map((value) => ({
    value,
    label: LISTING_CONDITION_LABELS[value],
  }));

export const ATTRIBUTE_FIELDS: readonly AttributeField[] = [
  {
    ...selectField("size", "Size", STOREFRONT_SIZE_OPTIONS, "Select Size"),
    isRequired: true,
  },
  {
    field: "condition",
    label: "Condition",
    placeholder: "Select Condition",
    options: CONDITION_OPTIONS,
    isRequired: true,
  },
  selectField("sleeveLength", "Sleeve Length", STOREFRONT_SLEEVE_LENGTH_OPTIONS),
  selectField("sheerness", "Sheerness", STOREFRONT_SHEERNESS_OPTIONS),
  selectField("length", "Length", STOREFRONT_LENGTH_OPTIONS),
  selectField("fit", "Fit", STOREFRONT_FIT_OPTIONS),
  selectField("occasion", "Occasion", STOREFRONT_OCCASION_OPTIONS),
  selectField("fabric", "Fabric", STOREFRONT_FABRIC_OPTIONS, "Select Fabric"),
  { field: "brand", label: "Brand", placeholder: "Brand" },
  selectField("color", "Color", STOREFRONT_COLOR_OPTIONS, "Select color"),
];

const ATTRIBUTE_FIELD_FILTER_KEY: Readonly<
  Partial<Record<keyof ListingAttributes, AbayaFilterKey>>
> = {
  size: "size",
  condition: "condition",
  sleeveLength: "sleeveLength",
  sheerness: "sheerness",
  length: "length",
  fit: "fit",
  occasion: "occasion",
  fabric: "fabric",
  brand: "brand",
  color: "color",
};

export function getAttributeFieldsForCategory(
  category: string
): readonly AttributeField[] {
  const filterKeys = new Set(
    getCategoryFilterKeys(listingCategoryToSlug(category))
  );
  return ATTRIBUTE_FIELDS.filter((attribute) => {
    const filterKey = ATTRIBUTE_FIELD_FILTER_KEY[attribute.field];
    return filterKey ? filterKeys.has(filterKey) : true;
  }).map((attribute) =>
    attribute.field === "size"
      ? { ...attribute, isRequired: filterKeys.has("size") }
      : attribute
  );
}

export const EMPTY_LISTING_DRAFT: ListingDraft = {
  photos: [],
  title: "",
  description: "",
  category: "",
  size: "",
  condition: "",
  sleeveLength: "",
  sheerness: "",
  length: "",
  fit: "",
  occasion: "",
  fabric: "",
  brand: "",
  color: "",
  price: "",
};
