import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Products" };

export default function AdminProductsPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Product catalog, variants, pricing, and SEO management mount here.
      </p>
    </section>
  );
}
