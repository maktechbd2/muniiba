import { LANDING_ASSETS } from "@/modules/landing/constants";
import { ABAYAS_COPY, ABAYAS_COUNTS, ABAYAS_PRICE_TIERS } from "./constants";
import type {
  AbayaCatalogProduct,
  AbayaFilterDefinition,
  AbayaProductBadge,
} from "./types";

const DEFAULT_ABAYA_PRICE = 185;
const DEFAULT_ABAYA_SIZE = "M";
const DEFAULT_ABAYA_SELLER = "Noor Collection";
const ONE_BASED_OFFSET = 1;

export const ABAYAS_FILTER_DEFINITIONS: readonly AbayaFilterDefinition[] = [
  {
    key: "size",
    label: "Size",
    options: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    key: "condition",
    label: "Condition",
    options: ["New with tags", "Like new", "Gently loved", "Vintage"],
  },
  {
    key: "price",
    label: "Price",
    options: [
      ABAYAS_PRICE_TIERS.UNDER_100,
      ABAYAS_PRICE_TIERS.BETWEEN_100_200,
      ABAYAS_PRICE_TIERS.BETWEEN_200_350,
      ABAYAS_PRICE_TIERS.OVER_350,
    ],
  },
  {
    key: "sleeveLength",
    label: "Sleeve Length",
    options: ["Full sleeve", "3/4 sleeve", "Bell sleeve", "Kimono sleeve"],
  },
  {
    key: "sheerness",
    label: "Sheerness",
    options: ["Opaque", "Semi-sheer", "Lined"],
  },
  {
    key: "length",
    label: "Length",
    options: ['Petite (52")', 'Regular (56")', 'Tall (60")', "Maxi"],
  },
  {
    key: "fit",
    label: "Fit",
    options: ["Relaxed", "A-Line", "Tailored", "Butterfly"],
  },
  {
    key: "occasion",
    label: "Occasion",
    options: ["Everyday", "Eid & Festive", "Formal", "Workwear"],
  },
  {
    key: "color",
    label: "Color",
    options: ["Black", "Olive", "Sand", "Terracotta", "Ivory"],
  },
  {
    key: "brand",
    label: "Brand",
    options: [
      ABAYAS_COPY.DEFAULT_ACTIVE_BRAND,
      "Noor Collection",
      "Haya Studio",
      "Modest Loom",
    ],
  },
  {
    key: "fabric",
    label: "Fabric",
    options: ["Nida", "Crepe", "Linen", "Silk Blend", "Chiffon"],
  },
];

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
    color: "Terracotta",
    fabric: "Nida",
    condition: "New with tags",
    sleeveLength: "Full sleeve",
    sheerness: "Opaque",
    length: 'Regular (56")',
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
    color: "Olive",
    fabric: "Crepe",
    condition: "Like new",
    sleeveLength: "Bell sleeve",
    sheerness: "Lined",
    length: 'Tall (60")',
    fit: "A-Line",
    occasion: "Formal",
    secondaryBrand: "Haya Studio",
  },
  {
    slugPrefix: "minimal-gold-jewelry",
    title: "Minimal Gold Jewelry",
    badge: "New",
    imageSrc: LANDING_ASSETS.PRODUCT_JEWELRY,
    imageAlt: "Ivory modest silhouette styled with minimal gold accents",
    color: "Ivory",
    fabric: "Silk Blend",
    condition: "New with tags",
    sleeveLength: "Kimono sleeve",
    sheerness: "Lined",
    length: "Maxi",
    fit: "Butterfly",
    occasion: "Eid & Festive",
    secondaryBrand: "Modest Loom",
  },
  {
    slugPrefix: "traditional-fashion-outfit-a",
    title: "Traditional Fashion Outfit",
    badge: "New",
    imageSrc: LANDING_ASSETS.PRODUCT_TRADITIONAL,
    imageAlt: "Traditional modest embroidered abaya outfit in earth tones",
    color: "Sand",
    fabric: "Linen",
    condition: "Gently loved",
    sleeveLength: "Full sleeve",
    sheerness: "Opaque",
    length: 'Regular (56")',
    fit: "Tailored",
    occasion: "Workwear",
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
    condition: "Vintage",
    sleeveLength: "3/4 sleeve",
    sheerness: "Semi-sheer",
    length: 'Petite (52")',
    fit: "Relaxed",
    occasion: "Eid & Festive",
    secondaryBrand: "Haya Studio",
  },
];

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
        attributes: {
          size: DEFAULT_ABAYA_SIZE,
          condition: template.condition,
          priceRange: ABAYAS_PRICE_TIERS.BETWEEN_100_200,
          sleeveLength: template.sleeveLength,
          sheerness: template.sheerness,
          length: template.length,
          fit: template.fit,
          occasion: template.occasion,
          color: template.color,
          brands: [ABAYAS_COPY.DEFAULT_ACTIVE_BRAND, template.secondaryBrand],
          fabric: template.fabric,
        },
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

  return {
    size: DEFAULT_ABAYA_SIZE,
    condition: template.condition,
    priceRange: ABAYAS_PRICE_TIERS.BETWEEN_100_200,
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
