"use client";

import { DASHBOARD_RULES } from "../constants";
import { useReturns } from "../hooks/useReturns";
import { RETURNS_COPY, RETURNS_IDS } from "../returns-constants";
import {
  MANROPE_CLASSES,
  RETURNS_CARD_CLASSES,
  RETURNS_HEADING_CLASSES,
} from "../returns-styles";
import { ConfirmDialog } from "./ConfirmDialog";
import { NewDisputeDialog } from "./NewDisputeDialog";
import { ReturnDetailsDialog } from "./ReturnDetailsDialog";
import { ReturnsPagination } from "./ReturnsPagination";
import { ReturnsTable } from "./ReturnsTable";
import { ReturnsToolbar } from "./ReturnsToolbar";
import { ENTER_ANIMATION_CLASSES } from "../styles";

export function ReturnsPage() {
  const state = useReturns();

  return (
    <div className="@container flex flex-col gap-6 sm:gap-[30px]">
      <header className={ENTER_ANIMATION_CLASSES}>
        <h1
          id={RETURNS_IDS.HEADING}
          tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
          className={RETURNS_HEADING_CLASSES}
        >
          {RETURNS_COPY.HEADING}
        </h1>
        <p className={`${MANROPE_CLASSES} pt-2 text-[16px] leading-[normal] text-[#464646]`}>
          {RETURNS_COPY.SUBTITLE}
        </p>
      </header>
      <ReturnsToolbar
        tab={state.tab}
        filter={state.filter}
        onTabChange={state.selectTab}
        onFilterChange={state.selectFilter}
        onCreate={state.openCreate}
      />
      <p role="status" className="sr-only">
        {state.announcement}
      </p>
      {state.hasResults ? (
        <div className={RETURNS_CARD_CLASSES}>
          <ReturnsTable
            disputes={state.result.items}
            tab={state.tab}
            viewKey={`${state.tab}-${state.filter}-${state.result.page}`}
            onView={state.openDetails}
            onCancel={state.openCancel}
            onDelete={state.openDelete}
          />
          <ReturnsPagination
            result={state.result}
            onPrevious={state.goPrevious}
            onNext={state.goNext}
          />
        </div>
      ) : (
        <div className="flex min-h-[220px] flex-col items-center justify-center gap-4 rounded-[16px] border border-[#f3f4f6] bg-white px-4 py-10 text-center">
          <p className={`${MANROPE_CLASSES} text-[16px] text-[#464646]`}>
            {RETURNS_COPY.EMPTY}
          </p>
          <button
            type="button"
            onClick={state.showAll}
            className="cursor-pointer text-[14px] font-medium text-[#5e7563] underline"
          >
            {RETURNS_COPY.SHOW_ALL}
          </button>
        </div>
      )}
      <ReturnDetailsDialog
        dispute={state.details}
        tab={state.tab}
        onOpenChange={state.handleDetailsOpenChange}
      />
      <NewDisputeDialog
        isOpen={state.isCreateOpen}
        tab={state.tab}
        draft={state.draft}
        error={state.createError}
        onDraftChange={state.changeDraft}
        onSubmit={state.submitCreate}
        onOpenChange={state.handleCreateOpenChange}
      />
      <ConfirmDialog
        isOpen={state.cancelTarget !== null}
        fallbackFocusId={RETURNS_IDS.HEADING}
        title={RETURNS_COPY.CANCEL_TITLE}
        description={RETURNS_COPY.CANCEL_DESCRIPTION}
        keepLabel={RETURNS_COPY.KEEP_CANCEL}
        confirmLabel={RETURNS_COPY.CONFIRM_CANCEL}
        onConfirm={state.confirmCancel}
        onClose={state.closeCancel}
        onOpenChange={state.handleCancelOpenChange}
      />
      <ConfirmDialog
        isOpen={state.deleteTarget !== null}
        fallbackFocusId={RETURNS_IDS.HEADING}
        title={RETURNS_COPY.DELETE_TITLE}
        description={RETURNS_COPY.DELETE_DESCRIPTION}
        keepLabel={RETURNS_COPY.KEEP_DELETE}
        confirmLabel={RETURNS_COPY.CONFIRM_DELETE}
        onConfirm={state.confirmDelete}
        onClose={state.closeDelete}
        onOpenChange={state.handleDeleteOpenChange}
      />
    </div>
  );
}
