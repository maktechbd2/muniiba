import type { Metadata } from "next";
import { Suspense } from "react";
import { publicEnv } from "@/core/config/env";
import { siteConfig } from "@/core/config/site";
import { Skeleton } from "@/shared/ui";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const readable = slug.replace(/-/g, " ");

  return {
    title: readable,
    description: `Buy ${readable} online at ${siteConfig.name}.`,
    alternates: {
      canonical: `${publicEnv.NEXT_PUBLIC_APP_URL}/products/${slug}`,
    },
  };
}

async function ProductDetailContent({ params }: ProductPageProps) {
  const { slug } = await params;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: slug.replace(/-/g, " "),
    url: `${publicEnv.NEXT_PUBLIC_APP_URL}/products/${slug}`,
    offers: {
      "@type": "Offer",
      priceCurrency: siteConfig.currency.code,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-semibold capitalize tracking-tight">
        {slug.replace(/-/g, " ")}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Product detail view, variant selector, stock status, and reviews mount here.
      </p>
    </section>
  );
}

export default function ProductDetailPage(props: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10">
          <Skeleton className="h-8 w-64" />
        </div>
      }
    >
      <ProductDetailContent {...props} />
    </Suspense>
  );
}
