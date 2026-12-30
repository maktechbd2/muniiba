import { Suspense } from "react";
import { redirect } from "next/navigation";
import { ABAYAS_ROUTES } from "@/modules/abayas/constants";
import { resolveCatalogDetailSlug } from "@/modules/abayas-details/utils";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

async function ProductDetailRedirect({
  params,
}: ProductPageProps): Promise<never> {
  const { slug } = await params;
  redirect(
    `${ABAYAS_ROUTES.PRODUCT_PREFIX}${resolveCatalogDetailSlug(slug)}`
  );
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={null}>
      <ProductDetailRedirect params={params} />
    </Suspense>
  );
}
