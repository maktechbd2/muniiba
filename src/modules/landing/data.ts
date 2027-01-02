import { ABAYAS_ROUTES } from "@/modules/abayas/constants";
import {
  FOOTER_COPY,
  LANDING_ASSETS,
  LANDING_COUNTS,
  LANDING_ROUTES,
} from "./constants";
import type {
  LandingCategoryTile,
  LandingFooterLink,
  LandingHeroHighlight,
  LandingNavCategory,
  LandingProductCard,
  LandingSellerCard,
  LandingSocialLink,
} from "./types";

export const NAV_CATEGORIES: readonly LandingNavCategory[] = [
  { id: "cat-abayas", label: "Abayas", slug: "abayas" },
  { id: "cat-dresses", label: "Dresses", slug: "dresses" },
  { id: "cat-jilbabs", label: "Jilbabs", slug: "jilbabs" },
  { id: "cat-diracs", label: "Diracs", slug: "diracs" },
  { id: "cat-hijabs", label: "Hijabs", slug: "hijabs" },
  { id: "cat-tops", label: "Tops", slug: "tops" },
  { id: "cat-skirts", label: "Skirts", slug: "skirts" },
  { id: "cat-trousers", label: "Trousers", slug: "trousers" },
  { id: "cat-workwear", label: "Workwear", slug: "workwear" },
  { id: "cat-activewear", label: "Activewear", slug: "activewear" },
  { id: "cat-swimwear", label: "Swimwear", slug: "swimwear" },
  { id: "cat-occasion-wear", label: "Occasion wear", slug: "occasion-wear" },
  { id: "cat-outerwear", label: "Outerwear", slug: "outerwear" },
  { id: "cat-accessories", label: "Accessories", slug: "accessories" },
];

export const EXTRA_CATEGORY_PAGES: readonly LandingNavCategory[] = [
  { id: "cat-jilbabs", label: "Jilbabs", slug: "jilbabs" },
  { id: "cat-swimwear", label: "Swimwear", slug: "swimwear" },
  { id: "cat-activewear", label: "Activewear", slug: "activewear" },
];

export function getNavCategoryHref(slug: string): string {
  if (slug === "abayas") {
    return LANDING_ROUTES.ABAYAS;
  }

  return `${LANDING_ROUTES.CATEGORY_PREFIX}${slug}`;
}

export const NAV_CATEGORY_LINKS: Readonly<Record<string, string>> =
  Object.fromEntries(
    NAV_CATEGORIES.map(({ slug }) => [slug, getNavCategoryHref(slug)])
  );

export const CATEGORY_PAGES: readonly LandingNavCategory[] = NAV_CATEGORIES;

export function resolveCategoryPage(
  slug: string
): LandingNavCategory | null {
  return CATEGORY_PAGES.find((category) => category.slug === slug) ?? null;
}

export const HERO_HIGHLIGHTS: readonly LandingHeroHighlight[] = [
  {
    id: "highlight-discover",
    title: "Discover Unique Finds",
    description: "Explore one-of-a-kind pre-loved modest fashion.",
    iconKey: "discover",
  },
  {
    id: "highlight-sell",
    title: "Sell Your Pieces",
    description: "Give your wardrobe items a new home.",
    iconKey: "sell",
  },
  {
    id: "highlight-purpose",
    title: "Fashion With Purpose",
    description: "Make more thoughtful use of existing clothing.",
    iconKey: "purpose",
  },
];

interface ProductRowTemplate {
  readonly slugKey: string;
  readonly title: string;
  readonly meta: string;
  readonly priceDollars: number;
  readonly compareAtDollars?: number;
  readonly badge: "New" | "Popular";
  readonly imageSrc: string;
  readonly categorySlug: string;
}

const PRODUCT_ROW_TEMPLATES: readonly ProductRowTemplate[] = [
  {
    slugKey: "elegant-womens-dress",
    title: "Elegant Women's Dress",
    meta: "Size: M . Noor Collection",
    priceDollars: 185,
    badge: "New",
    imageSrc: LANDING_ASSETS.PRODUCT_DRESS,
    categorySlug: "dresses",
  },
  {
    slugKey: "premium-handbag",
    title: "Premium Handbag",
    meta: "Size: M . Noor Collection",
    priceDollars: 185,
    compareAtDollars: 80,
    badge: "Popular",
    imageSrc: LANDING_ASSETS.PRODUCT_HANDBAG,
    categorySlug: "accessories",
  },
  {
    slugKey: "minimal-gold-jewelry",
    title: "Minimal Gold Jewelry",
    meta: "Size: M . Noor Collection",
    priceDollars: 185,
    badge: "New",
    imageSrc: LANDING_ASSETS.PRODUCT_JEWELRY,
    categorySlug: "accessories",
  },
  {
    slugKey: "traditional-fashion-outfit-a",
    title: "Traditional Fashion Outfit",
    meta: "Size: M . Noor Collection",
    priceDollars: 185,
    badge: "New",
    imageSrc: LANDING_ASSETS.PRODUCT_TRADITIONAL,
    categorySlug: "abayas",
  },
  {
    slugKey: "traditional-fashion-outfit-b",
    title: "Traditional Fashion Outfit",
    meta: "Size: M . Noor Collection",
    priceDollars: 185,
    badge: "New",
    imageSrc: LANDING_ASSETS.PRODUCT_TRADITIONAL,
    categorySlug: "hijabs",
  },
];

