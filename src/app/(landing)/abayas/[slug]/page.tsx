import type { Metadata } from "next";
import { ABAYAS_CATALOG_PRODUCTS } from "@/modules/abayas/data";
import {
  ABAYA_DETAILS_SEO,
  AbayasDetailsPage,
  resolveAbayaDetailBySlug,
} from "@/modules/abayas-details";

interface AbayaDetailsRouteProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ABAYAS_CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: AbayaDetailsRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const product = resolveAbayaDetailBySlug(slug);

  return {
    title: `${product.title} ${ABAYA_DETAILS_SEO.TITLE_SUFFIX}`,
    description: ABAYA_DETAILS_SEO.DESCRIPTION,
  };
}

export default async function AbayaDetailsRoutePage({
  params,
}: AbayaDetailsRouteProps) {
  const { slug } = await params;
  const product = resolveAbayaDetailBySlug(slug);

  return <AbayasDetailsPage product={product} />;
}
