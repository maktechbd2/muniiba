import {
  NOTIFICATIONS_COPY,
  NOTIFICATIONS_RULES,
} from "./notifications-constants";

export interface DashboardNotification {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly timeLabel: string;
  readonly isUnread: boolean;
}

const SHIPPED_BODY =
  "Your order #LB10220 has been marked as shipped. The buyer can now track their delivery.";

const FEATURED_NOTIFICATIONS: readonly Omit<DashboardNotification, "id">[] = [
  {
    title: "New Order Received",
    body: 'You have received a new order for "Elegant Black Abaya". Review the order and prepare it for shipment.',
    timeLabel: NOTIFICATIONS_COPY.TIME,
    isUnread: true,
  },
  {
    title: "New Message",
    body: 'Sarah Johnson sent you a new message about your listing "Modest Beige Dress".',
    timeLabel: NOTIFICATIONS_COPY.TIME,
    isUnread: true,
  },
  {
    title: "Order Cancelled",
    body: 'The buyer cancelled their order for "Premium Navy Hijab" within the cancellation window.',
    timeLabel: NOTIFICATIONS_COPY.TIME,
    isUnread: true,
  },
  {
    title: "Refund Request Received",
    body: 'A buyer has submitted a refund request for "Floral Maxi Dress". Please review the request.',
    timeLabel: NOTIFICATIONS_COPY.TIME,
    isUnread: false,
  },
];

const SHIPPED_NOTIFICATIONS: readonly Omit<DashboardNotification, "id">[] =
  Array.from({ length: NOTIFICATIONS_RULES.SHIPPED_REPEAT }, () => ({
    title: "Order Shipped Successfully",
    body: SHIPPED_BODY,
    timeLabel: NOTIFICATIONS_COPY.TIME,
    isUnread: false,
  }));

/** Figma 251:7245 lists 11 rows: 3 unread, then 8 read items. */
export const DEMO_NOTIFICATIONS: readonly DashboardNotification[] = [
  ...FEATURED_NOTIFICATIONS,
  ...SHIPPED_NOTIFICATIONS,
].map((item, index) => ({
  ...item,
  id: `notification-${String(index + 1).padStart(2, "0")}`,
}));
