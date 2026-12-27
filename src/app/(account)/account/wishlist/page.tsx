import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishlist",
  robots: { index: false, follow: false },
};

export default function AccountWishlistPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Wishlist</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Saved favorite products mount here.
      </p>
    </section>
  );
}
