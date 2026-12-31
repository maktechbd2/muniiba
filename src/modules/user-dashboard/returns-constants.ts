export const RETURNS_SEO = {
  TITLE: "Return & Refund",
  DESCRIPTION: "Manage disputes, returns, and resolution cases.",
} as const;

export const RETURNS_DETAILS_SEO = {
  TITLE: "Dispute Details",
  DESCRIPTION: "Review dispute information, evidence, and the communication thread.",
} as const;

export const RETURNS_IDS = {
  HEADING: "returns-heading",
  FILTER: "returns-status-filter",
  ORDER: "returns-order-id",
  ISSUE_TYPE: "returns-issue-type",
  PAYMENT: "returns-payment-account",
  DESCRIPTION: "returns-description",
  EVIDENCE: "returns-evidence",
  COMPOSER: "returns-thread-composer",
  ATTACH: "returns-thread-attach",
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
  INFO_TITLE: "Dispute Information",
  INFO_SUBTITLE: "Details about the raised issue",
  DESCRIPTION_TITLE: "Description",
  EVIDENCE_TITLE: "Evidence (2)",
  STATUS_LABEL: "Status",
  CREATED_LABEL: "Created",
  THREAD_TITLE: "Communication Thread",
  COMPOSER_PLACEHOLDER: "Type your message...",
  COMPOSER_LABEL: "Message",
  ATTACH: "Attach file",
  SEND: "Send message",
  ITEM_ISSUE: "Damaged Item",
  ORDER_PREFIX: "Order ID:",
  DETAILS_DESCRIPTION:
    "The materials delivered show significant structural damage. The marble slabs have visible cracks, and the wooden beams are not cut to the specified dimensions.",
  DETAILS_ORDER_ID: "ORD-5521",
  DETAILS_STATUS: "UNDER REVIEW",
  DETAILS_CREATED: "3/15/2024, PM",
  SENT: "Message sent.",
  NEW_TITLE: "Raise a New Dispute",
  NEW_DESCRIPTION:
    "Provide details about the issue you're experiencing with your order.",
  SELECT_ORDER: "Select Order",
  ORDER_PLACEHOLDER: "Choose an order to dispute",
  ISSUE_TYPE: "Issue Type",
  ISSUE_PLACEHOLDER: "What is the problem?",
  PAYMENT_ACCOUNT: "Payment Account Number",
  DESCRIPTION: "Description",
  DESCRIPTION_PLACEHOLDER: "Please describe the issue in detail...",
  EVIDENCE_UPLOAD: "Evidence (Photos/Videos)",
  UPLOAD_PROMPT: "Click to upload or drag and drop",
  UPLOAD_HINT: "PNG, JPG, MP4 up to 10MB",
  SUBMIT: "Submit Dispute",
  CLOSE: "Close",
  ORDER_REQUIRED: "Choose an order to dispute.",
  ISSUE_TYPE_REQUIRED: "Enter the issue type.",
  PAYMENT_REQUIRED: "Enter a payment account number.",
  DESCRIPTION_REQUIRED: "Describe the issue.",
  EVIDENCE_INVALID: "Upload PNG, JPG, or MP4 files up to 10MB.",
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
  MAX_MESSAGE_LENGTH: 500,
  MAX_EVIDENCE_BYTES: 10 * 1024 * 1024,
} as const;

export const RETURNS_EVIDENCE_TYPES = [
  "image/png",
  "image/jpeg",
  "video/mp4",
] as const;

export const RETURNS_EVIDENCE_ACCEPT = ".png,.jpg,.jpeg,.mp4,image/png,image/jpeg,video/mp4";

export const RETURNS_SIZES = {
  DOTS_PX: 24,
  CHEVRON_PX: 21,
  PLUS_PX: 24,
  ATTACH_PX: 24,
  SEND_WIDTH_PX: 22,
  SEND_HEIGHT_PX: 25,
  ITEM_WIDTH_PX: 183,
  ITEM_HEIGHT_PX: 141,
  ERROR_PX: 24,
  ORDER_ARROW_WIDTH_PX: 12,
  ORDER_ARROW_HEIGHT_PX: 24,
  UPLOAD_PX: 44,
} as const;

export const RETURNS_ASSETS = {
  DOTS: "/assets/user-dashboard/dispute-dots.svg",
  CHEVRON: "/assets/user-dashboard/dispute-chevron.svg",
  PLUS: "/assets/user-dashboard/dispute-plus.svg",
  MARBLE: "/assets/user-dashboard/dispute-item-marble.png",
  GRANITE: "/assets/user-dashboard/dispute-item-granite.png",
  EVIDENCE_WOOD: "/assets/user-dashboard/dispute-evidence-wood.png",
  EVIDENCE_ROOF: "/assets/user-dashboard/dispute-evidence-roof.png",
  ATTACH: "/assets/user-dashboard/dispute-attach.svg",
  SEND: "/assets/user-dashboard/dispute-send.svg",
  THREAD_LINE: "/assets/user-dashboard/dispute-thread-line.svg",
  ERROR: "/assets/user-dashboard/dispute-error.svg",
  ORDER_ARROW: "/assets/user-dashboard/dispute-order-arrow.svg",
  UPLOAD: "/assets/user-dashboard/dispute-upload.svg",
} as const;

export const RETURNS_FILTERS = [
  { value: "all", label: RETURNS_COPY.ALL_STATUS },
  { value: "pending", label: RETURNS_STATUS_LABELS.pending },
  { value: "underReview", label: RETURNS_STATUS_LABELS.underReview },
  { value: "resolved", label: RETURNS_STATUS_LABELS.resolved },
  { value: "cancelled", label: RETURNS_STATUS_LABELS.cancelled },
] as const;
