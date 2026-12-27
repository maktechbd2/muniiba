import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
};

export default function CartPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Shopping Cart</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Cart items, quantity controls, coupon input, and order summary mount here.
      </p>
    </section>
  );
}
