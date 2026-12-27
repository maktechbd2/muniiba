import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Coupons" };

export default function AdminCouponsPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Coupons &amp; Promotions</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Coupons, flash sales, and tier discounts mount here.
      </p>
    </section>
  );
}
