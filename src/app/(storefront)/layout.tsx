import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/core/config/site";

export default function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            {siteConfig.name}
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/products" className="hover:text-foreground/80">
              Products
            </Link>
            <Link href="/track-order" className="hover:text-foreground/80">
              Track Order
            </Link>
            <Link href="/cart" className="hover:text-foreground/80">
              Cart
            </Link>
            <Link href="/account" className="hover:text-foreground/80">
              Account
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        &copy; {siteConfig.name}. All rights reserved.
      </footer>
    </div>
  );
}
