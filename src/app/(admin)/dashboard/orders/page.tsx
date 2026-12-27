import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Orders" };

export default function AdminOrdersPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Order state machine transitions, fulfillment, invoices, and returns mount here.
      </p>
    </section>
  );
}
