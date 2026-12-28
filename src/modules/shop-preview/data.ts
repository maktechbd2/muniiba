import {
  SHOP_PREVIEW_ASSETS,
  SHOP_PREVIEW_COUNTS,
  SHOP_PREVIEW_DEFAULTS,
  SHOP_PREVIEW_PRICE_RANGES,
} from "./constants";
import type {
  ShopPreviewFilterDefinition,
  ShopPreviewProduct,
  ShopPreviewProfile,
} from "./types";

export const SHOP_PREVIEW_PROFILE: ShopPreviewProfile = {
  name: "MD. Ismail Molla",
  avatarSrc: SHOP_PREVIEW_ASSETS.SELLER_AVATAR,
  avatarAlt: "MD. Ismail Molla atelier profile portrait",
  starCount: SHOP_PREVIEW_COUNTS.STAR_COUNT,
  reviewsCountLabel: "(34)",
  soldLabel: "146 sold",
  location: "6391 Elgin St. Celina, Delaware 10299",
  initialFollowers: SHOP_PREVIEW_COUNTS.INITIAL_FOLLOWERS,
  followingLabel: "5.58K",
  bio: "✨ IG: @SUZYHYP3 ✨ Curated streetwear, sportswear& everyday pieces 🖤 Fast shipping 📦 | Trusted seller ⭐ Reasonable offers always welcome 💫",
};

export const SHOP_PREVIEW_FILTER_DEFINITIONS: readonly ShopPreviewFilterDefinition[] =
  [
    {
      key: "category",
      label: "Category",
      options: ["Dresses", "Handbags", "Jewelry", "Outfits"],
    },
    {
      key: "brand",
      label: "Brand",
      options: ["Supreme", "Noor Collection", "Amina Atelier", "Modest Luxe"],
    },
    {
      key: "price",
      label: "Price",
      options: [
        SHOP_PREVIEW_PRICE_RANGES.UNDER_150,
        SHOP_PREVIEW_PRICE_RANGES.MID_RANGE,
        SHOP_PREVIEW_PRICE_RANGES.OVER_200,
      ],
    },
    {
      key: "size",
      label: "Size",
      options: ["XS", "S", "M", "L", "XL"],
    },
    {
      key: "color",
      label: "Color",
      options: ["Crimson", "Midnight Black", "Ivory", "Olive", "Sand"],
    },
    {
      key: "condition",
      label: "Condition",
      options: ["New", "Like New", "Pre-Loved"],
    },
  ];

interface ShopProductTemplate {
  readonly slugBase: string;
  readonly title: string;
  readonly shopCategory: string;
  readonly badge: "New" | "Popular";
  readonly price: number;
  readonly compareAtPrice?: number;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly color: string;
  readonly condition: string;
}

const SHOP_ROW_TEMPLATES: readonly ShopProductTemplate[] = [
  {
    slugBase: "abaya-elegant-womens-dress",
    title: "Elegant Women's Dress",
    shopCategory: "Dresses",
    badge: "New",
    price: SHOP_PREVIEW_DEFAULTS.DEFAULT_PRICE,
    imageSrc: SHOP_PREVIEW_ASSETS.PRODUCT_DRESS,
    imageAlt: "Woman modeling a flowing crimson patterned modest dress",
    color: "Crimson",
    condition: "New",
  },
  {
    slugBase: "abaya-premium-handbag",
    title: "Premium Handbag",
    shopCategory: "Handbags",
    badge: "Popular",
    price: SHOP_PREVIEW_DEFAULTS.DEFAULT_PRICE,
    compareAtPrice: SHOP_PREVIEW_DEFAULTS.DEFAULT_PRICE,
    imageSrc: SHOP_PREVIEW_ASSETS.PRODUCT_HANDBAG,
    imageAlt: "Woman carrying a structured black leather modest fashion handbag",
    color: "Midnight Black",
    condition: "Like New",
  },
  {
    slugBase: "abaya-minimal-gold-jewelry",
    title: "Minimal Gold Jewelry",
    shopCategory: "Jewelry",
    badge: "New",
    price: SHOP_PREVIEW_DEFAULTS.DEFAULT_PRICE,
    imageSrc: SHOP_PREVIEW_ASSETS.PRODUCT_JEWELRY,
    imageAlt: "Minimalist gold jewelry styled with relaxed sage modest wear",
    color: "Olive",
    condition: "New",
  },
  {
    slugBase: "abaya-traditional-fashion-outfit-a",
    title: "Traditional Fashion Outfit",
    shopCategory: "Outfits",
    badge: "New",
    price: SHOP_PREVIEW_DEFAULTS.DEFAULT_PRICE,
    imageSrc: SHOP_PREVIEW_ASSETS.PRODUCT_OUTFIT,
    imageAlt: "Layered rust and olive traditional modest abaya ensemble",
    color: "Sand",
    condition: "Like New",
  },
  {
    slugBase: "abaya-traditional-fashion-outfit-b",
    title: "Traditional Fashion Outfit",
    shopCategory: "Outfits",
    badge: "New",
    price: SHOP_PREVIEW_DEFAULTS.DEFAULT_PRICE,
    imageSrc: SHOP_PREVIEW_ASSETS.PRODUCT_OUTFIT,
    imageAlt: "Artisanal rust hijab and emerald modest abaya outfit",
    color: "Ivory",
    condition: "Pre-Loved",
  },
];

function buildShopPreviewProducts(): readonly ShopPreviewProduct[] {
  const products: ShopPreviewProduct[] = [];

  for (let row = 0; row < SHOP_PREVIEW_COUNTS.PRODUCT_ROWS; row += 1) {
    const rowNumber = row + SHOP_PREVIEW_COUNTS.INDEX_OFFSET;
    for (const template of SHOP_ROW_TEMPLATES) {
      const slug = `${template.slugBase}-${rowNumber}`;
      products.push({
        id: `shop-${slug}`,
        slug,
        title: template.title,
        shopCategory: template.shopCategory,
        size: SHOP_PREVIEW_DEFAULTS.DEFAULT_SIZE,
        seller: SHOP_PREVIEW_DEFAULTS.DEFAULT_SELLER,
        price: template.price,
        ...(template.compareAtPrice !== undefined
          ? { compareAtPrice: template.compareAtPrice }
          : {}),
        badge: template.badge,
        imageSrc: template.imageSrc,
        imageAlt: template.imageAlt,
        attributes: {
          size: SHOP_PREVIEW_DEFAULTS.DEFAULT_SIZE,
          condition: template.condition,
          priceRange: SHOP_PREVIEW_PRICE_RANGES.MID_RANGE,
          sleeveLength: "Full Length",
          sheerness: "Opaque",
          length: "Floor Length",
          fit: "Relaxed",
          occasion: "Everyday",
          color: template.color,
          brands: [
            SHOP_PREVIEW_DEFAULTS.INITIAL_BRAND_CHIP,
            SHOP_PREVIEW_DEFAULTS.DEFAULT_SELLER,
          ],
          fabric: "Crepe",
        },
      });
    }
  }

  return products;
}

export const SHOP_PREVIEW_PRODUCTS: readonly ShopPreviewProduct[] =
  buildShopPreviewProducts();

export const SHOP_PREVIEW_LIKED_PRODUCTS: readonly ShopPreviewProduct[] =
  SHOP_PREVIEW_PRODUCTS.map((product) => ({
    ...product,
    id: `liked-${product.slug}`,
  }));
