import { describe, expect, it } from "vitest";
import { ABAYAS_CATALOG_PRODUCTS } from "@/modules/abayas/data";
import { DEFAULT_WISHLIST_IDS } from "@/modules/customers/wishlist-seed";
import {
  RECENTLY_VIEWED_PRODUCTS,
  SUGGESTED_PRODUCTS,
  YOU_LIKES_PRODUCTS,
} from "@/modules/landing/data";
import { SHOP_PREVIEW_PRODUCTS } from "@/modules/shop-preview/data";
import { FAVOURITE_PRODUCTS_BY_ID } from "../data";
import { resolveFavouriteProducts, toFavouriteCard } from "../utils";

const FIGMA_ROW_TITLES = [
  "Elegant Women's Dress",
  "Premium Handbag",
  "Minimal Gold Jewelry",
  "Traditional Fashion Outfit",
  "Traditional Fashion Outfit",
];

describe("favourites utils", () => {
  it("maps a catalog product to the shared card shape with a detail link", () => {
    const product = ABAYAS_CATALOG_PRODUCTS[1]!;

    expect(toFavouriteCard(product)).toMatchObject({
      id: product.id,
      title: "Premium Handbag",
      meta: "Size: M . Noor Collection",
      priceDollars: 185,
      compareAtDollars: 185,
      badge: "Popular",
      href: `/abayas/${product.slug}`,
    });
  });

  it("can resolve every product that has a heart button anywhere in the app", () => {
    const likeableProducts = [
      ...SUGGESTED_PRODUCTS,
      ...RECENTLY_VIEWED_PRODUCTS,
      ...YOU_LIKES_PRODUCTS,
      ...ABAYAS_CATALOG_PRODUCTS,
      ...SHOP_PREVIEW_PRODUCTS,
    ];

    for (const { id } of likeableProducts) {
      expect(FAVOURITE_PRODUCTS_BY_ID.get(id)?.id).toBe(id);
    }
  });

  it("links every favourite to an existing abaya detail page", () => {
    const detailHrefs = new Set(
      ABAYAS_CATALOG_PRODUCTS.map(({ slug }) => `/abayas/${slug}`)
    );

    for (const product of FAVOURITE_PRODUCTS_BY_ID.values()) {
      expect(detailHrefs).toContain(product.href);
    }
  });

  it("resolves the default favourites into the four Figma rows, in order", () => {
    const titles = resolveFavouriteProducts(
      DEFAULT_WISHLIST_IDS,
      FAVOURITE_PRODUCTS_BY_ID
    ).map(({ title }) => title);

    expect(titles).toEqual([
      ...FIGMA_ROW_TITLES,
      ...FIGMA_ROW_TITLES,
      ...FIGMA_ROW_TITLES,
      ...FIGMA_ROW_TITLES,
    ]);
  });

  it("skips unknown ids read from storage", () => {
    expect(
      resolveFavouriteProducts(
        ["<script>alert(1)</script>", "suggested-1"],
        FAVOURITE_PRODUCTS_BY_ID
      ).map(({ id }) => id)
    ).toEqual(["suggested-1"]);
  });
});
