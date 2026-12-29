import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/shared/utils/cn";

export interface FeesLinkProps {
  readonly href: string;
  readonly className: string;
  readonly children: ReactNode;
}

export function FeesLink({ href, className, children }: FeesLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-[8px] text-center text-[16px] leading-[1.5] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]",
        className
      )}
    >
      {children}
    </Link>
  );
}
