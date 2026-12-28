import { CART_CURRENCY } from "@/modules/cart/constants";
import type { CartItem } from "@/modules/cart/schemas";
import { buildSellerHandle } from "@/modules/cart/utils";
import { toMinorUnits } from "@/shared/utils/money";
import { ABAYA_DETAILS_COUNTS } from "./constants";
import type {
  AbayaColorOption,
  AbayaDetailProduct,
  AbayaSizeOption,
} from "./types";

export interface AbayaCartSelection {
  readonly color: AbayaColorOption;
  readonly size: AbayaSizeOption;
  readonly quantity: number;
}

export function createDetailCartItem(
  product: AbayaDetailProduct,
  { color, size, quantity }: AbayaCartSelection
): CartItem {
  const variantId = `${size.code}-${color.id}`;

  return {
    productId: product.id,
    variantId,
    sku: `${product.slug}-${variantId}`,
    slug: product.slug,
    name: product.title,
    variantLabel: `${size.code} · ${color.name}`,
    imageUrl: product.gallery[ABAYA_DETAILS_COUNTS.INITIAL_INDEX]?.src,
    unitPricePaisa: toMinorUnits(product.price, CART_CURRENCY),
    quantity,
    maxStock: ABAYA_DETAILS_COUNTS.MAX_QUANTITY,
    seller: {
      name: product.seller.name,
      handle: buildSellerHandle(product.seller.name),
      avatarUrl: product.seller.avatarSrc,
    },
  };
}
