import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";

export interface SectionHeaderProps {
  readonly headingId: string;
  readonly heading: ReactNode;
  readonly intro: string;
  readonly badge?: ReactNode;
  readonly className?: string;
  readonly headingClassName: string;
}

export function SectionHeader({
  headingId,
  heading,
  intro,
  badge,
  className,
  headingClassName,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col items-start gap-[15px]", className)}>
      {badge}
      <h2
        id={headingId}
        className={cn(
          "font-[family-name:var(--font-fraunces)] text-[30px] font-semibold leading-[1.23] tracking-[-0.017em] sm:text-[38px] xl:text-[44px] 2xl:text-[48px]",
          headingClassName
        )}
        style={FRAUNCES_VARIATION_STYLE}
      >
        {heading}
      </h2>
      <p className="max-w-[760px] text-[16px] leading-[1.6] text-[#434844] sm:text-[18px] xl:text-[20px]">
        {intro}
      </p>
    </div>
  );
}
