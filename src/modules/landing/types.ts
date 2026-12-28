export type ProductBadgeVariant = "New" | "Popular";

export type CarouselDirection = "prev" | "next";

export interface LandingNavCategory {
  readonly id: string;
  readonly label: string;
  readonly slug: string;
}

export type LandingHeroHighlightIconKey = "discover" | "sell" | "purpose";

export interface LandingHeroHighlight {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly iconKey: LandingHeroHighlightIconKey;
}

export interface LandingProductCard {
  readonly id: string;
  readonly title: string;
  readonly meta: string;
  readonly priceDollars: number;
  readonly compareAtDollars?: number;
  readonly badge: ProductBadgeVariant;
  readonly imageSrc: string;
  readonly categorySlug: string;
  readonly href: string;
  readonly defaultWishlisted?: boolean;
}

export interface LandingCategoryTile {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly pieceCount: number;
  readonly imageSrc: string;
  readonly href: string;
}

export interface LandingSellerCard {
  readonly id: string;
  readonly name: string;
  readonly specialty: string;
  readonly pieceCount: number;
  readonly city: string;
  readonly imageSrc: string;
  readonly href: string;
}

export interface LandingFooterLink {
  readonly label: string;
  readonly href: string;
}

export interface LandingSocialLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly iconSrc: string;
}
