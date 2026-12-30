import { ABAYAS_FILTER_DEFINITIONS } from "@/modules/abayas/data";
import { LISTING_CONDITION_LABELS } from "./constants";
import {
  LISTING_CONDITIONS,
  type AttributeField,
  type CommissionTier,
  type DraftOption,
  type ListingAttributes,
  type ListingDraft,
} from "./types";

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
  "Diracs",
  "Outerwear",
  "Accessories",
  "Hijabs",
  "Tops",
  "Skirts",
  "Trousers",
  "Workwear",
  "Occasion Wear",
];

export const DEMO_COMMISSION_TIER: CommissionTier = {
  name: "Founding seller",
  percent: 0,
};

/** Reuses the storefront filter values so new listings can be found. */
function getCatalogOptions(key: string): readonly DraftOption[] {
  const definition = ABAYAS_FILTER_DEFINITIONS.find((item) => item.key === key);
  return (definition?.options ?? []).map((value) => ({ value, label: value }));
}

function selectField(
  field: keyof ListingAttributes,
  label: string,
  placeholder = label
): AttributeField {
  return { field, label, placeholder, options: getCatalogOptions(field) };
}

const CONDITION_OPTIONS: readonly DraftOption[] = LISTING_CONDITIONS.map(
  (value) => ({ value, label: LISTING_CONDITION_LABELS[value] })
);

export const ATTRIBUTE_FIELDS: readonly AttributeField[] = [
  { ...selectField("size", "Size", "Select Size"), isRequired: true },
  {
    field: "condition",
    label: "Condition",
    placeholder: "Select Condition",
    options: CONDITION_OPTIONS,
    isRequired: true,
  },
  selectField("sleeveLength", "Sleeve Length"),
  selectField("sheerness", "Sheerness"),
  selectField("length", "Length"),
  selectField("fit", "Fit"),
  selectField("occasion", "Occasion"),
  { field: "fabric", label: "Fabric", placeholder: "Fabric" },
  { field: "brand", label: "Brand", placeholder: "Brand" },
  selectField("color", "Color", "Select color"),
];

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
