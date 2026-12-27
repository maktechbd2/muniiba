import { ABAYAS_CATALOG_PRODUCTS } from "@/modules/abayas/data";
import {
  ABAYA_DETAILS_ASSETS,
  ABAYA_DETAILS_COPY,
  ABAYA_DETAILS_COUNTS,
  ABAYA_DETAILS_ROUTES,
} from "./constants";
import type {
  AbayaColorOption,
  AbayaGalleryImage,
  AbayaGarmentSpec,
  AbayaSellerProfile,
  AbayaSizeOption,
} from "./types";

export const ABAYA_DETAIL_GALLERY: readonly AbayaGalleryImage[] = [
  {
    id: "gallery-main",
    src: ABAYA_DETAILS_ASSETS.GALLERY_MAIN,
    alt: "Three women showcasing artisanal draped abayas in navy, berry, and plum",
  },
  {
    id: "gallery-thumb-1",
    src: ABAYA_DETAILS_ASSETS.GALLERY_THUMB_1,
    alt: "Close-up studio view of satin-sheen navy modest abaya silhouette",
  },
  {
    id: "gallery-thumb-2",
    src: ABAYA_DETAILS_ASSETS.GALLERY_THUMB_2,
    alt: "Flowing black open abaya layered over vibrant terracotta evening dress",
  },
  {
    id: "gallery-thumb-3",
    src: ABAYA_DETAILS_ASSETS.GALLERY_THUMB_3,
    alt: "Full-length modest black abaya styled outdoors in desert sunlight",
  },
  {
    id: "gallery-thumb-4",
    src: ABAYA_DETAILS_ASSETS.GALLERY_THUMB_4,
    alt: "Embroidered crimson modest sleeve detail styled with soft neutral scarf",
  },
];

export const ABAYA_GARMENT_SPECS: readonly AbayaGarmentSpec[] = [
  {
    id: "spec-condition",
    label: "Condition",
    value: "Like New (Unworn sample)",
  },
  {
    id: "spec-fabric",
    label: "Fabric & Weave",
    value: "Artisanal Crepe",
  },
  {
    id: "spec-occasion",
    label: "Occasion",
    value: "Everyday • Eid • Formal",
  },
  {
    id: "spec-sheerness",
    label: "Sheerness",
    value: "100% Fully Opaque",
  },
  {
    id: "spec-length",
    label: "Length",
    value: "Floor Length",
  },
  {
    id: "spec-fit",
    label: "Fit",
    value: "Loose",
  },
  {
    id: "spec-sleeve",
    label: "Sleeve Length",
    value: "Long",
  },
  {
    id: "spec-brand",
    label: "Brand",
    value: "Noor Collection",
  },
  {
    id: "spec-size",
    label: "Size",
    value: "XS,S,M,L,XL,XXL",
  },
];

export const ABAYA_SELLER_PROFILE: AbayaSellerProfile = {
  name: ABAYA_DETAILS_COPY.SELLER_NAME,
  avatarSrc: ABAYA_DETAILS_ASSETS.SELLER_AMINA,
  avatarAlt: "Amina Atelier boutique studio display",
  itemsSoldLabel: ABAYA_DETAILS_COPY.SELLER_SOLD,
  rating: ABAYA_DETAILS_COPY.SELLER_RATING,
  reviewsLabel: ABAYA_DETAILS_COPY.SELLER_REVIEWS,
  shopHref: ABAYA_DETAILS_ROUTES.SELLERS,
};

export const ABAYA_DETAIL_COLORS: readonly AbayaColorOption[] = [
  { id: "midnight-black", name: "Midnight Black", hex: "#151515" },
  { id: "rich-olive", name: "Rich Olive", hex: "#3c4a3e" },
  { id: "desert-sand", name: "Desert Sand", hex: "#d1c3b2" },
  { id: "deep-espresso", name: "Deep Espresso", hex: "#3a2a22" },
  { id: "burnt-sienna", name: "Burnt Sienna", hex: "#6d2f10" },
  { id: "forest-emerald", name: "Forest Emerald", hex: "#2c8416" },
];

export const ABAYA_DETAIL_SIZES: readonly AbayaSizeOption[] = [
  { code: "XS", lengthLabel: '52" Length', isAvailable: true },
  { code: "S", lengthLabel: '54" Length', isAvailable: true },
  { code: "M", lengthLabel: '56" Length', isAvailable: true },
  { code: "L", lengthLabel: '58" Length', isAvailable: true },
  { code: "XL", lengthLabel: '60" Length', isAvailable: true },
  { code: "XXL", lengthLabel: '62" Length', isAvailable: false },
];

export const MORE_FROM_SELLER_PRODUCTS = ABAYAS_CATALOG_PRODUCTS.slice(
  ABAYA_DETAILS_COUNTS.SLICE_START,
  ABAYA_DETAILS_COUNTS.RECOMMENDATION_CARDS
);

export const YOU_MIGHT_ALSO_LIKE_PRODUCTS = ABAYAS_CATALOG_PRODUCTS.slice(
  ABAYA_DETAILS_COUNTS.RECOMMENDATION_CARDS,
  ABAYA_DETAILS_COUNTS.RECOMMENDATION_CARDS +
    ABAYA_DETAILS_COUNTS.RECOMMENDATION_CARDS
);
