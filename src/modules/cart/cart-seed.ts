import { CART_LIMITS } from "./constants";
import type { CartItem } from "./schemas";

const DEMO_ITEM_NUMBERS = [1, 2, 3] as const;
const DEMO_PRICE_MINOR_UNITS = 1200;

function createDemoCartItem(itemNumber: number): CartItem {
  const slug = `demo-plaid-button-up-shirt-${itemNumber}`;
  return {
    productId: slug,
    variantId: "L",
    sku: `${slug}-L`,
    slug,
    name: "Hurley white and black plaid button-up shirt",
    variantLabel: "L",
    imageUrl: "/assets/cart/plaid-button-up-shirt.webp",
    unitPricePaisa: DEMO_PRICE_MINOR_UNITS,
    quantity: CART_LIMITS.MIN_QUANTITY,
    maxStock: CART_LIMITS.MAX_QUANTITY,
    seller: {
      name: "Damien Castaneda",
      handle: "@deesils_treasures",
      avatarUrl: "/assets/cart/seller-damien-castaneda.webp",
    },
  };
}

/** Demo cart for a first visit: the three cards in Figma 101:19258. */
export const DEMO_CART_ITEMS: readonly CartItem[] =
  DEMO_ITEM_NUMBERS.map(createDemoCartItem);
