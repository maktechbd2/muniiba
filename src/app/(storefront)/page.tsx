import Link from "next/link";
import { siteConfig } from "@/core/config/site";
import { Button } from "@/shared/ui";

export default function StorefrontHomePage() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <h1 className="text-4xl font-bold tracking-tight">{siteConfig.name}</h1>
      <p className="max-w-xl text-base text-muted-foreground">
        {siteConfig.description}
      </p>
      <div className="flex items-center gap-3">
        <Button asChild size="lg">
          <Link href="/products">Shop Catalog</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/track-order">Track Order</Link>
        </Button>
      </div>
    </section>
  );
}
