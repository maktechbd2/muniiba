import { MESSAGES_RULES } from "./messages-constants";
import type { Conversation } from "./messages-data";

export function filterConversations(
  conversations: readonly Conversation[],
  query: string
): readonly Conversation[] {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return conversations;
  }
  return conversations.filter((conversation) =>
    conversation.name.toLowerCase().includes(needle)
  );
}

export function findConversation(
  conversations: readonly Conversation[],
  conversationId: string
): Conversation | undefined {
  return conversations.find((conversation) => conversation.id === conversationId);
}

export function canSendMessage(
  draft: string,
  attachmentName: string | null
): boolean {
  return draft.trim().length > 0 || Boolean(attachmentName);
}

export function buildOutgoingText(
  draft: string,
  attachmentName: string | null
): string {
  const text = draft.trim().slice(0, MESSAGES_RULES.MAX_MESSAGE_LENGTH);
  if (text && attachmentName) {
    return `${text} (${attachmentName})`;
  }
  return text || attachmentName || "";
}

export function conversationButtonLabel(
  conversation: Conversation,
  copyIndex: number
): string {
  const unread =
    conversation.unreadCount > 0
      ? `, ${conversation.unreadCount} unread messages`
      : "";
  if (copyIndex > 0) {
    return `Open conversation ${copyIndex} with ${conversation.name}${unread}`;
  }
  return `Open conversation with ${conversation.name}${unread}`;
}

export function jamesCopyIndex(
  conversations: readonly Conversation[],
  conversationId: string
): number {
  const jamesIds = conversations
    .filter((conversation) => conversation.name === "James Thornton")
    .map((conversation) => conversation.id);
  if (jamesIds.length <= 1) {
    return 0;
  }
  const index = jamesIds.indexOf(conversationId);
  return index === -1 ? 0 : index + 1;
}
