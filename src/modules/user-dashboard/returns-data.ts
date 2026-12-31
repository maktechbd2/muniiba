export type DisputeStatus =
  | "pending"
  | "underReview"
  | "resolved"
  | "cancelled";

export type DisputeTab = "mine" | "customer";

export type DisputeFilter = "all" | DisputeStatus;

export interface DisputeRecord {
  readonly id: string;
  readonly orderId: string;
  readonly party: string;
  readonly issue: string;
  readonly status: DisputeStatus;
  readonly registeredAt: string;
  readonly tab: DisputeTab;
  readonly description?: string;
  readonly paymentAccount?: string;
  readonly evidenceNames?: readonly string[];
}

export const DEMO_MY_DISPUTES: readonly DisputeRecord[] = [
  {
    id: "DIS-001",
    orderId: "ORD-001",
    party: "Wade Warren",
    issue: "Damaged goods received",
    status: "pending",
    registeredAt: "2026-05-01",
    tab: "mine",
  },
  {
    id: "DIS-002",
    orderId: "ORD-002",
    party: "Kathryn Murphy",
    issue: "Late delivery - 5 days overdue",
    status: "underReview",
    registeredAt: "2026-04-30",
    tab: "mine",
  },
  {
    id: "DIS-003",
    orderId: "ORD-002",
    party: "Eleanor Pena",
    issue: "Damaged goods received",
    status: "resolved",
    registeredAt: "2026-04-29",
    tab: "mine",
  },
  {
    id: "DIS-004",
    orderId: "ORD-002",
    party: "Ronald Richards",
    issue: "Late delivery - 5 days overdue",
    status: "resolved",
    registeredAt: "2026-04-28",
    tab: "mine",
  },
  {
    id: "DIS-005",
    orderId: "ORD-003",
    party: "Annette Black",
    issue: "Damaged goods received",
    status: "underReview",
    registeredAt: "2026-04-27",
    tab: "mine",
  },
  {
    id: "DIS-006",
    orderId: "ORD-004",
    party: "Theresa Webb",
    issue: "Late delivery - 5 days overdue",
    status: "pending",
    registeredAt: "2026-04-30",
    tab: "mine",
  },
];

export const DEMO_CUSTOMER_DISPUTES: readonly DisputeRecord[] = [
  {
    id: "CUS-001",
    orderId: "ORD-008",
    party: "Ayesha Rahman",
    issue: "Size does not match the listing",
    status: "pending",
    registeredAt: "2026-05-02",
    tab: "customer",
  },
  {
    id: "CUS-002",
    orderId: "ORD-009",
    party: "Nadia Karim",
    issue: "Refund requested after return",
    status: "underReview",
    registeredAt: "2026-04-26",
    tab: "customer",
  },
];

export const DEMO_DISPUTES: readonly DisputeRecord[] = [
  ...DEMO_MY_DISPUTES,
  ...DEMO_CUSTOMER_DISPUTES,
];
