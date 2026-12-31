"use client";

import { DASHBOARD_RULES } from "../constants";
import { usePromoCodes } from "../hooks/usePromoCodes";
import { PROMO_COPY, PROMO_IDS } from "../promo-constants";
import {
  INTER_CLASSES,
  PROMO_CARD_CLASSES,
  PROMO_HEADING_CLASSES,
  PROMO_SUBTITLE_CLASSES,
} from "../promo-styles";
import { ENTER_ANIMATION_CLASSES } from "../styles";
import { ConfirmDialog } from "./ConfirmDialog";
import { PromoCreateButton, PromoFilters } from "./PromoToolbar";
import { PromoDetailsDialog } from "./PromoDetailsDialog";
import { PromoTable } from "./PromoTable";

export function PromoCodePage() {
  const state = usePromoCodes();

  return (
    <div className="@container flex flex-col gap-6">
      <header
        className={`${ENTER_ANIMATION_CLASSES} flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between`}
      >
        <div className="flex flex-col gap-2">
          <h1
            id={PROMO_IDS.HEADING}
            tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
            className={PROMO_HEADING_CLASSES}
          >
            {PROMO_COPY.HEADING}
          </h1>
          <p className={PROMO_SUBTITLE_CLASSES}>{PROMO_COPY.SUBTITLE}</p>
        </div>
        <PromoCreateButton />
      </header>
      <div className="flex flex-col gap-5">
        <PromoFilters
          statusFilter={state.statusFilter}
          typeFilter={state.typeFilter}
          onStatusChange={state.selectStatus}
          onTypeChange={state.selectType}
        />
        <p role="status" className="sr-only">
          {state.announcement}
        </p>
        {state.hasResults ? (
          <div className={PROMO_CARD_CLASSES}>
            <PromoTable
              codes={state.visible}
              viewKey={`${state.statusFilter}-${state.typeFilter}`}
              onView={state.openDetails}
              onToggle={state.toggleStatus}
              onDelete={state.openDelete}
            />
          </div>
        ) : (
          <div className="flex min-h-[220px] flex-col items-center justify-center gap-4 rounded-[12px] bg-white px-4 py-10 text-center">
            <p className={`${INTER_CLASSES} text-[16px] text-[#464646]`}>
              {PROMO_COPY.EMPTY}
            </p>
            <button
              type="button"
              onClick={state.showAll}
              className="cursor-pointer text-[14px] font-medium text-[#5e7563] underline"
            >
              {PROMO_COPY.SHOW_ALL}
            </button>
          </div>
        )}
      </div>
      <PromoDetailsDialog
        promo={state.details}
        onStatusChange={state.updateDetailsStatus}
        onRemoveListing={state.removeDetailsListing}
        onOpenChange={state.handleDetailsOpenChange}
      />
      <ConfirmDialog
        isOpen={state.deleteTarget !== null}
        fallbackFocusId={PROMO_IDS.HEADING}
        title={PROMO_COPY.DELETE_TITLE}
        description={PROMO_COPY.DELETE_DESCRIPTION}
        keepLabel={PROMO_COPY.KEEP_DELETE}
        confirmLabel={PROMO_COPY.CONFIRM_DELETE}
        onConfirm={state.confirmDelete}
        onClose={state.closeDelete}
        onOpenChange={state.handleDeleteOpenChange}
      />
    </div>
  );
}
