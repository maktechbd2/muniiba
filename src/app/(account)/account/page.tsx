import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Account",
  robots: { index: false, follow: false },
};

export default function AccountOverviewPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Account Overview</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Customer profile summary and recent orders mount here.
      </p>
    </section>
  );
}
