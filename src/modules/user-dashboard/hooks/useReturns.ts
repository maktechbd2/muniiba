"use client";

import {
  useCallback,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { RETURNS_COPY, RETURNS_RULES } from "../returns-constants";
import type {
  DisputeFilter,
  DisputeRecord,
  DisputeTab,
} from "../returns-data";
import { useReturnsStore } from "../returns-store";
import {
  filterDisputes,
  formatDisputeSummary,
  nextDisputeId,
  paginateDisputes,
  parseDisputeFilter,
  validateDisputeDraft,
} from "../returns-utils";

const EMPTY_DRAFT = { orderId: "", party: "", issue: "" };

export function useReturns() {
  const disputes = useReturnsStore((state) => state.disputes);
  const addDispute = useReturnsStore((state) => state.addDispute);
  const setStatus = useReturnsStore((state) => state.setStatus);
  const removeDispute = useReturnsStore((state) => state.removeDispute);
  const [tab, setTab] = useState<DisputeTab>("mine");
  const [filter, setFilter] = useState<DisputeFilter>("all");
  const [page, setPage] = useState<number>(RETURNS_RULES.FIRST_PAGE);
  const [details, setDetails] = useState<DisputeRecord | null>(null);
  const [cancelTarget, setCancelTarget] = useState<DisputeRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DisputeRecord | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [createError, setCreateError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const visible = useMemo(
    () => filterDisputes(disputes, tab, filter),
    [disputes, filter, tab]
  );
  const result = paginateDisputes(visible, page);

  const resetView = useCallback(() => {
    setPage(RETURNS_RULES.FIRST_PAGE);
  }, []);

  const selectTab = useCallback(
    (next: DisputeTab) => {
      setTab(next);
      resetView();
    },
    [resetView]
  );

  const selectFilter = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => {
      setFilter(parseDisputeFilter(event.target.value));
      resetView();
    },
    [resetView]
  );

  const showAll = useCallback(() => {
    setFilter("all");
    resetView();
  }, [resetView]);

  const changeDraft = useCallback(
    (field: keyof typeof EMPTY_DRAFT) =>
      (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setDraft((current) => ({ ...current, [field]: event.target.value }));
        setCreateError(null);
      },
    []
  );

  const submitCreate = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const error = validateDisputeDraft(draft);
      if (error) {
        setCreateError(error);
        return;
      }
      addDispute({
        id: nextDisputeId(disputes, tab),
        orderId: draft.orderId.trim(),
        party: draft.party.trim(),
        issue: draft.issue.trim(),
        status: "pending",
        registeredAt: RETURNS_RULES.REGISTERED_ON,
        tab,
      });
      setDraft(EMPTY_DRAFT);
      setIsCreateOpen(false);
      setPage(RETURNS_RULES.FIRST_PAGE);
      setAnnouncement(RETURNS_COPY.CREATED);
    },
    [addDispute, disputes, draft, tab]
  );

  const confirmCancel = useCallback(() => {
    if (!cancelTarget) {
      return;
    }
    setStatus(cancelTarget.id, "cancelled");
    setCancelTarget(null);
    setAnnouncement(RETURNS_COPY.CANCELLED);
  }, [cancelTarget, setStatus]);

  const confirmDelete = useCallback(() => {
    if (!deleteTarget) {
      return;
    }
    removeDispute(deleteTarget.id);
    setDeleteTarget(null);
    setAnnouncement(RETURNS_COPY.DELETED);
  }, [deleteTarget, removeDispute]);

  return {
    tab,
    filter,
    result: { ...result, summary: formatDisputeSummary(result) },
    hasResults: result.total > 0,
    details,
    cancelTarget,
    deleteTarget,
    isCreateOpen,
    draft,
    createError,
    announcement,
    selectTab,
    selectFilter,
    showAll,
    goPrevious: () => setPage((current) => current - RETURNS_RULES.PAGE_STEP),
    goNext: () => setPage((current) => current + RETURNS_RULES.PAGE_STEP),
    openDetails: setDetails,
    closeDetails: () => setDetails(null),
    openCancel: setCancelTarget,
    closeCancel: () => setCancelTarget(null),
    openDelete: setDeleteTarget,
    closeDelete: () => setDeleteTarget(null),
    openCreate: () => {
      setDraft(EMPTY_DRAFT);
      setCreateError(null);
      setIsCreateOpen(true);
    },
    closeCreate: () => setIsCreateOpen(false),
    handleCreateOpenChange: setIsCreateOpen,
    handleDetailsOpenChange: (isOpen: boolean) => {
      if (!isOpen) {
        setDetails(null);
      }
    },
    handleCancelOpenChange: (isOpen: boolean) => {
      if (!isOpen) {
        setCancelTarget(null);
      }
    },
    handleDeleteOpenChange: (isOpen: boolean) => {
      if (!isOpen) {
        setDeleteTarget(null);
      }
    },
    changeDraft,
    submitCreate,
    confirmCancel,
    confirmDelete,
  };
}
