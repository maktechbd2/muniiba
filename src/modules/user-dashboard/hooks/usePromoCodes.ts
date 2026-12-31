"use client";

import { useCallback, useMemo, useState, type ChangeEvent } from "react";
import { PROMO_COPY, PROMO_RULES } from "../promo-constants";
import type {
  PromoCodeRecord,
  PromoStatus,
  PromoStatusFilter,
  PromoTypeFilter,
} from "../promo-data";
import { usePromoStore } from "../promo-store";
import {
  filterPromoCodes,
  parsePromoStatusFilter,
  parsePromoTypeFilter,
} from "../promo-utils";

export function usePromoCodes() {
  const codes = usePromoStore((state) => state.codes);
  const setStatus = usePromoStore((state) => state.setStatus);
  const setListings = usePromoStore((state) => state.setListings);
  const removeCode = usePromoStore((state) => state.removeCode);
  const [statusFilter, setStatusFilter] = useState<PromoStatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<PromoTypeFilter>(
    PROMO_RULES.FIGMA_TYPE_FILTER
  );
  const [details, setDetails] = useState<PromoCodeRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PromoCodeRecord | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const visible = useMemo(
    () => filterPromoCodes(codes, statusFilter, typeFilter),
    [codes, statusFilter, typeFilter]
  );

  const detailsRecord = details
    ? (codes.find((code) => code.id === details.id) ?? null)
    : null;

  const selectStatus = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setStatusFilter(parsePromoStatusFilter(event.target.value));
  }, []);

  const selectType = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setTypeFilter(parsePromoTypeFilter(event.target.value));
  }, []);

  const showAll = useCallback(() => {
    setStatusFilter("all");
    setTypeFilter("all");
  }, []);

  const updateDetailsStatus = useCallback(
    (status: PromoStatus) => {
      if (!detailsRecord) {
        return;
      }
      setStatus(detailsRecord.id, status);
      setAnnouncement(PROMO_COPY.STATUS_UPDATED);
    },
    [detailsRecord, setStatus]
  );

  const removeDetailsListing = useCallback(
    (listing: string, index: number) => {
      if (!detailsRecord) {
        return;
      }
      setListings(
        detailsRecord.id,
        detailsRecord.listings.filter(
          (item, itemIndex) => !(item === listing && itemIndex === index)
        )
      );
    },
    [detailsRecord, setListings]
  );

  const confirmDelete = useCallback(() => {
    if (!deleteTarget) {
      return;
    }
    removeCode(deleteTarget.id);
    if (details?.id === deleteTarget.id) {
      setDetails(null);
    }
    setDeleteTarget(null);
    setAnnouncement(PROMO_COPY.DELETED);
  }, [deleteTarget, details?.id, removeCode]);

  return {
    statusFilter,
    typeFilter,
    visible,
    hasResults: visible.length > 0,
    details: detailsRecord,
    deleteTarget,
    announcement,
    selectStatus,
    selectType,
    showAll,
    openDetails: setDetails,
    closeDetails: () => setDetails(null),
    handleDetailsOpenChange: (isOpen: boolean) => {
      if (!isOpen) {
        setDetails(null);
      }
    },
    openDelete: setDeleteTarget,
    closeDelete: () => setDeleteTarget(null),
    handleDeleteOpenChange: (isOpen: boolean) => {
      if (!isOpen) {
        setDeleteTarget(null);
      }
    },
    toggleStatus: (code: PromoCodeRecord) => {
      setStatus(code.id, code.status === "disabled" ? "active" : "disabled");
      setAnnouncement(PROMO_COPY.STATUS_UPDATED);
    },
    updateDetailsStatus,
    removeDetailsListing,
    confirmDelete,
  };
}
