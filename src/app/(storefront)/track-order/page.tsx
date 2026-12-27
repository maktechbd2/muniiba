import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track Order",
};

export default function TrackOrderPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Track Your Order</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Enter your order number and phone number to view live delivery updates.
      </p>
    </section>
  );
}
