export const siteConfig = {
  name: "Muniiba",
  tagline: "Modern E-Commerce Experience",
  description: "Muniiba online store with fast delivery across Bangladesh.",
  currency: {
    code: "BDT" as const,
    symbol: "৳",
    minorUnit: 100, // 1 BDT = 100 paisa (all money stored as integer paisa)
  },
  locales: ["bn", "en"] as const,
  defaultLocale: "bn" as const,
  localeCookieName: "NEXT_LOCALE",
  shipping: {
    insideDhakaPaisa: 6000, // ৳60.00
    outsideDhakaPaisa: 12000, // ৳120.00
    freeShippingThresholdPaisa: 250000, // ৳2,500.00
  },
  support: {
    phone: "+8801700000000",
    email: "support@muniiba.com",
  },
} as const;

export type SiteLocale = (typeof siteConfig.locales)[number];