function buildSectionProducts(
  sectionPrefix: string,
  defaultWishlisted: boolean
): readonly LandingProductCard[] {
  const items: LandingProductCard[] = [];
  for (
    let rowIndex = LANDING_COUNTS.EMPTY_COUNT;
    rowIndex < LANDING_COUNTS.PRODUCT_ROWS_PER_SECTION;
    rowIndex += LANDING_COUNTS.INCREMENT_STEP
  ) {
    for (
      let colIndex = LANDING_COUNTS.EMPTY_COUNT;
      colIndex < PRODUCT_ROW_TEMPLATES.length;
      colIndex += LANDING_COUNTS.INCREMENT_STEP
    ) {
      const template = PRODUCT_ROW_TEMPLATES[colIndex];
      if (!template) {
        continue;
      }
      const itemNumber =
        rowIndex * LANDING_COUNTS.PRODUCTS_PER_ROW +
        colIndex +
        LANDING_COUNTS.INCREMENT_STEP;
      const catalogRowNumber = rowIndex + LANDING_COUNTS.INCREMENT_STEP;
      items.push({
        id: `${sectionPrefix}-${itemNumber}`,
        title: template.title,
        meta: template.meta,
        priceDollars: template.priceDollars,
        compareAtDollars: template.compareAtDollars,
        badge: template.badge,
        imageSrc: template.imageSrc,
        categorySlug: template.categorySlug,
        href: `${ABAYAS_ROUTES.PRODUCT_PREFIX}abaya-${template.slugKey}-${catalogRowNumber}`,
        defaultWishlisted,
      });
    }
  }
  return items;
}

export const SUGGESTED_PRODUCTS: readonly LandingProductCard[] =
  buildSectionProducts("suggested", false);

export const RECENTLY_VIEWED_PRODUCTS: readonly LandingProductCard[] =
  buildSectionProducts("recent", false);

export const YOU_LIKES_PRODUCTS: readonly LandingProductCard[] =
  buildSectionProducts("likes", true);

export const DEFAULT_WISHLISTED_IDS: readonly string[] = YOU_LIKES_PRODUCTS.map(
  (product) => product.id
);

export const CATEGORY_CAROUSEL_ITEMS: readonly LandingCategoryTile[] = [
  {
    id: "tile-abayas",
    title: "Abayas",
    slug: "abayas",
    pieceCount: 142,
    imageSrc: LANDING_ASSETS.CATEGORY_ABAYAS,
    href: LANDING_ROUTES.ABAYAS,
  },
  {
    id: "tile-dresses",
    title: "Dresses",
    slug: "dresses",
    pieceCount: 13,
    imageSrc: LANDING_ASSETS.CATEGORY_DRESSES,
    href: `${LANDING_ROUTES.CATEGORY_PREFIX}dresses`,
  },
  {
    id: "tile-diracs",
    title: "Diracs",
    slug: "diracs",
    pieceCount: 115,
    imageSrc: LANDING_ASSETS.CATEGORY_DIRACS,
    href: `${LANDING_ROUTES.CATEGORY_PREFIX}diracs`,
  },
  {
    id: "tile-hijabs",
    title: "Hijabs",
    slug: "hijabs",
    pieceCount: 10,
    imageSrc: LANDING_ASSETS.CATEGORY_HIJABS,
    href: `${LANDING_ROUTES.CATEGORY_PREFIX}hijabs`,
  },
  {
    id: "tile-tops",
    title: "Tops",
    slug: "tops",
    pieceCount: 100,
    imageSrc: LANDING_ASSETS.CATEGORY_TOPS,
    href: `${LANDING_ROUTES.CATEGORY_PREFIX}tops`,
  },
  {
    id: "tile-skirts",
    title: "Skirts",
    slug: "skirts",
    pieceCount: 64,
    imageSrc: LANDING_ASSETS.CATEGORY_DRESSES,
    href: `${LANDING_ROUTES.CATEGORY_PREFIX}skirts`,
  },
  {
    id: "tile-occasion",
    title: "Occasion wear",
    slug: "occasion-wear",
    pieceCount: 48,
    imageSrc: LANDING_ASSETS.CATEGORY_ABAYAS,
    href: `${LANDING_ROUTES.CATEGORY_PREFIX}occasion-wear`,
  },
  {
    id: "tile-outerwear",
    title: "Outerwear",
    slug: "outerwear",
    pieceCount: 52,
    imageSrc: LANDING_ASSETS.CATEGORY_DIRACS,
    href: `${LANDING_ROUTES.CATEGORY_PREFIX}outerwear`,
  },
];

