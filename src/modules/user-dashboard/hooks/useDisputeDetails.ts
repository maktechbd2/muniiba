"use client";

import {
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { RETURNS_COPY, RETURNS_RULES } from "../returns-constants";
import { DEMO_DISPUTE_MESSAGES } from "../returns-details-data";
import { useReturnsStore } from "../returns-store";
import { findDisputeById } from "../returns-utils";

export function useDisputeDetails(disputeId: string) {
  const dispute = useReturnsStore((state) =>
    findDisputeById(state.disputes, disputeId)
  );
  const messages = useReturnsStore(
    (state) => state.messagesById[disputeId] ?? DEMO_DISPUTE_MESSAGES
  );
  const addMessage = useReturnsStore((state) => state.addMessage);
  const setListTab = useReturnsStore((state) => state.setListTab);
  const [draft, setDraft] = useState("");
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    if (dispute) {
      setListTab(dispute.tab);
    }
  }, [dispute, setListTab]);

  const changeDraft = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  }, []);

  const attachFile = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setAttachmentName(file ? file.name : null);
  }, []);

  const submitMessage = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const text = draft.trim();
      if (!text) {
        return;
      }
      addMessage(disputeId, {
        id: `msg-${messages.length + RETURNS_RULES.PAGE_STEP}`,
        author: "Atik Adnan (Seller)",
        time: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        text,
        side: "self",
      });
      setDraft("");
      setAttachmentName(null);
      setAnnouncement(RETURNS_COPY.SENT);
    },
    [addMessage, disputeId, draft, messages.length]
  );

  return {
    dispute,
    messages,
    draft,
    attachmentName,
    announcement,
    canSend: draft.trim().length > 0,
    changeDraft,
    attachFile,
    submitMessage,
  };
}
