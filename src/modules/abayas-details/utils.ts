import { ABAYAS_CATALOG_PRODUCTS } from "@/modules/abayas/data";
import type { AbayaCatalogProduct } from "@/modules/abayas/types";
import {
  ABAYA_DETAILS_COPY,
  ABAYA_DETAILS_COUNTS,
  ABAYA_DETAILS_DEFAULTS,
} from "./constants";
import {
  ABAYA_DETAIL_COLORS,
  ABAYA_DETAIL_GALLERY,
  ABAYA_DETAIL_SIZES,
  ABAYA_GARMENT_SPECS,
  ABAYA_SELLER_PROFILE,
  MORE_FROM_SELLER_PRODUCTS,
  YOU_MIGHT_ALSO_LIKE_PRODUCTS,
} from "./data";
import type { AbayaDetailProduct, AbayaGalleryImage } from "./types";

const FIRST_CATALOG_ROW = 1;

function findCatalogProduct(slug: string): AbayaCatalogProduct | undefined {
  return ABAYAS_CATALOG_PRODUCTS.find((item) => item.slug === slug);
}

function buildDetailGallery(
  product: AbayaCatalogProduct
): readonly AbayaGalleryImage[] {
  const [mainImage, ...restImages] = ABAYA_DETAIL_GALLERY;
  if (!mainImage) {
    return ABAYA_DETAIL_GALLERY;
  }

  return [
    {
      id: mainImage.id,
      src: product.imageSrc,
      alt: product.imageAlt,
    },
    ...restImages,
  ];
}

export function buildStarIndices(starCount: number): readonly number[] {
  const safeCount = Math.max(ABAYA_DETAILS_COUNTS.EMPTY_COUNT, starCount);
  return Array.from({ length: safeCount }, (_, index) => index);
}

export function clampAbayaQuantity(value: number): number {
  if (value < ABAYA_DETAILS_COUNTS.MIN_QUANTITY) {
    return ABAYA_DETAILS_COUNTS.MIN_QUANTITY;
  }
  if (value > ABAYA_DETAILS_COUNTS.MAX_QUANTITY) {
    return ABAYA_DETAILS_COUNTS.MAX_QUANTITY;
  }
  return value;
}

export function formatQuantityDisplay(quantity: number): string {
  return String(clampAbayaQuantity(quantity)).padStart(
    ABAYA_DETAILS_COUNTS.QUANTITY_PAD_LENGTH,
    ABAYA_DETAILS_DEFAULTS.PAD_CHAR
  );
}

export function resolveCatalogDetailSlug(slug: string): string {
  const exactMatch = findCatalogProduct(slug);
  if (exactMatch) {
    return exactMatch.slug;
  }

  const firstRowSlug = `abaya-${slug}-${FIRST_CATALOG_ROW}`;
  return findCatalogProduct(firstRowSlug)?.slug ?? slug;
}

export function resolveAbayaDetailBySlug(slug: string): AbayaDetailProduct {
  const matchedProduct = findCatalogProduct(slug);
  const galleryProduct =
    matchedProduct ??
    findCatalogProduct(ABAYA_DETAILS_DEFAULTS.DEFAULT_PRODUCT_ID);

  return {
    id: matchedProduct?.id ?? ABAYA_DETAILS_DEFAULTS.DEFAULT_PRODUCT_ID,
    slug: matchedProduct?.slug ?? slug,
    title: matchedProduct?.title ?? ABAYA_DETAILS_COPY.DEFAULT_TITLE,
    price: matchedProduct?.price ?? ABAYA_DETAILS_DEFAULTS.DEFAULT_PRICE,
    ratingValue: ABAYA_DETAILS_COPY.DEFAULT_RATING_VALUE,
    ratingCountLabel: ABAYA_DETAILS_COPY.DEFAULT_RATING_COUNT,
    starCount: ABAYA_DETAILS_COUNTS.STAR_COUNT,
    conditionBadge: ABAYA_DETAILS_COPY.CONDITION_BADGE,
    description: ABAYA_DETAILS_COPY.DEFAULT_DESCRIPTION,
    gallery: galleryProduct
      ? buildDetailGallery(galleryProduct)
      : ABAYA_DETAIL_GALLERY,
    specifications: ABAYA_GARMENT_SPECS,
    seller: ABAYA_SELLER_PROFILE,
    colors: ABAYA_DETAIL_COLORS,
    sizes: ABAYA_DETAIL_SIZES,
    moreFromSeller: MORE_FROM_SELLER_PRODUCTS,
    youMightAlsoLike: YOU_MIGHT_ALSO_LIKE_PRODUCTS,
  };
}
