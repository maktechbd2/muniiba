/**
 * Central TanStack Query v5 Key Registry.
 * Keep ALL query keys here so cache invalidation stays predictable across modules.
 */
export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    me: () => [...queryKeys.auth.all, "me"] as const,
  },
  catalog: {
    all: ["catalog"] as const,
    products: (filters?: Record<string, unknown>) =>
      [...queryKeys.catalog.all, "products", filters ?? {}] as const,
    product: (slug: string) =>
      [...queryKeys.catalog.all, "product", slug] as const,
    categories: () => [...queryKeys.catalog.all, "categories"] as const,
    category: (slug: string) =>
      [...queryKeys.catalog.all, "category", slug] as const,
    reviews: (productId: string) =>
      [...queryKeys.catalog.all, "reviews", productId] as const,
  },
  cart: {
    all: ["cart"] as const,
    current: () => [...queryKeys.cart.all, "current"] as const,
  },
  checkout: {
    all: ["checkout"] as const,
    quote: (payload?: Record<string, unknown>) =>
      [...queryKeys.checkout.all, "quote", payload ?? {}] as const,
    shippingRates: (district?: string) =>
      [...queryKeys.checkout.all, "shipping-rates", district ?? "all"] as const,
  },
  payments: {
    all: ["payments"] as const,
    status: (orderId: string) =>
      [...queryKeys.payments.all, "status", orderId] as const,
  },
  orders: {
    all: ["orders"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.orders.all, "list", filters ?? {}] as const,
    detail: (orderId: string) =>
      [...queryKeys.orders.all, "detail", orderId] as const,
    track: (orderNumber: string) =>
      [...queryKeys.orders.all, "track", orderNumber] as const,
  },
  inventory: {
    all: ["inventory"] as const,
    sku: (sku: string) => [...queryKeys.inventory.all, "sku", sku] as const,
    lowStock: () => [...queryKeys.inventory.all, "low-stock"] as const,
  },
  promotions: {
    all: ["promotions"] as const,
    coupons: () => [...queryKeys.promotions.all, "coupons"] as const,
    flashSales: () => [...queryKeys.promotions.all, "flash-sales"] as const,
  },
  customers: {
    all: ["customers"] as const,
    profile: () => [...queryKeys.customers.all, "profile"] as const,
    addresses: () => [...queryKeys.customers.all, "addresses"] as const,
    wishlist: () => [...queryKeys.customers.all, "wishlist"] as const,
  },
  analytics: {
    all: ["analytics"] as const,
    overview: (range?: string) =>
      [...queryKeys.analytics.all, "overview", range ?? "30d"] as const,
  },
  notifications: {
    all: ["notifications"] as const,
    list: () => [...queryKeys.notifications.all, "list"] as const,
  },
} as const;
