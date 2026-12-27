import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saved Addresses",
  robots: { index: false, follow: false },
};

export default function AccountAddressesPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Saved Addresses</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Shipping address book mounts here.
      </p>
    </section>
  );
}
