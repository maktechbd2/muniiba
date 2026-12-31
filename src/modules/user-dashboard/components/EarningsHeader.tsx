import { cn } from "@/shared/utils/cn";
import { DASHBOARD_RULES } from "../constants";
import { EARNINGS_COPY, EARNINGS_IDS } from "../earnings-constants";
import {
  EARNINGS_HEADING_CLASSES,
  EARNINGS_WITHDRAW_BUTTON_CLASSES,
  MANROPE_CLASSES,
} from "../earnings-styles";
import { ENTER_ANIMATION_CLASSES } from "../styles";

interface EarningsHeaderProps {
  readonly onWithdraw: () => void;
}

export function EarningsHeader({ onWithdraw }: EarningsHeaderProps) {
  return (
    <header
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      )}
    >
      <div className="flex min-w-0 flex-col gap-1.5 sm:gap-2">
        <h1
          id={EARNINGS_IDS.HEADING}
          tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
          className={EARNINGS_HEADING_CLASSES}
        >
          {EARNINGS_COPY.HEADING}
        </h1>
        <p
          className={cn(
            MANROPE_CLASSES,
            "text-[14px] leading-[normal] text-[#6f776f] sm:text-[16px]"
          )}
        >
          {EARNINGS_COPY.SUBTITLE}
        </p>
      </div>
      <button
        type="button"
        onClick={onWithdraw}
        className={EARNINGS_WITHDRAW_BUTTON_CLASSES}
      >
        {EARNINGS_COPY.WITHDRAW_CTA}
      </button>
    </header>
  );
}
