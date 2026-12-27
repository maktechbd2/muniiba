import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Inventory" };

export default function AdminInventoryPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Inventory</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        SKU stock levels, reservations, and low-stock alerts mount here.
      </p>
    </section>
  );
}
