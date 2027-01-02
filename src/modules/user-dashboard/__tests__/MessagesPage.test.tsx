import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { MessagesPage } from "../components/MessagesPage";
import { MESSAGES_SCROLLBAR_CLASSES } from "../messages-styles";
import { DEMO_CONVERSATIONS, MARCUS_THREAD } from "../messages-data";
import { useMessagesStore } from "../messages-store";
import {
  canSendMessage,
  filterConversations,
  findConversation,
} from "../messages-utils";

beforeEach(() => useMessagesStore.getState().reset());

function conversationList() {
  return within(screen.getByRole("list", { name: "Conversations" }));
}

function conversationThread() {
  return within(screen.getByRole("region", { name: "Conversation" }));
}

describe("MessagesPage", () => {
  it("shows the Figma inbox and the selected Marcus thread", () => {
    render(<MessagesPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Messages" })
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Search people or groups")
    ).toBeInTheDocument();
    expect(
      conversationList().getByRole("button", { name: /Dr. Marcus Weber/ })
    ).toHaveAttribute("aria-current", "true");
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Dr. Marcus Weber" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Research Scientist · BioTech GmbH")
    ).toBeInTheDocument();
    for (const message of MARCUS_THREAD) {
      expect(conversationThread().getByText(message.text)).toBeInTheDocument();
    }
    expect(
      screen.getByPlaceholderText("Write a message...")
    ).toBeInTheDocument();
    expect(conversationList().getAllByRole("button")).toHaveLength(
      DEMO_CONVERSATIONS.length
    );
    expect(screen.getByRole("list", { name: "Conversations" })).toHaveClass(
      ...MESSAGES_SCROLLBAR_CLASSES.split(" ")
    );
  });

  it("opens another conversation and clears its unread count", () => {
    render(<MessagesPage />);
    fireEvent.click(
      conversationList().getByRole("button", { name: /Dr. Marcus Weber/ })
    );
    expect(screen.queryByText("2")).not.toBeInTheDocument();

    fireEvent.click(
      conversationList().getByRole("button", { name: /Isabelle Fontaine/ })
    );
    expect(
      screen.getByRole("heading", { name: "Isabelle Fontaine" })
    ).toBeInTheDocument();
    expect(
      conversationThread().getByText("The reagents should arrive by Friday.")
    ).toBeInTheDocument();
  });

  it("filters conversations by name", () => {
    render(<MessagesPage />);
    fireEvent.change(screen.getByPlaceholderText("Search people or groups"), {
      target: { value: "Isabelle" },
    });
    expect(conversationList().getAllByRole("button")).toHaveLength(1);
    expect(
      conversationList().getByRole("button", { name: /Isabelle Fontaine/ })
    ).toBeInTheDocument();
    expect(
      conversationList().queryByRole("button", { name: /Dr. Marcus Weber/ })
    ).not.toBeInTheDocument();
  });

  it("sends a message in the open thread", () => {
    render(<MessagesPage />);
    fireEvent.change(screen.getByPlaceholderText("Write a message..."), {
      target: { value: "Please send the method file." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(
      conversationThread().getByText("Please send the method file.")
    ).toBeInTheDocument();
    expect(
      conversationList().getByRole("button", { name: /Dr. Marcus Weber/ })
    ).toHaveTextContent("Please send the method file.");
  });

  it("shows an empty search state", () => {
    render(<MessagesPage />);
    fireEvent.change(screen.getByPlaceholderText("Search people or groups"), {
      target: { value: "nobody" },
    });
    expect(screen.getByText("No conversations found")).toBeInTheDocument();
  });
});

describe("messages utils", () => {
  it("filters, finds and validates messages", () => {
    expect(filterConversations(DEMO_CONVERSATIONS, "isabelle")).toHaveLength(1);
    expect(findConversation(DEMO_CONVERSATIONS, "marcus")?.name).toBe(
      "Dr. Marcus Weber"
    );
    expect(canSendMessage("  hello  ", null)).toBe(true);
    expect(canSendMessage("   ", null)).toBe(false);
    expect(canSendMessage("", "protocol.pdf")).toBe(true);
  });
});
