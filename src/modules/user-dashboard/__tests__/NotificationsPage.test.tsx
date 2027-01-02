import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { NotificationsPage } from "../components/NotificationsPage";
import { DEMO_NOTIFICATIONS } from "../notifications-data";
import { useNotificationsStore } from "../notifications-store";
import { countUnreadNotifications } from "../notifications-utils";

beforeEach(() => useNotificationsStore.getState().reset());

describe("NotificationsPage", () => {
  it("shows the Figma notifications list", () => {
    render(<NotificationsPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Notifications" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Everything that happened on your account.")
    ).toBeInTheDocument();
    const list = within(screen.getByRole("list", { name: "Notifications" }));
    expect(list.getAllByRole("listitem")).toHaveLength(11);
    expect(list.getByRole("button", { name: /New Order Received/ })).toBeInTheDocument();
    expect(list.getByRole("button", { name: /New Message/ })).toBeInTheDocument();
    expect(list.getByRole("button", { name: /Order Cancelled/ })).toBeInTheDocument();
    expect(
      list.getByRole("button", { name: /Refund Request Received/ })
    ).toBeInTheDocument();
    expect(list.getAllByRole("button", { name: /Order Shipped Successfully/ })).toHaveLength(
      7
    );
    expect(screen.getAllByText("8 minutes ago")).toHaveLength(11);
    expect(screen.queryByText("Coming soon")).not.toBeInTheDocument();
  });

  it("marks an unread notification as read", () => {
    render(<NotificationsPage />);
    const unread = screen.getByRole("button", { name: /Unread. New Order Received/ });
    fireEvent.click(unread);
    expect(
      screen.getByRole("button", { name: /^New Order Received/ })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Unread. New Order Received/ })
    ).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Notification marked as read."
    );
  });
});

describe("notification helpers", () => {
  it("counts the unread Figma rows", () => {
    expect(countUnreadNotifications(DEMO_NOTIFICATIONS)).toBe(3);
  });
});
