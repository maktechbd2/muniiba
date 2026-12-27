import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Orders",
  robots: { index: false, follow: false },
};

export default function AccountOrdersPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">My Orders</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Order history, tracking links, invoices, and returns mount here.
      </p>
    </section>
  );
}
