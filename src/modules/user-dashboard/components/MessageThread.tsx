import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import type { ChangeEvent, FormEvent } from "react";
import { cn } from "@/shared/utils/cn";
import {
  MESSAGES_ASSETS,
  MESSAGES_COPY,
  MESSAGES_IDS,
  MESSAGES_RULES,
  MESSAGES_SIZES,
} from "../messages-constants";
import type { ChatMessage, Conversation } from "../messages-data";
import {
  INCOMING_BUBBLE_CLASSES,
  MESSAGES_BACK_BUTTON_CLASSES,
  MESSAGES_COMPOSER_INPUT_CLASSES,
  MESSAGES_ICON_BUTTON_CLASSES,
  MESSAGES_SEND_BUTTON_CLASSES,
  MESSAGES_THREAD_CLASSES,
  OUTGOING_BUBBLE_CLASSES,
} from "../messages-styles";
import { DASHBOARD_ICON } from "../constants";
import { INTER_CLASSES } from "../styles";
import { useThreadScroll } from "../hooks/useThreadScroll";
import { MessageAvatar } from "./MessageAvatar";

interface MessageThreadProps {
  readonly conversation: Conversation;
  readonly draft: string;
  readonly attachmentName: string | null;
  readonly canSend: boolean;
  readonly isThreadOpen: boolean;
  readonly onDraftChange: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly onAttach: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  readonly onBack: () => void;
}

function ThreadBubble({
  message,
  conversation,
}: {
  readonly message: ChatMessage;
  readonly conversation: Conversation;
}) {
  const isMine = message.author === "me";

  return (
    <li
      className={cn(
        "flex w-full",
        isMine ? "justify-end pt-3" : "items-end gap-2 pt-3 first:pt-0"
      )}
    >
      {isMine ? null : (
        <MessageAvatar
          src={conversation.avatarSrc}
          sizePx={MESSAGES_SIZES.BUBBLE_AVATAR_PX}
        />
      )}
      <div
        className="min-w-0"
        style={{ maxWidth: MESSAGES_SIZES.BUBBLE_MAX_PX }}
      >
        <p
          className={cn(
            INTER_CLASSES,
            isMine ? OUTGOING_BUBBLE_CLASSES : INCOMING_BUBBLE_CLASSES
          )}
        >
          {message.text}
        </p>
        <p
          className={cn(
            INTER_CLASSES,
            "pt-1 text-[12px] leading-4 text-[#94a3b8]",
            isMine && "text-right"
          )}
        >
          {message.timeLabel}
        </p>
      </div>
    </li>
  );
}

export function MessageThread({
  conversation,
  draft,
  attachmentName,
  canSend,
  isThreadOpen,
  onDraftChange,
  onAttach,
  onSubmit,
  onBack,
}: MessageThreadProps) {
  const scrollRef = useThreadScroll(
    conversation.messages.length,
    conversation.id
  );

  return (
    <section
      aria-label={MESSAGES_COPY.THREAD_LABEL}
      className={cn(
        MESSAGES_THREAD_CLASSES,
        isThreadOpen ? "flex" : "hidden lg:flex"
      )}
    >
      <header className="flex items-center justify-between border-b border-[#e2e8f0] bg-white px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            aria-label={MESSAGES_COPY.BACK}
            onClick={onBack}
            className={MESSAGES_BACK_BUTTON_CLASSES}
          >
            <ChevronLeft
              aria-hidden
              strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
              className="size-5"
            />
          </button>
          <MessageAvatar
            src={conversation.avatarSrc}
            sizePx={MESSAGES_SIZES.HEADER_AVATAR_PX}
          />
          <div className="min-w-0">
            <h2
              className={cn(
                INTER_CLASSES,
                "truncate text-[14px] leading-5 font-semibold text-[#1a2240]"
              )}
            >
              {conversation.name}
            </h2>
            <p
              className={cn(
                INTER_CLASSES,
                "truncate text-[12px] leading-4 text-[#64748b]"
              )}
            >
              {conversation.subtitle}
            </p>
          </div>
        </div>
      </header>
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto px-5 py-4 pb-[84px]"
      >
        <ol className="flex flex-col">
          {conversation.messages.map((message) => (
            <ThreadBubble
              key={message.id}
              message={message}
              conversation={conversation}
            />
          ))}
        </ol>
      </div>
      <form
        onSubmit={onSubmit}
        className="absolute inset-x-0 bottom-0 border-t border-[#e2e8f0] bg-white px-4 py-3"
      >
        <div className="flex items-center gap-2">
          <label
            htmlFor={MESSAGES_IDS.ATTACH}
            className={MESSAGES_ICON_BUTTON_CLASSES}
          >
            <span className="sr-only">{MESSAGES_COPY.ATTACH}</span>
            <Image
              src={MESSAGES_ASSETS.ATTACH}
              alt=""
              width={MESSAGES_SIZES.ATTACH_ICON_PX}
              height={MESSAGES_SIZES.ATTACH_ICON_PX}
              unoptimized
              className="size-5 sm:size-6"
            />
          </label>
          <input
            id={MESSAGES_IDS.ATTACH}
            type="file"
            tabIndex={-1}
            aria-hidden
            className="sr-only"
            onChange={onAttach}
          />
          <label htmlFor={MESSAGES_IDS.COMPOSER} className="sr-only">
            {MESSAGES_COPY.COMPOSER_LABEL}
          </label>
          <input
            id={MESSAGES_IDS.COMPOSER}
            type="text"
            value={draft}
            maxLength={MESSAGES_RULES.MAX_MESSAGE_LENGTH}
            onChange={onDraftChange}
            placeholder={MESSAGES_COPY.COMPOSER_PLACEHOLDER}
            className={MESSAGES_COMPOSER_INPUT_CLASSES}
          />
          <button
            type="submit"
            aria-label={MESSAGES_COPY.SEND}
            disabled={!canSend}
            className={MESSAGES_SEND_BUTTON_CLASSES}
          >
            ➤
          </button>
        </div>
        {attachmentName ? (
          <p
            className={cn(
              INTER_CLASSES,
              "mt-2 truncate px-12 text-[12px] text-[#64748b]"
            )}
          >
            {attachmentName}
          </p>
        ) : null}
      </form>
    </section>
  );
}
