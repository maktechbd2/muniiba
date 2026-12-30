"use client";

import { DASHBOARD_IDS, LISTINGS_COPY } from "../constants";
import type { Listing } from "../types";
import { ConfirmDialog, type ConfirmDialogHandlers } from "./ConfirmDialog";

interface DeleteListingDialogProps extends ConfirmDialogHandlers {
  readonly listing: Listing | null;
}

export function DeleteListingDialog({
  listing,
  ...handlers
}: DeleteListingDialogProps) {
  return (
    <ConfirmDialog
      {...handlers}
      isOpen={listing !== null}
      fallbackFocusId={DASHBOARD_IDS.LISTINGS_HEADING}
      title={LISTINGS_COPY.DELETE_TITLE}
      description={LISTINGS_COPY.DELETE_DESCRIPTION}
      keepLabel={LISTINGS_COPY.KEEP_CTA}
      confirmLabel={LISTINGS_COPY.CONFIRM_DELETE_CTA}
    >
      {listing && (
        <p className="text-[14px] font-semibold text-[#1d201e]">
          {listing.title}
        </p>
      )}
    </ConfirmDialog>
  );
}