export const DISCOVER_SELLERS: readonly LandingSellerCard[] = [
  {
    id: "seller-1",
    name: "The Modern Closet",
    specialty: "Contemporary Fashion",
    pieceCount: 38,
    city: "London",
    imageSrc: LANDING_ASSETS.SELLER_CLOSET,
    href: `${LANDING_ROUTES.SELLERS}?seller=the-modern-closet-1`,
  },
  {
    id: "seller-2",
    name: "The Modern Closet",
    specialty: "Contemporary Fashion",
    pieceCount: 38,
    city: "London",
    imageSrc: LANDING_ASSETS.SELLER_CLOSET,
    href: `${LANDING_ROUTES.SELLERS}?seller=the-modern-closet-2`,
  },
  {
    id: "seller-3",
    name: "The Modern Closet",
    specialty: "Contemporary Fashion",
    pieceCount: 38,
    city: "London",
    imageSrc: LANDING_ASSETS.SELLER_CLOSET,
    href: `${LANDING_ROUTES.SELLERS}?seller=the-modern-closet-3`,
  },
  {
    id: "seller-4",
    name: "The Modern Closet",
    specialty: "Contemporary Fashion",
    pieceCount: 38,
    city: "London",
    imageSrc: LANDING_ASSETS.SELLER_CLOSET,
    href: `${LANDING_ROUTES.SELLERS}?seller=the-modern-closet-4`,
  },
];

export const FOOTER_SHOP_PRIMARY_LINKS: readonly LandingFooterLink[] = [
  { label: "Abayas", href: LANDING_ROUTES.ABAYAS },
  { label: "Jilbabs", href: `${LANDING_ROUTES.CATEGORY_PREFIX}jilbabs` },
  { label: "Hijabs", href: `${LANDING_ROUTES.CATEGORY_PREFIX}hijabs` },
  { label: "Skirts", href: `${LANDING_ROUTES.CATEGORY_PREFIX}skirts` },
  { label: "Workwear", href: `${LANDING_ROUTES.CATEGORY_PREFIX}workwear` },
  { label: "Activewear", href: `${LANDING_ROUTES.CATEGORY_PREFIX}activewear` },
  {
    label: "Accessories",
    href: `${LANDING_ROUTES.CATEGORY_PREFIX}accessories`,
  },
];

export const FOOTER_SHOP_SECONDARY_LINKS: readonly LandingFooterLink[] = [
  { label: "Dresses", href: `${LANDING_ROUTES.CATEGORY_PREFIX}dresses` },
  { label: "Diracs", href: `${LANDING_ROUTES.CATEGORY_PREFIX}diracs` },
  { label: "Tops", href: `${LANDING_ROUTES.CATEGORY_PREFIX}tops` },
  { label: "Trousers", href: `${LANDING_ROUTES.CATEGORY_PREFIX}trousers` },
  { label: "Swimwear", href: `${LANDING_ROUTES.CATEGORY_PREFIX}swimwear` },
  {
    label: "Occasion wear",
    href: `${LANDING_ROUTES.CATEGORY_PREFIX}occasion-wear`,
  },
  { label: "Outerwear", href: `${LANDING_ROUTES.CATEGORY_PREFIX}outerwear` },
];

export const FOOTER_COMPANY_LINKS: readonly LandingFooterLink[] = [
  { label: "About Us", href: LANDING_ROUTES.ABOUT },
  { label: "How It Works", href: LANDING_ROUTES.HOW_IT_WORKS },
  { label: "Fees", href: LANDING_ROUTES.FEES },
  { label: "Buyer Protection", href: LANDING_ROUTES.BUYER_PROTECTION },
  {
    label: "Seller Guidelines",
    href: LANDING_ROUTES.SELLER_GUIDELINES,
  },
  { label: "FAQ", href: LANDING_ROUTES.FAQ },
  { label: "Contact", href: LANDING_ROUTES.CONTACT },
];

export const FOOTER_LEGAL_LINKS: readonly LandingFooterLink[] = [
  { label: "Terms Of Service", href: LANDING_ROUTES.TERMS },
  { label: "Privacy Policy", href: LANDING_ROUTES.PRIVACY },
];

export const FOOTER_SOCIAL_LINKS: readonly LandingSocialLink[] = [
  {
    id: "social-facebook",
    label: FOOTER_COPY.FACEBOOK_ARIA,
    href: "https://facebook.com",
    iconSrc: LANDING_ASSETS.ICON_SOCIAL_FACEBOOK,
  },
  {
    id: "social-instagram",
    label: FOOTER_COPY.INSTAGRAM_ARIA,
    href: "https://instagram.com",
    iconSrc: LANDING_ASSETS.ICON_SOCIAL_INSTAGRAM,
  },
];
