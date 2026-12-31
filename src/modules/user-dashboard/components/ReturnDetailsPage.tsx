"use client";

import { notFound, useRouter } from "next/navigation";
import { DASHBOARD_ROUTES, DASHBOARD_RULES } from "../constants";
import { useDisputeDetails } from "../hooks/useDisputeDetails";
import { useReturns } from "../hooks/useReturns";
import { RETURNS_COPY, RETURNS_IDS } from "../returns-constants";
import {
  MANROPE_CLASSES,
  RETURNS_HEADING_CLASSES,
} from "../returns-styles";
import { ENTER_ANIMATION_CLASSES } from "../styles";
import { DisputeDescriptionCard } from "./DisputeDescriptionCard";
import { DisputeInfoCard } from "./DisputeInfoCard";
import { DisputeThread } from "./DisputeThread";
import { NewDisputeDialog } from "./NewDisputeDialog";
import { ReturnsToolbar } from "./ReturnsToolbar";

export function ReturnDetailsPage({
  disputeId,
}: {
  readonly disputeId: string;
}) {
  const router = useRouter();
  const details = useDisputeDetails(disputeId);
  const list = useReturns(details.dispute?.tab ?? "mine");

  if (!details.dispute) {
    notFound();
  }

  const disputeTab = details.dispute.tab;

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
        tab={disputeTab}
        filter={list.filter}
        onTabChange={(next) => {
          list.selectTab(next);
          router.push(DASHBOARD_ROUTES.RETURNS);
        }}
        onFilterChange={() => {
          list.selectTab(disputeTab);
          router.push(DASHBOARD_ROUTES.RETURNS);
        }}
        onCreate={list.openCreate}
      />
      <div className={`${ENTER_ANIMATION_CLASSES} grid gap-5 sm:mt-1 xl:grid-cols-2`}>
        <DisputeInfoCard />
        <DisputeDescriptionCard />
      </div>
      <DisputeThread
        messages={details.messages}
        draft={details.draft}
        attachmentName={details.attachmentName}
        canSend={details.canSend}
        onDraftChange={details.changeDraft}
        onAttach={details.attachFile}
        onSubmit={details.submitMessage}
      />
      <p role="status" className="sr-only">
        {details.announcement || list.announcement}
      </p>
      <NewDisputeDialog
        isOpen={list.isCreateOpen}
        orderOptions={list.orderOptions}
        draft={list.draft}
        error={list.createError}
        onOrderChange={list.selectOrder}
        onDraftChange={list.changeDraft}
        onEvidenceChange={list.changeEvidence}
        onEvidenceDrop={list.addEvidenceFiles}
        onSubmit={list.submitCreate}
        onOpenChange={list.handleCreateOpenChange}
      />
    </div>
  );
}
