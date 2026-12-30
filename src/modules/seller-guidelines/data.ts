import {
  Banknote,
  Camera,
  CircleCheck,
  FileText,
  Shapes,
  Shirt,
  Store,
  Tag,
  Truck,
  UserPlus,
  Wallet,
} from "lucide-react";
import { RulerHorizontal } from "./icons";
import type { GuideItem, IllustratedGuideItem, OrderGroup } from "./types";

export const STEPS: readonly IllustratedGuideItem[] = [
  {
    title: "Create Your Account",
    description: [
      "Sign up and create your Labiso seller account in minutes to begin your onboarding.",
    ],
    icon: UserPlus,
  },
  {
    title: "Complete Your Profile",
    description: [
      "Add your store name, profile image, and relevant business information for buyer",
      "transparency.",
    ],
    icon: Store,
  },
  {
    title: "Set Up Payments",
    description: [
      "Complete your Stripe Connect",
      "onboarding securely to receive",
      "automatic and compliant payouts.",
    ],
    icon: Wallet,
  },
  {
    title: "Prepare Your Store",
    description: [
      "Get ready to showcase your fashion collection with high quality photographs and details.",
    ],
    icon: Shirt,
  },
];

export const GUIDELINES: readonly IllustratedGuideItem[] = [
  {
    title: "High-Quality Photos",
    description: [
      "Upload clear and attractive product images",
      "captured in natural light showing true draping",
      "and texture.",
    ],
    icon: Camera,
  },
  {
    title: "Accurate Descriptions",
    description: [
      "Provide honest and detailed product",
      "information regarding fit, opacity, fabric",
      "handfeel, and origins.",
    ],
    icon: FileText,
  },
  {
    title: "Correct Categories",
    description: [
      "Choose the most relevant product category",
      "and silhouette tags to help customers find",
      "your creations seamlessly.",
    ],
    icon: Shapes,
  },
  {
    title: "Product Details",
    description: [
      "Include size, color, material, condition, and",
      "other relevant attributes such as garment",
      "length and lining details.",
    ],
    icon: RulerHorizontal,
  },
  {
    title: "Item Condition",
    description: [
      "Clearly identify whether your item is brand",
      "new or pre-loved, documenting any minor",
      "wear openly.",
    ],
    icon: CircleCheck,
  },
  {
    title: "Fair Pricing",
    description: [
      "Set clear and accurate prices for your",
      "products reflecting craftsmanship, rarity, and",
      "current market fair value.",
    ],
    icon: Tag,
  },
];

export const ORDER_GROUPS: readonly OrderGroup[] = [
  {
    id: "seller-guidelines-shipping",
    title: "Orders & Shipping",
    icon: Truck,
    rules: [
      [
        "Manage incoming customer orders proactively through your",
        "dedicated atelier dashboard.",
      ],
      [
        "Prepare and ship products responsibly using protective and",
        "sustainable garment packaging.",
      ],
      [
        "Add tracking information immediately after shipping to validate",
        "order dispatch.",
      ],
      [
        "Keep buyers updated throughout the delivery process to maintain",
        "trust and high ratings.",
      ],
    ],
  },
  {
    id: "seller-guidelines-payouts",
    title: "Payments & Payouts",
    icon: Banknote,
    rules: [
      [
        "Buyer payments are securely processed through Stripe encrypted",
        "infrastructure.",
      ],
      [
        "Sellers must complete Stripe Connect onboarding to enable direct",
        "routing of earnings.",
      ],
      [
        "Payments are released after delivery confirmation or automatically",
        "3 days after tracking shows delivered if the buyer takes no action.",
      ],
      [
        "Applicable marketplace commission is deducted automatically",
        "before the seller receives the remaining amount.",
      ],
    ],
  },
];

/** Ordered down the first column, then down the second. */
export const TRUST_PRACTICES: readonly GuideItem[] = [
  {
    title: "Accurate Product Information",
    description: [
      "Always provide truthful and comprehensive specifications for each",
      "listed item.",
    ],
  },
  {
    title: "Professional Communication",
    description: [
      "Maintain respectful and courteous interactions across all buyer",
      "touchpoints.",
    ],
  },
  {
    title: "Responsible Fulfillment",
    description: [
      "Fulfill orders responsibly and package garments securely to prevent",
      "transit damage.",
    ],
  },
  {
    title: "Genuine Product Photos",
    description: [
      "Upload authentic, unmanipulated photographs representing actual",
      "garments.",
    ],
  },
  {
    title: "Timely Responses",
    description: [
      "Respond promptly to customer questions regarding sizing, fabric, and",
      "shipment.",
    ],
  },
  {
    title: "Dedicated Labiso Support",
    description: [
      "Contact Labiso support promptly if you encounter any order-related",
      "inquiries.",
    ],
  },
];
