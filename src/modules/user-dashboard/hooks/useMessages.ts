"use client";

import {
  useCallback,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { MESSAGES_COPY } from "../messages-constants";
import { useMessagesStore } from "../messages-store";
import {
  canSendMessage,
  filterConversations,
  findConversation,
} from "../messages-utils";

export function useMessages() {
  const conversations = useMessagesStore((state) => state.conversations);
  const selectedId = useMessagesStore((state) => state.selectedId);
  const selectConversation = useMessagesStore(
    (state) => state.selectConversation
  );
  const sendStoredMessage = useMessagesStore((state) => state.sendMessage);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [isThreadOpen, setIsThreadOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const visibleConversations = useMemo(
    () => filterConversations(conversations, query),
    [conversations, query]
  );
  const selected =
    findConversation(conversations, selectedId) ?? conversations[0];

  const changeQuery = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  }, []);

  const changeDraft = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  }, []);

  const openConversation = useCallback(
    (conversationId: string) => {
      selectConversation(conversationId);
      setIsThreadOpen(true);
      setDraft("");
      setAttachmentName(null);
    },
    [selectConversation]
  );

  const closeThread = useCallback(() => {
    setIsThreadOpen(false);
  }, []);

  const attachFile = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setAttachmentName(file?.name ?? null);
    event.target.value = "";
  }, []);

  const submitMessage = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!canSendMessage(draft, attachmentName)) {
        return;
      }
      sendStoredMessage(draft, attachmentName);
      setDraft("");
      setAttachmentName(null);
      setAnnouncement(MESSAGES_COPY.SENT);
    },
    [attachmentName, draft, sendStoredMessage]
  );

  return {
    query,
    draft,
    attachmentName,
    isThreadOpen,
    announcement,
    visibleConversations,
    selected,
    canSend: canSendMessage(draft, attachmentName),
    changeQuery,
    changeDraft,
    openConversation,
    closeThread,
    attachFile,
    submitMessage,
  };
}
