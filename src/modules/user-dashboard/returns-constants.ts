export const RETURNS_SEO = {
  TITLE: "Return & Refund",
  DESCRIPTION: "Manage disputes, returns, and resolution cases.",
} as const;

export const RETURNS_IDS = {
  HEADING: "returns-heading",
  FILTER: "returns-status-filter",
  ORDER: "returns-order-id",
  PARTY: "returns-party",
  ISSUE: "returns-issue",
} as const;

export const RETURNS_COPY = {
  HEADING: "Disputes Resolution",
  NAV_LABEL: "Return & Refund",
  SUBTITLE: "Manage disputes,returns,and resolution cases",
  MY_REQUEST: "My Request",
  CUSTOMER_REQUEST: "Customer Request",
  SORT_BY: "SORT BY:",
  FILTER_ARIA: "Sort by status",
  ALL_STATUS: "All Status",
  NEW_DISPUTE: "New Dispute",
  TABLE_LABEL: "Disputes",
  DISPUTE_ID: "Dispute ID",
  ORDER_ID: "Order ID",
  SUPPLIER: "Supplier",
  CUSTOMER: "Customer",
  ISSUE: "Issue",
  STATUS: "STATUS",
  REGISTERED: "REGISTERED",
  ACTION: "ACTION",
  VIEW_DETAILS: "View Details",
  CANCEL: "Cancel",
  DELETE: "Delete",
  PREVIOUS: "Previous",
  NEXT: "Next",
  PAGINATION_LABEL: "Dispute pages",
  EMPTY: "No disputes found for this status.",
  SHOW_ALL: "Show all disputes",
  DETAILS_TITLE: "Dispute",
  NEW_TITLE: "New Dispute",
  NEW_DESCRIPTION: "Open a return or refund case for an order.",
  SUBMIT: "Submit Dispute",
  CLOSE: "Close",
  ORDER_REQUIRED: "Enter an order ID.",
  PARTY_REQUIRED: "Enter a name.",
  ISSUE_REQUIRED: "Enter the issue.",
  CANCEL_TITLE: "Cancel This Dispute?",
  CANCEL_DESCRIPTION:
    "Are you sure you want to cancel this dispute? The case will be marked as cancelled.",
  KEEP_CANCEL: "Keep Dispute",
  CONFIRM_CANCEL: "Cancel Dispute",
  DELETE_TITLE: "Delete This Dispute?",
  DELETE_DESCRIPTION:
    "Are you sure you want to delete this dispute? It will be removed from the list.",
  KEEP_DELETE: "Keep Dispute",
  CONFIRM_DELETE: "Delete Dispute",
  CREATED: "Dispute created.",
  CANCELLED: "Dispute cancelled.",
  DELETED: "Dispute deleted.",
} as const;

export const RETURNS_STATUS_LABELS = {
  pending: "Pending",
  underReview: "Under Review",
  resolved: "Resolved",
  cancelled: "Cancelled",
} as const;

export const RETURNS_RULES = {
  PAGE_SIZE: 6,
  FIRST_PAGE: 1,
  PAGE_STEP: 1,
  MENU_OFFSET: 8,
  MENU_PADDING: 12,
  MENU_SETTLE_MS: 0,
  ID_PAD: 3,
  ID_PREFIX: "DIS-",
  CUSTOMER_PREFIX: "CUS-",
  ALL_FILTER: "all",
  REGISTERED_ON: "2026-12-31",
} as const;

export const RETURNS_SIZES = {
  DOTS_PX: 24,
  CHEVRON_PX: 21,
  PLUS_PX: 24,
} as const;

export const RETURNS_ASSETS = {
  DOTS: "/assets/user-dashboard/dispute-dots.svg",
  CHEVRON: "/assets/user-dashboard/dispute-chevron.svg",
  PLUS: "/assets/user-dashboard/dispute-plus.svg",
} as const;

export const RETURNS_FILTERS = [
  { value: "all", label: RETURNS_COPY.ALL_STATUS },
  { value: "pending", label: RETURNS_STATUS_LABELS.pending },
  { value: "underReview", label: RETURNS_STATUS_LABELS.underReview },
  { value: "resolved", label: RETURNS_STATUS_LABELS.resolved },
  { value: "cancelled", label: RETURNS_STATUS_LABELS.cancelled },
] as const;
