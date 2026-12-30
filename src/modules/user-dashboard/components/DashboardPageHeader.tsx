import { cn } from "@/shared/utils/cn";
import { DASHBOARD_RULES } from "../constants";
import {
  ENTER_ANIMATION_CLASSES,
  FRAUNCES_CLASSES,
  INTER_CLASSES,
} from "../styles";

interface DashboardPageHeaderProps {
  readonly headingId: string;
  readonly title: string;
  readonly subtitle: string;
}

export function DashboardPageHeader({
  headingId,
  title,
  subtitle,
}: DashboardPageHeaderProps) {
  return (
    <header className={ENTER_ANIMATION_CLASSES}>
      <h1
        id={headingId}
        tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
        className={cn(
          "outline-none text-[26px] text-[#121212] sm:text-[32px]",
          FRAUNCES_CLASSES
        )}
      >
        {title}
      </h1>
      <p
        className={cn(
          INTER_CLASSES,
          "flex flex-col justify-end pt-[7px] text-[14px] leading-[normal] text-[#6d6f78] sm:min-h-7 sm:text-[16px]"
        )}
      >
        {subtitle}
      </p>
    </header>
  );
}
