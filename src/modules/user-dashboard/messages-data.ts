import {
  MESSAGES_ASSETS,
  MESSAGES_COPY,
  MESSAGES_RULES,
} from "./messages-constants";

export type MessageAuthor = "them" | "me";

export interface ChatMessage {
  readonly id: string;
  readonly author: MessageAuthor;
  readonly text: string;
  readonly timeLabel: string;
}

export interface Conversation {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly preview: string;
  readonly timeLabel: string;
  readonly avatarSrc: string;
  readonly unreadCount: number;
  readonly isOnline: boolean;
  readonly messages: readonly ChatMessage[];
}

export const MARCUS_THREAD: readonly ChatMessage[] = [
  {
    id: "marcus-1",
    author: "them",
    text: "Hi Sophie! I saw your post about the HPLC validation. We went through a similar process last year.",
    timeLabel: "10:15",
  },
  {
    id: "marcus-2",
    author: "me",
    text: "Hi Marcus! Yes, it has been quite a challenge. Did you use the same Shimadzu platform?",
    timeLabel: "10:18",
  },
  {
    id: "marcus-3",
    author: "them",
    text: "Exactly the same. We had issues with peak integration at first. I developed a custom method that solved it.",
    timeLabel: "10:21",
  },
  {
    id: "marcus-4",
    author: "me",
    text: "That would be incredibly helpful. Would you be willing to share the method parameters?",
    timeLabel: "10:35",
  },
  {
    id: "marcus-5",
    author: "them",
    text: "I will send you the protocol document tomorrow morning.",
    timeLabel: "10:42",
  },
];

const ISABELLE_THREAD: readonly ChatMessage[] = [
  {
    id: "isabelle-1",
    author: "them",
    text: "The reagents should arrive by Friday.",
    timeLabel: "Yesterday",
  },
];

const JAMES_THREAD: readonly ChatMessage[] = [
  {
    id: "james-1",
    author: "them",
    text: "Great, let us schedule a call next week.",
    timeLabel: "Mon",
  },
];

const JAMES_COPY_IDS = Array.from(
  { length: MESSAGES_RULES.JAMES_COPY_COUNT },
  (_, index) => `james-${index + MESSAGES_RULES.FIRST_COPY}`
);

function jamesConversation(id: string): Conversation {
  return {
    id,
    name: "James Thornton",
    subtitle: "Lab Manager · Thornton Labs",
    preview: "Great, let us schedule a call next week.",
    timeLabel: "Mon",
    avatarSrc: MESSAGES_ASSETS.JAMES,
    unreadCount: 0,
    isOnline: true,
    messages: JAMES_THREAD.map((message) => ({
      ...message,
      id: `${id}-${message.id}`,
    })),
  };
}

export const DEMO_CONVERSATIONS: readonly Conversation[] = [
  {
    id: "marcus",
    name: "Dr. Marcus Weber",
    subtitle: "Research Scientist · BioTech GmbH",
    preview: "I will send you the protocol document tomorrow morning.",
    timeLabel: "10:42",
    avatarSrc: MESSAGES_ASSETS.MARCUS,
    unreadCount: 2,
    isOnline: true,
    messages: MARCUS_THREAD,
  },
  {
    id: "isabelle",
    name: "Isabelle Fontaine",
    subtitle: "Research Associate · Laborex",
    preview: "The reagents should arrive by Friday.",
    timeLabel: "Yesterday",
    avatarSrc: MESSAGES_ASSETS.ISABELLE,
    unreadCount: 0,
    isOnline: true,
    messages: ISABELLE_THREAD,
  },
  ...JAMES_COPY_IDS.map(jamesConversation),
];

export const DEFAULT_CONVERSATION_ID = "marcus";

export function createOutgoingMessage(
  conversationId: string,
  text: string,
  nextIndex: number
): ChatMessage {
  return {
    id: `${conversationId}-sent-${nextIndex}`,
    author: "me",
    text,
    timeLabel: MESSAGES_COPY.NOW,
  };
}
