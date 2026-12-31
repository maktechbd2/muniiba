"use client";

import { create } from "zustand";
import {
  createOutgoingMessage,
  DEFAULT_CONVERSATION_ID,
  DEMO_CONVERSATIONS,
  type Conversation,
} from "./messages-data";
import { buildOutgoingText, findConversation } from "./messages-utils";

interface MessagesStoreState {
  conversations: readonly Conversation[];
  selectedId: string;
  selectConversation: (conversationId: string) => void;
  sendMessage: (draft: string, attachmentName: string | null) => void;
  reset: () => void;
}

function clearUnread(
  conversations: readonly Conversation[],
  conversationId: string
): readonly Conversation[] {
  return conversations.map((conversation) =>
    conversation.id === conversationId
      ? { ...conversation, unreadCount: 0 }
      : conversation
  );
}

const INITIAL_STATE = {
  conversations: DEMO_CONVERSATIONS,
  selectedId: DEFAULT_CONVERSATION_ID,
};

/** Keeps demo chats while the messages page stays in memory. */
export const useMessagesStore = create<MessagesStoreState>((set) => ({
  ...INITIAL_STATE,
  selectConversation: (conversationId) =>
    set((state) => {
      if (!findConversation(state.conversations, conversationId)) {
        return state;
      }
      return {
        selectedId: conversationId,
        conversations: clearUnread(state.conversations, conversationId),
      };
    }),
  sendMessage: (draft, attachmentName) =>
    set((state) => {
      const text = buildOutgoingText(draft, attachmentName);
      if (!text) {
        return state;
      }
      return {
        conversations: state.conversations.map((conversation) => {
          if (conversation.id !== state.selectedId) {
            return conversation;
          }
          const message = createOutgoingMessage(
            conversation.id,
            text,
            conversation.messages.length + 1
          );
          return {
            ...conversation,
            preview: text,
            timeLabel: message.timeLabel,
            unreadCount: 0,
            messages: [...conversation.messages, message],
          };
        }),
      };
    }),
  reset: () => set(INITIAL_STATE),
}));
