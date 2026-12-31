"use client";

import { useEarnings } from "../hooks/useEarnings";
import { CommissionDialog } from "./CommissionDialog";
import { EarningsHeader } from "./EarningsHeader";
import { EarningsStats } from "./EarningsStats";
import { PaymentHistory } from "./PaymentHistory";
import { RevenueChart } from "./RevenueChart";
import { WithdrawDialog } from "./WithdrawDialog";

export function EarningsPage() {
  const state = useEarnings();

  return (
    <div className="@container flex flex-col gap-5 sm:gap-8">
      <EarningsHeader onWithdraw={state.openWithdraw} />
      <EarningsStats
        balances={state.balances}
        onCommissionOpen={state.openCommission}
      />
      <p role="status" className="sr-only">
        {state.announcement}
      </p>
      {state.selected && (
        <RevenueChart
          period={state.period}
          points={state.points}
          selected={state.selected}
          monthIndex={state.monthIndex}
          peak={state.peak}
          onPeriodChange={state.selectPeriod}
          onMonthSelect={state.selectMonth}
        />
      )}
      <PaymentHistory
        result={state.result}
        viewKey={String(state.result.page)}
        onPrevious={state.goPrevious}
        onNext={state.goNext}
      />
      <CommissionDialog
        isOpen={state.isCommissionOpen}
        onOpenChange={state.handleCommissionOpenChange}
      />
      <WithdrawDialog
        isOpen={state.isWithdrawOpen}
        amount={state.amount}
        error={state.withdrawError}
        availableLabel={state.availableLabel}
        onAmountChange={state.changeAmount}
        onSubmit={state.submitWithdraw}
        onOpenChange={state.handleWithdrawOpenChange}
      />
    </div>
  );
}
