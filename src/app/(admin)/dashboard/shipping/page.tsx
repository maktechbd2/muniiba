import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Shipping" };

export default function AdminShippingPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Shipping</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Delivery zones, courier rates, and COD rules mount here.
      </p>
    </section>
  );
}
