import { ABAYAS_ROUTES } from "@/modules/abayas/constants";
import { ABAYAS_CATALOG_PRODUCTS } from "@/modules/abayas/data";
import type { AbayaCatalogProduct } from "@/modules/abayas/types";
import { FAVOURITE_PRODUCTS_BY_ID } from "@/modules/favourites/data";
import { SHOP_PREVIEW_LIKED_PRODUCTS } from "@/modules/shop-preview/data";
import { toMinorUnits } from "@/shared/utils/money";
import { CART_CURRENCY, CART_LIMITS } from "./constants";
import type { CartItem } from "./schemas";
import { buildSellerHandle } from "./utils";

const CATALOG_PRODUCTS_BY_SLUG: ReadonlyMap<string, AbayaCatalogProduct> =
  new Map(ABAYAS_CATALOG_PRODUCTS.map((product) => [product.slug, product]));

function getSlugFromHref(href: string): string {
  return href.replace(ABAYAS_ROUTES.PRODUCT_PREFIX, "");
}

/** Pages use their own ids for the same piece; the slug is what they share. */
const SLUGS_BY_PRODUCT_ID: ReadonlyMap<string, string> = new Map([
  ...[...FAVOURITE_PRODUCTS_BY_ID.values()].map(
    ({ id, href }) => [id, getSlugFromHref(href)] as const
  ),
  ...SHOP_PREVIEW_LIKED_PRODUCTS.map(({ id, slug }) => [id, slug] as const),
]);

function findCatalogProduct(
  productId: string
): AbayaCatalogProduct | undefined {
  const slug = SLUGS_BY_PRODUCT_ID.get(productId);
  return slug === undefined ? undefined : CATALOG_PRODUCTS_BY_SLUG.get(slug);
}

function toCartItem(product: AbayaCatalogProduct): CartItem {
  return {
    productId: product.id,
    variantId: product.size,
    sku: `${product.slug}-${product.size}`,
    slug: product.slug,
    name: product.title,
    variantLabel: product.size,
    imageUrl: product.imageSrc,
    unitPricePaisa: toMinorUnits(product.price, CART_CURRENCY),
    quantity: CART_LIMITS.MIN_QUANTITY,
    maxStock: CART_LIMITS.MAX_QUANTITY,
    seller: {
      name: product.seller,
      handle: buildSellerHandle(product.seller),
    },
  };
}

export function createCatalogCartItem(productId: string): CartItem | null {
  const product = findCatalogProduct(productId);
  return product ? toCartItem(product) : null;
}

export function getCartItemHref(slug: string): string | undefined {
  return CATALOG_PRODUCTS_BY_SLUG.has(slug)
    ? `${ABAYAS_ROUTES.PRODUCT_PREFIX}${slug}`
    : undefined;
}
