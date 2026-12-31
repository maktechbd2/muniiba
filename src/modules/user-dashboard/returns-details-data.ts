import { RETURNS_ASSETS, RETURNS_COPY } from "./returns-constants";

export type DisputeMessageSide = "buyer" | "seller" | "admin" | "self";

export interface DisputeItem {
  readonly name: string;
  readonly image: string;
  readonly issue: string;
}

export interface DisputeMessage {
  readonly id: string;
  readonly author: string;
  readonly time: string;
  readonly text: string;
  readonly side: DisputeMessageSide;
}

export const DEMO_DISPUTE_ITEMS: readonly DisputeItem[] = [
  {
    name: "Premium Marble Slabs",
    image: RETURNS_ASSETS.MARBLE,
    issue: RETURNS_COPY.ITEM_ISSUE,
  },
  {
    name: "Polished Granite Blocks",
    image: RETURNS_ASSETS.GRANITE,
    issue: RETURNS_COPY.ITEM_ISSUE,
  },
];

export const DEMO_DISPUTE_EVIDENCE = [
  RETURNS_ASSETS.EVIDENCE_WOOD,
  RETURNS_ASSETS.EVIDENCE_ROOF,
  RETURNS_ASSETS.EVIDENCE_ROOF,
] as const;

export const DEMO_DISPUTE_MESSAGES: readonly DisputeMessage[] = [
  {
    id: "msg-1",
    author: "Alex Johnson (Buyer)",
    time: "04:30 PM",
    text: "received the package today, but the headphones sound like something is loose inside.",
    side: "buyer",
  },
  {
    id: "msg-2",
    author: "Tech Haven (Seller)",
    time: "09:45 PM",
    text: "We are sorry to hear that. Could you please provide a video showing the rattling sound?",
    side: "seller",
  },
  {
    id: "msg-3",
    author: "Alex Johnson (Buyer)",
    time: "03:10 PM",
    text: "I've uploaded photos of the box which was slightly crushed. I'll try to record the sound.",
    side: "buyer",
  },
  {
    id: "msg-4",
    author: "Tech Haven (Admin)",
    time: "09:45 PM",
    text: "We are sorry to hear that. Could you please provide a video showing the rattling sound?",
    side: "admin",
  },
];
