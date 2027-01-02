"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useStorefrontAccountLinks } from "@/modules/landing/hooks/useStorefrontAccountLinks";
import { cn } from "@/shared/utils/cn";
import { FEES_ROUTES } from "../constants";

export interface FeesLinkProps {
  readonly href: string;
  readonly className: string;
  readonly children: ReactNode;
}

export function FeesLink({ href, className, children }: FeesLinkProps) {
  const { sellHref } = useStorefrontAccountLinks();
  const resolvedHref = href === FEES_ROUTES.SELL ? sellHref : href;

  return (
    <Link
      href={resolvedHref}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-[8px] text-center text-[16px] leading-[1.5] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]",
        className
      )}
    >
      {children}
    </Link>
  );
}
