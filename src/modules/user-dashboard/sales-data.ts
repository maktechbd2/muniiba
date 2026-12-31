import { DASHBOARD_ASSETS, DEMO_PROFILE, ORDER_STATUS_LABELS } from "./constants";
import { SALES_COPY } from "./sales-constants";
import {
  DASHBOARD_ORDER_STATUSES,
  type DashboardOrderStatus,
  type OrderFilterOption,
  type SaleOrder,
} from "./types";

export const SALES_FILTERS: readonly OrderFilterOption[] = [
  { value: "all", label: SALES_COPY.ALL_STATUS },
  ...DASHBOARD_ORDER_STATUSES.map((status) => ({
    value: status,
    label: ORDER_STATUS_LABELS[status],
  })),
];

type DemoSaleRow = readonly [
  name: string,
  email: string,
  items: number,
  totalMinor: number,
  status: DashboardOrderStatus,
  date: string,
];

const FIRST_NUMBER = 1001;
const SHIPPING_MINOR = 1000;
const PLACED_TIME = "T15:42:00Z";
const DELIVERY_DAYS = 4;
const ISO_DATE_START = 0;
const ISO_DATE_LENGTH = 10;
const PRODUCT = "Zahra Embroidered Open Silk Abaya";

/** The first six rows follow Figma 215:9017 with unique IDs. */
const DEMO_SALE_ROWS: readonly DemoSaleRow[] = [
  ["John Doe", "john", 2, 45000, "paid", "2026-05-01"],
  ["Jane Smith", "jane", 5, 32000, "paid", "2026-04-30"],
  ["Mike Johnson", "mike", 2, 18000, "shipped", "2026-04-29"],
  ["Amina Khan", "amina", 4, 56000, "shipped", "2026-04-28"],
  ["Sarah Wilson", "sarah", 1, 9500, "cancelled", "2026-04-27"],
  ["Tom Brown", "tom", 1, 9500, "completed", "2026-04-26"],
  ["Layla Ahmed", "layla", 2, 24000, "paid", "2026-04-25"],
  ["Noor Hassan", "noor", 1, 18500, "shipped", "2026-04-24"],
  ["Hana Yusuf", "hana", 3, 31000, "completed", "2026-04-23"],
  ["Maryam Ali", "maryam", 2, 21000, "completed", "2026-04-22"],
  ["Zainab Omar", "zainab", 1, 16000, "cancelled", "2026-04-21"],
  ["Fatima Noor", "fatima", 4, 49000, "completed", "2026-04-20"],
  ["Aisha Rahman", "aisha", 2, 27000, "completed", "2026-04-19"],
  ["Sofia Malik", "sofia", 1, 15000, "completed", "2026-04-18"],
];

function addDays(isoDate: string, days: number): string {
  const date = new Date(isoDate);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(ISO_DATE_START, ISO_DATE_LENGTH);
}

function buildDemoSale(
  [name, email, items, totalMinor, status, date]: DemoSaleRow,
  index: number
): SaleOrder {
  const reference = `ORD-${FIRST_NUMBER + index}`;
  const subtotal = totalMinor - SHIPPING_MINOR;
  const unitMinor = subtotal / items;
  return {
    id: reference,
    reference,
    title: PRODUCT,
    seller: DEMO_PROFILE.name,
    purchasedAt: date,
    placedAt: `${date}${PLACED_TIME}`,
    estimatedDelivery: addDays(date, DELIVERY_DAYS),
    itemCount: items,
    totalMinor,
    shippingMinor: SHIPPING_MINOR,
    paymentMethod: "Visa ending in 4218",
    status,
    imageSrc: DASHBOARD_ASSETS.ORDER_ITEM_1,
    trackingId: reference,
    customer: {
      name,
      email: `${email}@example.com`,
      phone: "+123 765 3490",
      region: "America",
      city: "America",
      zipCode: "095764",
      address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
    },
    lines: [
      {
        id: `${reference}-1`,
        product: PRODUCT,
        category: "Abaya",
        color: "Red",
        size: "M",
        quantity: items,
        unitMinor,
      },
    ],
  };
}

export const DEMO_SALES: readonly SaleOrder[] =
  DEMO_SALE_ROWS.map(buildDemoSale);
