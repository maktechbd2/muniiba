import { DASHBOARD_ROUTES } from "./constants";
import { RETURNS_COPY, RETURNS_RULES } from "./returns-constants";
import type {
  DisputeFilter,
  DisputeRecord,
  DisputeStatus,
  DisputeTab,
} from "./returns-data";

export interface DisputePageResult {
  readonly items: readonly DisputeRecord[];
  readonly page: number;
  readonly total: number;
  readonly from: number;
  readonly to: number;
  readonly hasPrevious: boolean;
  readonly hasNext: boolean;
}

export function parseDisputeFilter(value: string): DisputeFilter {
  if (
    value === "pending" ||
    value === "underReview" ||
    value === "resolved" ||
    value === "cancelled"
  ) {
    return value;
  }
  return RETURNS_RULES.ALL_FILTER;
}

export function filterDisputes(
  disputes: readonly DisputeRecord[],
  tab: DisputeTab,
  filter: DisputeFilter
): readonly DisputeRecord[] {
  return disputes.filter(
    (dispute) =>
      dispute.tab === tab && (filter === "all" || dispute.status === filter)
  );
}

export function paginateDisputes(
  disputes: readonly DisputeRecord[],
  page: number
): DisputePageResult {
  const total = disputes.length;
  const pageCount = Math.max(
    RETURNS_RULES.FIRST_PAGE,
    Math.ceil(total / RETURNS_RULES.PAGE_SIZE)
  );
  const safePage = Math.min(Math.max(page, RETURNS_RULES.FIRST_PAGE), pageCount);
  const start = (safePage - RETURNS_RULES.FIRST_PAGE) * RETURNS_RULES.PAGE_SIZE;
  const items = disputes.slice(start, start + RETURNS_RULES.PAGE_SIZE);
  const from = total === 0 ? 0 : start + RETURNS_RULES.FIRST_PAGE;
  return {
    items,
    page: safePage,
    total,
    from,
    to: start + items.length,
    hasPrevious: safePage > RETURNS_RULES.FIRST_PAGE,
    hasNext: safePage < pageCount && total > 0,
  };
}

export function formatDisputeSummary(result: DisputePageResult): string {
  return `Showing ${result.from} to ${result.to} of ${result.total} results`;
}

export function buildDisputeDetailsPath(disputeId: string): string {
  return `${DASHBOARD_ROUTES.RETURNS}/${encodeURIComponent(disputeId)}`;
}

export function findDisputeById(
  disputes: readonly DisputeRecord[],
  disputeId: string
): DisputeRecord | undefined {
  return disputes.find((dispute) => dispute.id === disputeId);
}

export function canCancelDispute(status: DisputeStatus): boolean {
  return status === "pending" || status === "underReview";
}

export function nextDisputeId(
  disputes: readonly DisputeRecord[],
  tab: DisputeTab
): string {
  const prefix =
    tab === "mine" ? RETURNS_RULES.ID_PREFIX : RETURNS_RULES.CUSTOMER_PREFIX;
  const numbers = disputes
    .filter((dispute) => dispute.id.startsWith(prefix))
    .map((dispute) => Number(dispute.id.slice(prefix.length)))
    .filter((value) => Number.isFinite(value));
  const next = (numbers.length ? Math.max(...numbers) : 0) + 1;
  return `${prefix}${String(next).padStart(RETURNS_RULES.ID_PAD, "0")}`;
}

export function validateDisputeDraft(draft: {
  readonly orderId: string;
  readonly party: string;
  readonly issue: string;
}): string | null {
  if (!draft.orderId.trim()) {
    return RETURNS_COPY.ORDER_REQUIRED;
  }
  if (!draft.party.trim()) {
    return RETURNS_COPY.PARTY_REQUIRED;
  }
  if (!draft.issue.trim()) {
    return RETURNS_COPY.ISSUE_REQUIRED;
  }
  return null;
}
