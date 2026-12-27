import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Analytics" };

export default function AdminAnalyticsPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Revenue, conversion rate, AOV, and sales reports mount here.
      </p>
    </section>
  );
}
