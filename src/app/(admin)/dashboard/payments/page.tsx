import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Payments" };

export default function AdminPaymentsPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Payments</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Stripe sessions, webhook reconciliation, disputes, and refunds mount here.
      </p>
    </section>
  );
}
