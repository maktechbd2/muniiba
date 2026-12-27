/**
 * ALL API endpoints — strings and path builders ONLY.
 * Zero axios, fetch, or framework imports allowed here.
 */
export const API_PATHS = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    refresh: "/auth/refresh",
    me: "/auth/me",
    requestOtp: "/auth/otp/request",
    verifyOtp: "/auth/otp/verify",
    forgotPassword: "/auth/password/forgot",
    resetPassword: "/auth/password/reset",
    bffSession: "/api/auth/session",
  },
  catalog: {
    products: "/catalog/products",
    productBySlug: (slug: string) =>
      `/catalog/products/${encodeURIComponent(slug)}`,
    productReviews: (productId: string) =>
      `/catalog/products/${encodeURIComponent(productId)}/reviews`,
    categories: "/catalog/categories",
    categoryBySlug: (slug: string) =>
      `/catalog/categories/${encodeURIComponent(slug)}`,
    search: "/catalog/search",
  },
  cart: {
    root: "/cart",
    items: "/cart/items",
    itemById: (itemId: string) => `/cart/items/${encodeURIComponent(itemId)}`,
    merge: "/cart/merge",
    clear: "/cart/clear",
  },
  checkout: {
    quote: "/checkout/quote",
    shippingRates: "/checkout/shipping-rates",
    applyCoupon: "/checkout/coupon/apply",
    placeOrder: "/checkout/place-order",
  },
  payments: {
    stripeCheckoutSession: "/payments/stripe/checkout-session",
    stripePaymentIntent: "/payments/stripe/payment-intent",
    statusByOrderId: (orderId: string) =>
      `/orders/${encodeURIComponent(orderId)}/status`,
    refundOrder: (orderId: string) =>
      `/admin/orders/${encodeURIComponent(orderId)}/refund`,
    bffCallback: (provider: string) =>
      `/api/payments/callback/${encodeURIComponent(provider)}`,
  },
  orders: {
    list: "/orders",
    byId: (orderId: string) => `/orders/${encodeURIComponent(orderId)}`,
    status: (orderId: string) => `/orders/${encodeURIComponent(orderId)}/status`,
    track: (orderNumber: string) =>
      `/orders/track/${encodeURIComponent(orderNumber)}`,
    cancel: (orderId: string) => `/orders/${encodeURIComponent(orderId)}/cancel`,
    returns: (orderId: string) => `/orders/${encodeURIComponent(orderId)}/returns`,
    invoice: (orderId: string) => `/orders/${encodeURIComponent(orderId)}/invoice`,
  },
  inventory: {
    stockBySku: (sku: string) => `/inventory/sku/${encodeURIComponent(sku)}`,
    lowStock: "/inventory/low-stock",
    reserve: "/inventory/reservations",
  },
  promotions: {
    coupons: "/promotions/coupons",
    validateCoupon: "/promotions/coupons/validate",
    flashSales: "/promotions/flash-sales",
  },
  customers: {
    profile: "/customers/me",
    addresses: "/customers/me/addresses",
    addressById: (addressId: string) =>
      `/customers/me/addresses/${encodeURIComponent(addressId)}`,
    wishlist: "/customers/me/wishlist",
  },
  admin: {
    analyticsOverview: "/admin/analytics/overview",
    products: "/admin/products",
    orders: "/admin/orders",
    inventory: "/admin/inventory",
    customers: "/admin/customers",
    coupons: "/admin/coupons",
    shipping: "/admin/shipping",
    payments: "/admin/payments",
    cms: "/admin/cms",
    staff: "/admin/staff",
  },
  notifications: {
    list: "/notifications",
    markRead: (id: string) => `/notifications/${encodeURIComponent(id)}/read`,
  },
} as const;
