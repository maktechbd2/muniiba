"use client";

import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";
import { useStorefrontAccountLinks } from "../hooks/useStorefrontAccountLinks";

export interface StorefrontSellLinkProps {
  readonly className: string;
  readonly children: ReactNode;
  readonly onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export function StorefrontSellLink({
  className,
  children,
  onClick,
}: StorefrontSellLinkProps) {
  const { sellHref } = useStorefrontAccountLinks();

  return (
    <Link href={sellHref} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
