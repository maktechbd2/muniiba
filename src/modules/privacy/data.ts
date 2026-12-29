import type { PrivacySectionContent } from "./types";

const PAYMENT_NOTE =
  "Payments are processed through Stripe. Labiso uses Stripe Connect for seller payment onboarding and payouts. Labiso does not directly handle sellers' bank account details.";

/** Figma repeats the payment note in section 03 and stacks leftover dividers at the end. */
export const PRIVACY_SECTIONS: readonly PrivacySectionContent[] = [
  {
    id: "introduction",
    title: "Introduction",
    dividedAfter: true,
    blocks: [
      {
        kind: "paragraphs",
        paragraphs: [
          "Welcome to Labiso!",
          "At Labiso, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and share information when you access or use our website and marketplace.",
          "By using Labiso, you acknowledge that you have read and understood this Privacy Policy.",
        ],
      },
    ],
  },
  {
    id: "collect",
    title: "Information We Collect",
    blocks: [
      {
        kind: "subsection",
        heading: "Account Information",
        items: [
          "Full name",
          "Email address",
          "Profile photo",
          "Shop name and seller bio",
          "Login and account details",
        ],
      },
      {
        kind: "subsection",
        heading: "Profile & Listing Information",
        items: [
          "Product photos and descriptions",
          "Product size, condition, color, and other listing details",
          "Seller ratings and reviews",
          "Followers and saved items",
        ],
      },
      {
        kind: "subsection",
        heading: "Order & Shipping Information",
        items: [
          "Shipping address",
          "Purchase and order history",
          "Order status and tracking information",
          "Shipping details provided by sellers",
        ],
      },
      {
        kind: "subsection",
        heading: "Communication Information",
        items: [
          "Messages exchanged between buyers and sellers",
          "Customer support enquiries",
          "Reports submitted about users or listings",
        ],
      },
      {
        kind: "subsection",
        heading: "Payment Information",
        paragraphs: [PAYMENT_NOTE],
      },
    ],
  },
  {
    id: "usage",
    title: "How We Use Your Information",
    dividedAfter: true,
    blocks: [
      {
        kind: "subsection",
        heading: "We use collected information to:",
        items: [
          "Create and manage user accounts.",
          "Enable buyers and sellers to use the marketplace.",
          "Process purchases and facilitate seller payouts.",
          "Manage orders, shipping, and tracking.",
          "Enable communication between buyers and sellers.",
          "Display product listings, seller profiles, and reviews.",
          "Send important order and account notifications.",
          "Review reported users and listings.",
          "Improve website performance and user experience.",
          "Maintain platform security and prevent misuse.",
        ],
      },
      {
        kind: "subsection",
        heading: "Payment Information",
        paragraphs: [PAYMENT_NOTE],
      },
    ],
  },
  {
    id: "sharing",
    title: "How We Share Your Information",
    blocks: [
      {
        kind: "labeled",
        lead: [
          "We do not sell your personal information.",
          "We may share relevant information with trusted service providers when necessary to operate Labiso, including:",
        ],
        entries: [
          {
            label: "Stripe",
            text: "To process payments, complete seller onboarding, and facilitate payouts.",
          },
          {
            label: "Shipping & Tracking Providers",
            text: "To support shipment tracking and delivery updates.",
          },
          {
            label: "Website & Technology Providers",
            text: "To host, operate, maintain, and secure the Labiso platform.",
          },
          {
            label: "Other Users",
            text: "Certain information, such as seller names, shop profiles, product listings, ratings, and reviews, may be visible to other users.",
          },
        ],
        close:
          "We may also disclose information when required by law or when necessary to protect Labiso, its users, or the rights of others.",
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies & Website Analytics",
    blocks: [
      {
        kind: "paragraphs",
        paragraphs: [
          "Labiso may use cookies and similar technologies to support website functionality, remember preferences, understand website usage, and improve the user experience.",
          "We may also use analytics and error-monitoring tools to understand website performance and identify technical issues.",
          "Further details about the cookies and analytics technologies used will be provided as these tools are implemented.",
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Data Security",
    blocks: [
      {
        kind: "paragraphs",
        paragraphs: [
          "We take reasonable measures to protect your personal information from unauthorized access, misuse, alteration, or disclosure.",
          "However, no online platform or electronic transmission can be guaranteed to be completely secure.",
          "We encourage users to protect their login credentials and notify us if they suspect unauthorized access to their accounts.",
        ],
      },
    ],
  },
  {
    id: "retention",
    title: "Data Retention",
    blocks: [
      {
        kind: "paragraphs",
        paragraphs: [
          "We retain personal information for as long as reasonably necessary to operate the marketplace, provide our services, maintain transaction records, resolve disputes, and meet applicable legal obligations.",
          "If you request account deletion, we may remove your personal profile information while retaining certain transaction or order records where necessary or legally required.",
        ],
      },
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Services",
    blocks: [
      {
        kind: "paragraphs",
        paragraphs: [
          "Labiso may use third-party services to support payments, website hosting, authentication, analytics, and other platform operations.",
          "These services may process information according to their own privacy policies and terms.",
          "We encourage users to review the privacy policies of relevant third-party providers.",
        ],
      },
    ],
  },
  {
    id: "children",
    title: "Children's Privacy",
    dividedAfter: true,
    blocks: [
      {
        kind: "paragraphs",
        paragraphs: [
          "Labiso is not intended for children under the age required to independently consent to online services under applicable law.",
          "We do not knowingly collect personal information from children where such collection is prohibited by applicable law. If we become aware of such information being collected improperly, we will take appropriate steps.",
        ],
      },
    ],
  },
];
