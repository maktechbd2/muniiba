import type { AddListingStep } from "./types";

export const ADD_LISTING_SEO = {
  TITLE: "Add New Listing",
  DESCRIPTION: "Create a detailed listing for your item.",
} as const;

export const ADD_LISTING_STEP_COPY: Readonly<
  Record<AddListingStep, { readonly title: string; readonly subtitle: string }>
> = {
  photos: {
    title: "Add Photos of Your Item",
    subtitle: "Show buyers what makes your item special.",
  },
  about: {
    title: "Tell Us About Your Item",
    subtitle: "A clear, honest description helps buyers feel confident.",
  },
  category: {
    title: "Choose a Category",
    subtitle: "Select the category that best describes your item.",
  },
  details: {
    title: "Product Details",
    subtitle: "Help buyers understand the fit, feel and modesty of your piece.",
  },
  price: {
    title: "Set Your Price",
    subtitle: "Choose a fair price based on condition, quality and demand.",
  },
};

export const ADD_LISTING_RULES = {
  FIRST_STEP: 0,
  STEP_OFFSET: 1,
  COVER_INDEX: 0,
  MAX_PHOTOS: 8,
  MAX_PHOTO_BYTES: 5 * 1024 * 1024,
  PHOTO_TYPES: ["image/jpeg", "image/png", "image/webp"] as readonly string[],
  PHOTO_ACCEPT: "image/jpeg,image/png,image/webp",
  PHOTO_SIZES: "(max-width: 639px) 45vw, 260px",
  MAX_DESCRIPTION_LENGTH: 1000,
  MAX_ATTRIBUTE_LENGTH: 50,
  FIELD_ID_PREFIX: "new-listing-",
  ERROR_ID_SUFFIX: "-error",
  HINT_ID_SUFFIX: "-hint",
  INVALID_SELECTOR: '[aria-invalid="true"], [data-invalid] input',
} as const;

export const ADD_LISTING_COPY = {
  HEADING: "Add New Listing",
  SUBTITLE: "Create a detailed listing for your item.",
  EYEBROW: "Listing details",
  BACK_CTA: "Back",
  CONTINUE_CTA: "Continue",
  PUBLISH_CTA: "Publish",
  ADD_PHOTO: "Add product photo",
  PHOTO_HINT: "1–8 images · first image is your cover",
  PHOTO_LIST_LABEL: "Selected photos",
  COVER: "Cover",
  MAKE_COVER: "Set cover",
  TIPS_TITLE: "Photo tips",
  TIPS_NOTE:
    "Please upload actual product photos only. Model or human images are not allowed.",
  TITLE_LABEL: "Product title",
  TITLE_PLACEHOLDER: "e.g. Black Open Abaya",
  DESCRIPTION_LABEL: "Description",
  DESCRIPTION_PLACEHOLDER:
    "Elegant black open abaya made from lightweight artisanal crepe. Gently worn and in excellent condition.",
  CATEGORY_LEGEND: "Category",
  PRICE_LABEL: "Listing price (USD)",
  PRICE_PLACEHOLDER: "250",
  REQUIRED: "Required",
  CURRENCY_SYMBOL: "$",
  EARNINGS_TITLE: "Estimated seller earnings",
  PRODUCT_PRICE: "Product price",
  COMMISSION_TIER: "Commission tier",
  COMMISSION: "Commission",
  ESTIMATED_EARNINGS: "Estimated earnings",
  PHOTO_REQUIRED: "Add at least one photo.",
  PHOTO_TYPE_ERROR: "Only JPG, PNG or WebP images are allowed.",
  PHOTO_SIZE_ERROR: "Each photo must be 5 MB or smaller.",
  PHOTO_LIMIT_ERROR: "You can add up to 8 photos.",
  DESCRIPTION_ERROR: "Enter a description.",
  CATEGORY_ERROR: "Choose a category.",
  SIZE_ERROR: "Select a size.",
  CONDITION_ERROR: "Select a condition.",
  TOO_LONG_ERROR: "This is too long.",
} as const;
