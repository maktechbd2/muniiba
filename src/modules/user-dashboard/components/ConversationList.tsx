import Image from "next/image";
import type { ChangeEvent } from "react";
import { cn } from "@/shared/utils/cn";
import {
  MESSAGES_ASSETS,
  MESSAGES_COPY,
  MESSAGES_IDS,
  MESSAGES_SIZES,
} from "../messages-constants";
import type { Conversation } from "../messages-data";
import {
  MESSAGES_LIST_CLASSES,
  MESSAGES_ROW_ACTIVE_CLASSES,
  MESSAGES_ROW_CLASSES,
  MESSAGES_SCROLLBAR_CLASSES,
  MESSAGES_SEARCH_CLASSES,
} from "../messages-styles";
import {
  conversationButtonLabel,
  jamesCopyIndex,
} from "../messages-utils";
import { INTER_CLASSES } from "../styles";
import { MessageAvatar } from "./MessageAvatar";

interface ConversationListProps {
  readonly conversations: readonly Conversation[];
  readonly selectedId: string;
  readonly query: string;
  readonly isThreadOpen: boolean;
  readonly onQueryChange: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly onSelect: (conversationId: string) => void;
}

function ConversationRow({
  conversation,
  copyIndex,
  isSelected,
  onSelect,
}: {
  readonly conversation: Conversation;
  readonly copyIndex: number;
  readonly isSelected: boolean;
  readonly onSelect: (conversationId: string) => void;
}) {
  return (
    <li>
      <button
        type="button"
        aria-current={isSelected ? "true" : undefined}
        aria-label={conversationButtonLabel(conversation, copyIndex)}
        onClick={() => onSelect(conversation.id)}
        className={isSelected ? MESSAGES_ROW_ACTIVE_CLASSES : MESSAGES_ROW_CLASSES}
      >
        <MessageAvatar
          src={conversation.avatarSrc}
          sizePx={MESSAGES_SIZES.LIST_AVATAR_PX}
          isOnline={conversation.isOnline}
        />
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2">
            <span
              className={cn(
                INTER_CLASSES,
                "truncate text-[14px] leading-5 font-semibold text-[#1a2240]"
              )}
            >
              {conversation.name}
            </span>
            <span
              className={cn(
                INTER_CLASSES,
                "shrink-0 text-[12px] leading-4 text-[#94a3b8]"
              )}
            >
              {conversation.timeLabel}
            </span>
          </span>
          <span
            className={cn(
              INTER_CLASSES,
              "mt-0.5 block truncate text-[12px] leading-4 text-[#64748b]"
            )}
          >
            {conversation.preview}
          </span>
        </span>
        {conversation.unreadCount > 0 ? (
          <span
            className={cn(
              INTER_CLASSES,
              "flex size-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#d81b70] px-[5px] text-[11px] leading-[14.667px] font-bold text-white"
            )}
          >
            {conversation.unreadCount}
          </span>
        ) : null}
      </button>
    </li>
  );
}

export function ConversationList({
  conversations,
  selectedId,
  query,
  isThreadOpen,
  onQueryChange,
  onSelect,
}: ConversationListProps) {
  return (
    <aside
      className={cn(
        MESSAGES_LIST_CLASSES,
        isThreadOpen ? "hidden lg:flex" : "flex"
      )}
    >
      <div className="border-b border-[#e2e8f0] p-4">
        <div className="relative pb-3">
          <Image
            src={MESSAGES_ASSETS.SEARCH}
            alt=""
            width={MESSAGES_SIZES.SEARCH_ICON_WIDTH_PX}
            height={MESSAGES_SIZES.SEARCH_ICON_HEIGHT_PX}
            unoptimized
            className="pointer-events-none absolute top-[9px] left-3 h-6 w-[15px]"
          />
          <label htmlFor={MESSAGES_IDS.SEARCH} className="sr-only">
            {MESSAGES_COPY.SEARCH_LABEL}
          </label>
          <input
            id={MESSAGES_IDS.SEARCH}
            type="search"
            value={query}
            onChange={onQueryChange}
            placeholder={MESSAGES_COPY.SEARCH_PLACEHOLDER}
            className={MESSAGES_SEARCH_CLASSES}
          />
        </div>
      </div>
      <ul
        aria-label={MESSAGES_COPY.LIST_LABEL}
        className={cn("min-h-0 flex-1", MESSAGES_SCROLLBAR_CLASSES)}
      >
        {conversations.length === 0 ? (
          <li
            className={cn(
              INTER_CLASSES,
              "px-4 py-8 text-center text-[14px] text-[#64748b]"
            )}
          >
            {MESSAGES_COPY.EMPTY_SEARCH}
          </li>
        ) : (
          conversations.map((conversation) => (
            <ConversationRow
              key={conversation.id}
              conversation={conversation}
              copyIndex={jamesCopyIndex(conversations, conversation.id)}
              isSelected={conversation.id === selectedId}
              onSelect={onSelect}
            />
          ))
        )}
      </ul>
    </aside>
  );
}
