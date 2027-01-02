import { LANDING_ASSETS } from "@/modules/landing/constants";
import { ABAYAS_COPY, ABAYAS_COUNTS } from "./constants";
import {
  ABAYAS_FILTER_DEFINITIONS,
  getPriceRangeForAmount,
} from "./storefront-filter-options";
import type { AbayaCatalogProduct, AbayaProductBadge } from "./types";

export { ABAYAS_FILTER_DEFINITIONS };

const DEFAULT_ABAYA_PRICE = 185;
const DEFAULT_ABAYA_SIZE = "M";
const DEFAULT_ABAYA_SELLER = "Noor Collection";
const ONE_BASED_OFFSET = 1;
const DEFAULT_PRICE_RANGE = getPriceRangeForAmount(DEFAULT_ABAYA_PRICE);

interface AbayaRowTemplate {
  readonly slugPrefix: string;
  readonly title: string;
  readonly badge: AbayaProductBadge;
  readonly compareAtPrice?: number;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly color: string;
  readonly fabric: string;
  readonly condition: string;
  readonly sleeveLength: string;
  readonly sheerness: string;
  readonly length: string;
  readonly fit: string;
  readonly occasion: string;
  readonly secondaryBrand: string;
}

const ABAYA_ROW_TEMPLATES: readonly AbayaRowTemplate[] = [
  {
    slugPrefix: "elegant-womens-dress",
    title: "Elegant Women's Dress",
    badge: "New",
    imageSrc: LANDING_ASSETS.PRODUCT_DRESS,
    imageAlt: "Elegant terracotta modest dress with soft drape",
    color: "Brown",
    fabric: "Crepe",
    condition: "New with Tags",
    sleeveLength: "Long Sleeve",
    sheerness: "Opaque",
    length: "Ankle Length",
    fit: "Relaxed",
    occasion: "Everyday",
    secondaryBrand: "Noor Collection",
  },
  {
    slugPrefix: "premium-handbag",
    title: "Premium Handbag",
    badge: "Popular",
    compareAtPrice: DEFAULT_ABAYA_PRICE,
    imageSrc: LANDING_ASSETS.PRODUCT_HANDBAG,
    imageAlt: "Structured olive modest fashion companion piece",
    color: "Green",
    fabric: "Satin",
    condition: "Like New",
    sleeveLength: "3/4 Sleeve",
    sheerness: "Lined",
    length: "Floor Length",
    fit: "Loose",
    occasion: "Party",
    secondaryBrand: "Haya Studio",
  },
  {
    slugPrefix: "minimal-gold-jewelry",
    title: "Minimal Gold Jewelry",
    badge: "New",
    imageSrc: LANDING_ASSETS.PRODUCT_JEWELRY,
    imageAlt: "Ivory modest silhouette styled with minimal gold accents",
    color: "Cream",
    fabric: "Silk",
    condition: "New with Tags",
    sleeveLength: "Sleeveless",
    sheerness: "Sheer",
    length: "Floor Length",
    fit: "Loose",
    occasion: "Wedding",
    secondaryBrand: "Modest Loom",
  },
  {
    slugPrefix: "traditional-fashion-outfit-a",
    title: "Traditional Fashion Outfit",
    badge: "New",
    imageSrc: LANDING_ASSETS.PRODUCT_TRADITIONAL,
    imageAlt: "Traditional modest embroidered abaya outfit in earth tones",
    color: "Beige",
    fabric: "Linen",
    condition: "Good",
    sleeveLength: "Long Sleeve",
    sheerness: "Opaque",
    length: "Ankle Length",
    fit: "Fitted",
    occasion: "Work",
    secondaryBrand: "Noor Collection",
  },
  {
    slugPrefix: "traditional-fashion-outfit-b",
    title: "Traditional Fashion Outfit",
    badge: "New",
    imageSrc: LANDING_ASSETS.PRODUCT_TRADITIONAL,
    imageAlt: "Classic black-trimmed traditional modest fashion abaya",
    color: "Black",
    fabric: "Chiffon",
    condition: "Fair",
    sleeveLength: "Short Sleeve",
    sheerness: "Slightly Sheer",
    length: "Midi",
    fit: "Relaxed",
    occasion: "Eid",
    secondaryBrand: "Haya Studio",
  },
];

function buildAttributes(
  template: AbayaRowTemplate
): AbayaCatalogProduct["attributes"] {
  return {
    size: DEFAULT_ABAYA_SIZE,
    condition: template.condition,
    priceRange: DEFAULT_PRICE_RANGE,
    sleeveLength: template.sleeveLength,
    sheerness: template.sheerness,
    length: template.length,
    fit: template.fit,
    occasion: template.occasion,
    color: template.color,
    brands: [ABAYAS_COPY.DEFAULT_ACTIVE_BRAND, template.secondaryBrand],
    fabric: template.fabric,
  };
}

function buildAbayaCatalog(): readonly AbayaCatalogProduct[] {
  const products: AbayaCatalogProduct[] = [];

  for (let rowIndex = 0; rowIndex < ABAYAS_COUNTS.ROWS; rowIndex += 1) {
    const rowNumber = rowIndex + ONE_BASED_OFFSET;
    for (const template of ABAYA_ROW_TEMPLATES) {
      const id = `abaya-${template.slugPrefix}-${rowNumber}`;
      products.push({
        id,
        slug: id,
        title: template.title,
        size: DEFAULT_ABAYA_SIZE,
        seller: DEFAULT_ABAYA_SELLER,
        price: DEFAULT_ABAYA_PRICE,
        compareAtPrice: template.compareAtPrice,
        badge: template.badge,
        imageSrc: template.imageSrc,
        imageAlt: template.imageAlt,
        attributes: buildAttributes(template),
      });
    }
  }

  return products;
}

export const ABAYAS_CATALOG_PRODUCTS: readonly AbayaCatalogProduct[] =
  buildAbayaCatalog();

export function getAbayaFilterAttributes(
  slugPrefix: string
): AbayaCatalogProduct["attributes"] | null {
  const template = ABAYA_ROW_TEMPLATES.find(
    (row) => row.slugPrefix === slugPrefix
  );
  if (!template) {
    return null;
  }

  return buildAttributes(template);
}
