import { ABAYAS_ROUTES } from "@/modules/abayas/constants";
import { ABAYAS_CATALOG_PRODUCTS } from "@/modules/abayas/data";
import type { AbayaCatalogProduct } from "@/modules/abayas/types";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import { SUGGESTED_PRODUCTS } from "@/modules/landing/data";
import type { LandingProductCard } from "@/modules/landing/types";
import { FAVOURITES_COPY, FAVOURITES_COUNTS } from "./constants";

const UNCATEGORISED_SLUG = "";

function isSamePiece(
  landingProduct: LandingProductCard,
  catalogProduct: AbayaCatalogProduct
): boolean {
  const slugKey = landingProduct.href.replace(LANDING_ROUTES.PRODUCT_PREFIX, "");
  return catalogProduct.slug.includes(slugKey);
}

function findCategorySlug(catalogProduct: AbayaCatalogProduct): string {
  const landingMatch = SUGGESTED_PRODUCTS.find((landingProduct) =>
    isSamePiece(landingProduct, catalogProduct)
  );
  return landingMatch?.categorySlug ?? UNCATEGORISED_SLUG;
}

function formatFavouriteMeta({ size, seller }: AbayaCatalogProduct): string {
  return `${FAVOURITES_COPY.META_SIZE_PREFIX} ${size} ${FAVOURITES_COPY.META_SEPARATOR} ${seller}`;
}

export function toFavouriteCard(
  product: AbayaCatalogProduct
): LandingProductCard {
  return {
    id: product.id,
    title: product.title,
    meta: formatFavouriteMeta(product),
    priceDollars: product.price,
    compareAtDollars: product.compareAtPrice,
    badge: product.badge,
    imageSrc: product.imageSrc,
    categorySlug: findCategorySlug(product),
    href: `${ABAYAS_ROUTES.PRODUCT_PREFIX}${product.slug}`,
  };
}

/** Landing cards have no detail page of their own, so reuse the catalog piece. */
export function toLandingFavouriteCard(
  landingProduct: LandingProductCard
): LandingProductCard {
  const catalogMatch = ABAYAS_CATALOG_PRODUCTS.find((catalogProduct) =>
    isSamePiece(landingProduct, catalogProduct)
  );
  return catalogMatch
    ? { ...toFavouriteCard(catalogMatch), id: landingProduct.id }
    : landingProduct;
}

export function resolveFavouriteProducts(
  productIds: readonly string[],
  productsById: ReadonlyMap<string, LandingProductCard>
): readonly LandingProductCard[] {
  return productIds.flatMap((id) => productsById.get(id) ?? []);
}

export function formatFavouritesCount(count: number): string {
  const label =
    count === FAVOURITES_COUNTS.SINGULAR
      ? FAVOURITES_COPY.SINGULAR_LABEL
      : FAVOURITES_COPY.PLURAL_LABEL;
  return `${count} ${label}`;
}
