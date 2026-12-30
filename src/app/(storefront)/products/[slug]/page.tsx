import { redirect } from "next/navigation";
import { ABAYAS_ROUTES } from "@/modules/abayas/constants";
import { resolveCatalogDetailSlug } from "@/modules/abayas-details/utils";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  redirect(
    `${ABAYAS_ROUTES.PRODUCT_PREFIX}${resolveCatalogDetailSlug(slug)}`
  );
}
