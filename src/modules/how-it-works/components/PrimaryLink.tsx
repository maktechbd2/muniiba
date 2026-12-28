import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/shared/utils/cn";

export interface PrimaryLinkProps {
  readonly href: string;
  readonly className: string;
  readonly children: ReactNode;
}

export function PrimaryLink({ href, className, children }: PrimaryLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center bg-[#5e7563] text-center text-[16px] font-medium leading-[1.5] whitespace-nowrap text-white transition-colors duration-200 hover:bg-[#4e6353] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]",
        className
      )}
    >
      {children}
    </Link>
  );
}
