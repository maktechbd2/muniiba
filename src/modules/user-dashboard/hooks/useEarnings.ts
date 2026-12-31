"use client";

import { useCallback, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { EARNINGS_COPY, EARNINGS_RULES } from "../earnings-constants";
import {
  DEMO_BALANCES,
  DEMO_PAYMENTS,
  DEMO_PAYOUT,
  type EarningsPeriod,
} from "../earnings-data";
import { useEarningsStore } from "../earnings-store";
import {
  buildYearPoints,
  findChartPeak,
  formatEarningsMoney,
  getDefaultMonthIndex,
  paginatePayments,
  parseEarningsPeriod,
  parseWithdrawAmount,
  validateWithdraw,
} from "../earnings-utils";

const { FIRST_PAGE, PAGE_STEP } = EARNINGS_RULES;

function useEarningsView() {
  const [period, setPeriod] = useState<EarningsPeriod>("thisYear");
  const [monthIndex, setMonthIndex] = useState(getDefaultMonthIndex);
  const [page, setPage] = useState<number>(FIRST_PAGE);
  const withdrawals = useEarningsStore((state) => state.withdrawals);
  const payments = useMemo(
    () => [...withdrawals, ...DEMO_PAYMENTS],
    [withdrawals]
  );
  const result = paginatePayments(payments, page);
  const currentPage = result.page;
  const points = buildYearPoints(period);
  const selected =
    points[monthIndex] ?? points[getDefaultMonthIndex()] ?? points[0];

  const selectPeriod = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setPeriod(parseEarningsPeriod(event.target.value));
  }, []);

  const goPrevious = useCallback(
    () => setPage(currentPage - PAGE_STEP),
    [currentPage]
  );
  const goNext = useCallback(
    () => setPage(currentPage + PAGE_STEP),
    [currentPage]
  );

  return {
    period,
    monthIndex,
    selected,
    points,
    peak: findChartPeak(points),
    result,
    selectPeriod,
    selectMonth: setMonthIndex,
    goPrevious,
    goNext,
    resetPage: () => setPage(FIRST_PAGE),
  };
}

function useEarningsDialogs(resetPage: () => void) {
  const availableMinor = useEarningsStore((state) => state.availableMinor);
  const pendingMinor = useEarningsStore((state) => state.pendingMinor);
  const requestWithdraw = useEarningsStore((state) => state.requestWithdraw);
  const [isCommissionOpen, setCommissionOpen] = useState(false);
  const [isWithdrawOpen, setWithdrawOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [withdrawError, setWithdrawError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const openCommission = useCallback(() => setCommissionOpen(true), []);
  const closeCommission = useCallback(() => setCommissionOpen(false), []);
  const handleCommissionOpenChange = useCallback((isOpen: boolean) => {
    setCommissionOpen(isOpen);
  }, []);

  const openWithdraw = useCallback(() => {
    setAmount("");
    setWithdrawError(null);
    setWithdrawOpen(true);
  }, []);
  const closeWithdraw = useCallback(() => setWithdrawOpen(false), []);
  const handleWithdrawOpenChange = useCallback((isOpen: boolean) => {
    setWithdrawOpen(isOpen);
  }, []);

  const changeAmount = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
    setWithdrawError(null);
  }, []);

  const submitWithdraw = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const error = validateWithdraw(amount, availableMinor);
      if (error) {
        setWithdrawError(error);
        return;
      }
      const amountMinor = parseWithdrawAmount(amount);
      if (amountMinor === null) {
        return;
      }
      requestWithdraw({
        id: `withdraw-${Date.now()}`,
        dateIso: new Date().toISOString().slice(0, 10),
        type: DEMO_PAYOUT.type,
        accountType: DEMO_PAYOUT.accountType,
        accountNumber: DEMO_PAYOUT.accountNumber,
        amountMinor,
        status: DEMO_PAYOUT.status,
      });
      setAnnouncement(EARNINGS_COPY.WITHDRAW_SUCCESS);
      setWithdrawOpen(false);
      resetPage();
    },
    [amount, availableMinor, requestWithdraw, resetPage]
  );

  return {
    availableMinor,
    pendingMinor,
    isCommissionOpen,
    isWithdrawOpen,
    amount,
    withdrawError,
    announcement,
    openCommission,
    closeCommission,
    handleCommissionOpenChange,
    openWithdraw,
    closeWithdraw,
    handleWithdrawOpenChange,
    changeAmount,
    submitWithdraw,
  };
}

export function useEarnings() {
  const view = useEarningsView();
  const dialogs = useEarningsDialogs(view.resetPage);

  return {
    ...view,
    ...dialogs,
    balances: {
      ...DEMO_BALANCES,
      availableMinor: dialogs.availableMinor,
      pendingMinor: dialogs.pendingMinor,
    },
    availableLabel: formatEarningsMoney(dialogs.availableMinor),
  };
}
