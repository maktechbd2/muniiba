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
  findOrderParty,
  formatDisputeSummary,
  isAllowedEvidenceFile,
  listDisputeOrders,
  nextDisputeId,
  paginateDisputes,
  parseDisputeFilter,
  validateDisputeDraft,
} from "../returns-utils";

const EMPTY_DRAFT = {
  orderId: "",
  issueType: "",
  paymentAccount: "",
  description: "",
  evidenceNames: [] as readonly string[],
};

export function useReturns(initialTab?: DisputeTab) {
  const disputes = useReturnsStore((state) => state.disputes);
  const addDispute = useReturnsStore((state) => state.addDispute);
  const setStatus = useReturnsStore((state) => state.setStatus);
  const removeDispute = useReturnsStore((state) => state.removeDispute);
  const storedTab = useReturnsStore((state) => state.listTab);
  const setListTab = useReturnsStore((state) => state.setListTab);
  const [tab, setTab] = useState<DisputeTab>(initialTab ?? storedTab);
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
  const orderOptions = useMemo(
    () => listDisputeOrders(disputes, tab),
    [disputes, tab]
  );

  const resetView = useCallback(() => {
    setPage(RETURNS_RULES.FIRST_PAGE);
  }, []);

  const selectTab = useCallback(
    (next: DisputeTab) => {
      setTab(next);
      setListTab(next);
      resetView();
    },
    [resetView, setListTab]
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
    (field: "issueType" | "paymentAccount" | "description") =>
      (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setDraft((current) => ({ ...current, [field]: event.target.value }));
        setCreateError(null);
      },
    []
  );

  const selectOrder = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setDraft((current) => ({ ...current, orderId: event.target.value }));
    setCreateError(null);
  }, []);

  const addEvidenceFiles = useCallback((files: readonly File[]) => {
    if (files.length === 0) {
      return;
    }
    if (files.some((file) => !isAllowedEvidenceFile(file))) {
      setCreateError(RETURNS_COPY.EVIDENCE_INVALID);
      return;
    }
    setDraft((current) => ({
      ...current,
      evidenceNames: [
        ...current.evidenceNames,
        ...files.map((file) => file.name),
      ],
    }));
    setCreateError(null);
  }, []);

  const changeEvidence = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      addEvidenceFiles([...(event.target.files ?? [])]);
      event.target.value = "";
    },
    [addEvidenceFiles]
  );

  const submitCreate = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const error = validateDisputeDraft(draft);
      if (error) {
        setCreateError(error);
        return;
      }
      const party = findOrderParty(disputes, draft.orderId, tab);
      if (!party) {
        setCreateError(RETURNS_COPY.ORDER_REQUIRED);
        return;
      }
      addDispute({
        id: nextDisputeId(disputes, tab),
        orderId: draft.orderId,
        party,
        issue: draft.issueType.trim(),
        status: "pending",
        registeredAt: RETURNS_RULES.REGISTERED_ON,
        tab,
        description: draft.description.trim(),
        paymentAccount: draft.paymentAccount.trim(),
        evidenceNames: draft.evidenceNames,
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
    orderOptions,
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
    handleCreateOpenChange: (isOpen: boolean) => {
      setIsCreateOpen(isOpen);
      if (!isOpen) {
        setDraft(EMPTY_DRAFT);
        setCreateError(null);
      }
    },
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
    selectOrder,
    changeEvidence,
    addEvidenceFiles,
    submitCreate,
    confirmCancel,
    confirmDelete,
  };
}
