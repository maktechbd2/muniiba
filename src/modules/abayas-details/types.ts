import type { AbayaCatalogProduct } from "@/modules/abayas/types";

export interface AbayaGalleryImage {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
}

export interface AbayaGarmentSpec {
  readonly id: string;
  readonly label: string;
  readonly value: string;
}

export interface AbayaColorOption {
  readonly id: string;
  readonly name: string;
  readonly hex: string;
}

export interface AbayaSizeOption {
  readonly code: string;
  readonly lengthLabel: string;
  readonly isAvailable: boolean;
}

export interface AbayaSellerProfile {
  readonly name: string;
  readonly avatarSrc: string;
  readonly avatarAlt: string;
  readonly itemsSoldLabel: string;
  readonly rating: string;
  readonly reviewsLabel: string;
  readonly shopHref: string;
}

export interface AbayaCustomerReview {
  readonly id: string;
  readonly author: string;
  readonly timestampLabel: string;
  readonly rating: number;
  readonly comment: string;
  readonly avatarSrc: string;
  readonly avatarAlt: string;
}

export interface AbayaDetailProduct {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly price: number;
  readonly ratingValue: string;
  readonly ratingCountLabel: string;
  readonly starCount: number;
  readonly conditionBadge: string;
  readonly description: string;
  readonly gallery: readonly AbayaGalleryImage[];
  readonly specifications: readonly AbayaGarmentSpec[];
  readonly seller: AbayaSellerProfile;
  readonly colors: readonly AbayaColorOption[];
  readonly sizes: readonly AbayaSizeOption[];
  readonly moreFromSeller: readonly AbayaCatalogProduct[];
  readonly youMightAlsoLike: readonly AbayaCatalogProduct[];
}
