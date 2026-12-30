import { describe, expect, it } from "vitest";
import { ABAYAS_CATALOG_PRODUCTS } from "@/modules/abayas/data";
import { LANDING_ASSETS } from "@/modules/landing/constants";
import { ABAYA_DETAILS_COUNTS } from "../constants";
import {
  ABAYA_DETAIL_COLORS,
  ABAYA_DETAIL_GALLERY,
  ABAYA_DETAIL_SIZES,
  ABAYA_GARMENT_SPECS,
  MORE_FROM_SELLER_PRODUCTS,
  YOU_MIGHT_ALSO_LIKE_PRODUCTS,
} from "../data";
import {
  sanitizeSellerMessage,
  sellerMessageSchema,
} from "../schema";
import {
  clampAbayaQuantity,
  formatQuantityDisplay,
  resolveAbayaDetailBySlug,
  resolveCatalogDetailSlug,
} from "../utils";

describe("abayas-details utilities & data integrity", () => {
  it("formats quantities with leading zero below 10 and clamps within bounds", () => {
    expect(formatQuantityDisplay(1)).toBe("01");
    expect(formatQuantityDisplay(9)).toBe("09");
    expect(formatQuantityDisplay(10)).toBe("10");

    expect(clampAbayaQuantity(0)).toBe(ABAYA_DETAILS_COUNTS.MIN_QUANTITY);
    expect(clampAbayaQuantity(-5)).toBe(ABAYA_DETAILS_COUNTS.MIN_QUANTITY);
    expect(clampAbayaQuantity(99)).toBe(ABAYA_DETAILS_COUNTS.MAX_QUANTITY);
    expect(clampAbayaQuantity(4)).toBe(4);
  });

  it("matches Figma 85:8909 counts for gallery, specs, swatches, sizes, and recommendation shelves", () => {
    expect(ABAYA_DETAIL_GALLERY).toHaveLength(
      ABAYA_DETAILS_COUNTS.GALLERY_IMAGES
    );
    expect(ABAYA_GARMENT_SPECS).toHaveLength(
      ABAYA_DETAILS_COUNTS.SPECIFICATIONS
    );
    expect(ABAYA_DETAIL_COLORS).toHaveLength(
      ABAYA_DETAILS_COUNTS.COLOR_OPTIONS
    );
    expect(ABAYA_DETAIL_SIZES).toHaveLength(ABAYA_DETAILS_COUNTS.SIZE_OPTIONS);
    expect(MORE_FROM_SELLER_PRODUCTS).toHaveLength(
      ABAYA_DETAILS_COUNTS.RECOMMENDATION_CARDS
    );
    expect(YOU_MIGHT_ALSO_LIKE_PRODUCTS).toHaveLength(
      ABAYA_DETAILS_COUNTS.RECOMMENDATION_CARDS
    );

    const xxlOption = ABAYA_DETAIL_SIZES.find((size) => size.code === "XXL");
    expect(xxlOption?.isAvailable).toBe(false);
  });

  it("resolves catalog slugs to product details and falls back cleanly for unknown slugs", () => {
    const known = resolveAbayaDetailBySlug("abaya-elegant-womens-dress-1");
    expect(known.title).toBe("Elegant Women's Dress");
    expect(known.price).toBe(185);
    expect(known.gallery[0]?.src).toBe(LANDING_ASSETS.PRODUCT_DRESS);

    const featured = resolveAbayaDetailBySlug(
      "abaya-traditional-fashion-outfit-a-1"
    );
    expect(featured.title).toBe("Traditional Fashion Outfit");
    expect(featured.gallery[0]?.src).toBe(LANDING_ASSETS.PRODUCT_TRADITIONAL);
    expect(featured.gallery).toHaveLength(ABAYA_DETAIL_GALLERY.length);

    const fallback = resolveAbayaDetailBySlug("unknown-abaya-slug");
    expect(fallback.title).toBe("Traditional Fashion Outfit");
    expect(fallback.gallery[0]?.src).toBe(
      ABAYAS_CATALOG_PRODUCTS.find(
        (product) => product.slug === "abaya-traditional-fashion-outfit-a-1"
      )?.imageSrc
    );
  });

  it("maps a home card slug onto the matching catalog detail slug", () => {
    expect(resolveCatalogDetailSlug("elegant-womens-dress")).toBe(
      "abaya-elegant-womens-dress-1"
    );
    expect(resolveCatalogDetailSlug("abaya-premium-handbag-2")).toBe(
      "abaya-premium-handbag-2"
    );
  });
});

describe("seller message XSS sanitization & Zod validation", () => {
  it("strips HTML tags, control characters, and trims whitespace", () => {
    expect(
      sanitizeSellerMessage(
        "<script>alert(1)</script>  Is this abaya lined?\u0000  "
      )
    ).toBe("alert(1) Is this abaya lined?");
  });

  it("rejects empty/short messages and oversized messages", () => {
    expect(sellerMessageSchema.safeParse({ message: "hi" }).success).toBe(
      false
    );
    expect(
      sellerMessageSchema.safeParse({
        message: "a".repeat(ABAYA_DETAILS_COUNTS.MAX_MESSAGE_LENGTH + 10),
      }).success
    ).toBe(false);
    expect(
      sellerMessageSchema.safeParse({
        message: "Hello! Could you confirm the sleeve length for size M?",
      }).success
    ).toBe(true);
  });
});
