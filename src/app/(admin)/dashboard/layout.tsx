import Link from "next/link";
import type { ReactNode } from "react";

const ADMIN_NAV = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/products", label: "Products" },
  { href: "/dashboard/orders", label: "Orders" },
  { href: "/dashboard/inventory", label: "Inventory" },
  { href: "/dashboard/customers", label: "Customers" },
  { href: "/dashboard/coupons", label: "Coupons" },
  { href: "/dashboard/shipping", label: "Shipping" },
  { href: "/dashboard/payments", label: "Payments" },
  { href: "/dashboard/cms", label: "CMS" },
  { href: "/dashboard/staff", label: "Staff & Roles" },
  { href: "/dashboard/analytics", label: "Analytics" },
] as const;

export default function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[240px_1fr]">
      <aside className="flex flex-col gap-1 border-r border-border bg-muted/20 p-4">
        <div className="mb-4 px-3 text-sm font-semibold tracking-tight">
          Muniiba Admin
        </div>
        {ADMIN_NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-md px-3 py-2 text-sm hover:bg-muted"
          >
            {item.label}
          </Link>
        ))}
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}
