"use client";

import { useCallback, useState, type ChangeEvent } from "react";
import { DASHBOARD_RULES, LISTINGS_RULES } from "../constants";
import { useListingsStore } from "../listings-store";
import {
  applyListingChanges,
  filterListings,
  formatListingDeleted,
  formatListingSaved,
  formatListingsCount,
  getListingCategories,
} from "../listings-utils";
import type { Listing } from "../types";
import { useListingDialog } from "./useListingDialog";

export function useMyListings(initialListings: readonly Listing[]) {
  const { edits, deletedIds, save, markDeleted } = useListingsStore();
  const [category, setCategory] = useState<string>(
    LISTINGS_RULES.ALL_CATEGORIES
  );
  const [announcement, setAnnouncement] = useState("");

  const listings = applyListingChanges(initialListings, edits, deletedIds);
  const visibleListings = filterListings(listings, category);
  const editDialog = useListingDialog(listings);
  const deleteDialog = useListingDialog(listings);
  const { target: deleteTarget, close: closeDelete } = deleteDialog;
  const { close: closeEdit } = editDialog;

  const selectCategory = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => {
      setCategory(event.target.value);
      setAnnouncement("");
    },
    []
  );

  const showAll = useCallback(() => {
    setCategory(LISTINGS_RULES.ALL_CATEGORIES);
    setAnnouncement("");
  }, []);

  const saveListing = useCallback(
    (listing: Listing) => {
      save(listing);
      setAnnouncement(formatListingSaved(listing.title));
      closeEdit();
    },
    [save, closeEdit]
  );

  const confirmDelete = useCallback(() => {
    if (!deleteTarget) {
      return;
    }
    markDeleted(deleteTarget.id);
    setAnnouncement(formatListingDeleted(deleteTarget.title));
    closeDelete();
  }, [deleteTarget, markDeleted, closeDelete]);

  return {
    category,
    categories: getListingCategories(initialListings),
    visibleListings,
    hasListings: listings.length > DASHBOARD_RULES.EMPTY_COUNT,
    hasVisibleListings: visibleListings.length > DASHBOARD_RULES.EMPTY_COUNT,
    announcement: announcement || formatListingsCount(visibleListings.length),
    editDialog,
    deleteDialog,
    selectCategory,
    showAll,
    saveListing,
    confirmDelete,
  };
}
