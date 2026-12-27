import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse all products with filters and pagination.",
};

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">All Products</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Catalog listing, filters, and pagination mount here.
      </p>
    </section>
  );
}
