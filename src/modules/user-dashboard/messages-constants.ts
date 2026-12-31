export const MESSAGES_SEO = {
  TITLE: "Messages",
  DESCRIPTION: "Chat with buyers, sellers and research contacts.",
} as const;

export const MESSAGES_IDS = {
  HEADING: "messages-heading",
  SEARCH: "messages-search",
  COMPOSER: "messages-composer",
  ATTACH: "messages-attach",
} as const;

export const MESSAGES_COPY = {
  HEADING: "Messages",
  NAV_LABEL: "Messages",
  SEARCH_PLACEHOLDER: "Search people or groups",
  SEARCH_LABEL: "Search people or groups",
  LIST_LABEL: "Conversations",
  THREAD_LABEL: "Conversation",
  COMPOSER_PLACEHOLDER: "Write a message...",
  COMPOSER_LABEL: "Write a message",
  SEND: "Send message",
  ATTACH: "Attach a file",
  BACK: "Back to conversations",
  EMPTY_SEARCH: "No conversations found",
  UNREAD_SUFFIX: "unread messages",
  ONLINE: "Online",
  NOW: "Now",
  SENT: "Message sent",
} as const;

export const MESSAGES_RULES = {
  MAX_MESSAGE_LENGTH: 1000,
  JAMES_COPY_COUNT: 14,
  FIRST_COPY: 1,
} as const;

export const MESSAGES_SIZES = {
  LIST_WIDTH_PX: 320,
  LIST_AVATAR_PX: 44,
  HEADER_AVATAR_PX: 40,
  BUBBLE_AVATAR_PX: 28,
  ONLINE_DOT_PX: 12,
  UNREAD_BADGE_PX: 18,
  SEARCH_HEIGHT_PX: 42,
  COMPOSER_HEIGHT_PX: 42,
  ATTACH_ICON_PX: 24,
  SEARCH_ICON_WIDTH_PX: 15,
  SEARCH_ICON_HEIGHT_PX: 24,
  BUBBLE_MAX_PX: 465,
  ATTACH_BUTTON_PX: 40,
  SEND_BUTTON_PX: 44,
} as const;

export const MESSAGES_ASSETS = {
  MARCUS: "/assets/user-dashboard/message-marcus.png",
  ISABELLE: "/assets/user-dashboard/message-isabelle.png",
  JAMES: "/assets/user-dashboard/message-james.png",
  SEARCH: "/assets/user-dashboard/message-search.svg",
  ATTACH: "/assets/user-dashboard/message-attach.svg",
} as const;
