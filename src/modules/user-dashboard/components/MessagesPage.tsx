"use client";

import { MESSAGES_COPY, MESSAGES_IDS } from "../messages-constants";
import { useMessages } from "../hooks/useMessages";
import { MESSAGES_PAGE_CLASSES } from "../messages-styles";
import { ConversationList } from "./ConversationList";
import { MessageThread } from "./MessageThread";

export function MessagesPage() {
  const state = useMessages();

  return (
    <div className={MESSAGES_PAGE_CLASSES}>
      <h1 id={MESSAGES_IDS.HEADING} className="sr-only">
        {MESSAGES_COPY.HEADING}
      </h1>
      <ConversationList
        conversations={state.visibleConversations}
        selectedId={state.selected?.id ?? ""}
        query={state.query}
        isThreadOpen={state.isThreadOpen}
        onQueryChange={state.changeQuery}
        onSelect={state.openConversation}
      />
      {state.selected ? (
        <MessageThread
          conversation={state.selected}
          draft={state.draft}
          attachmentName={state.attachmentName}
          canSend={state.canSend}
          isThreadOpen={state.isThreadOpen}
          onDraftChange={state.changeDraft}
          onAttach={state.attachFile}
          onSubmit={state.submitMessage}
          onBack={state.closeThread}
        />
      ) : null}
      <p role="status" className="sr-only">
        {state.announcement}
      </p>
    </div>
  );
}
