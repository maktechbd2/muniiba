import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { chooseSelectOption } from "@/shared/ui/choose-select-option";
import { EarningsPage } from "../components/EarningsPage";
import { useEarningsStore } from "../earnings-store";
import {
  buildChartAxis,
  buildChartX,
  buildSmoothPath,
  buildYearPoints,
  paginatePayments,
  parseWithdrawAmount,
  validateWithdraw,
} from "../earnings-utils";
import { formatMoney } from "@/shared/utils/money";

function openCommission() {
  fireEvent.click(
    screen.getByRole("button", { name: /Commission Percentage/ })
  );
  return within(screen.getByRole("dialog"));
}

function submitWithdraw(amount: string) {
  fireEvent.click(screen.getByRole("button", { name: "Withdraw Funds" }));
  const dialog = within(screen.getByRole("dialog"));
  fireEvent.change(dialog.getByLabelText("Amount (USD)"), {
    target: { value: amount },
  });
  fireEvent.click(
    dialog.getByRole("button", { name: "Request Withdrawal" })
  );
  return dialog;
}

function availableBalance() {
  return screen.getByText("Available Balance").parentElement?.textContent;
}

beforeEach(() => useEarningsStore.getState().reset());

describe("EarningsPage", () => {
  it("shows balances and opens the commission details", () => {
    render(<EarningsPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Earnings" })
    ).toBeInTheDocument();
    expect(availableBalance()).toContain("$180.00");

    const dialog = openCommission();
    expect(
      dialog.getByRole("heading", { name: "Seller Commission & Fees" })
    ).toBeInTheDocument();
    expect(dialog.getByText("Introductory Sellers:")).toBeInTheDocument();
    fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows a tooltip when a chart month is selected", () => {
    render(<EarningsPage />);
    fireEvent.focus(screen.getByRole("button", { name: /^May 2026:/ }));
    expect(screen.getAllByText("Revenue").length).toBeGreaterThan(0);
    expect(screen.getAllByText("$5900.00").length).toBeGreaterThan(0);
  });

  it("switches the chart year", () => {
    render(<EarningsPage />);
    chooseSelectOption("Chart period", "Last year");
    expect(
      screen.getByRole("button", { name: /^May 2025:/ })
    ).toBeInTheDocument();
  });

  it("pages through payment history", () => {
    render(<EarningsPage />);
    expect(screen.getByText("Showing 1 to 6 of 8 results")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Showing 7 to 8 of 8 results")).toBeInTheDocument();
  });

  it("rejects a withdrawal above the balance", () => {
    render(<EarningsPage />);
    const dialog = submitWithdraw("500");
    expect(dialog.getByRole("alert")).toHaveTextContent(
      "Amount cannot exceed your available balance."
    );
    expect(useEarningsStore.getState().withdrawals).toHaveLength(0);
  });

  it("records a valid withdrawal", () => {
    render(<EarningsPage />);
    submitWithdraw("50");
    expect(availableBalance()).toContain("$130.00");
    expect(screen.getByText("Pending Withdraw").parentElement).toHaveTextContent(
      "$1,057.50"
    );
    expect(screen.getByText("(406) 555-0199")).toBeInTheDocument();
  });
});

describe("earnings utils", () => {
  it("builds chart geometry", () => {
    const points = buildYearPoints("thisYear");
    expect(points).toHaveLength(12);
    expect(points[4]).toMatchObject({ revenue: 590000, commission: 560000 });
    expect(buildSmoothPath([{ x: 0, y: 10 }, { x: 10, y: 20 }])).toMatch(
      /^M0,10/
    );
    expect(buildChartX(0, 12)).toBeLessThan(buildChartX(11, 12));
    expect(buildChartAxis(950000).ticks.at(-1)).toBe(1000000);
  });

  it("paginates and validates withdrawals", () => {
    expect(paginatePayments([], 3).page).toBe(1);
    expect(parseWithdrawAmount("12.345")).toBeNull();
    expect(parseWithdrawAmount("0")).toBeNull();
    expect(parseWithdrawAmount("12.5")).toBe(1250);
    expect(validateWithdraw("10", 18000)).toBeNull();
    expect(validateWithdraw("0", 18000)).toBeTruthy();
    expect(formatMoney(1250, { currency: "USD", showDecimals: true })).toBe(
      "$12.50"
    );
  });
});
