import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Customers" };

export default function AdminCustomersPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Customer CRM, order history, and lifetime value mount here.
      </p>
    </section>
  );
}
