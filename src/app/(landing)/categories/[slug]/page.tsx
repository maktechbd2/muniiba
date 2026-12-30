import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CategoryCatalogPage } from "@/modules/landing/components/CategoryCatalogPage";
import { LANDING_ROUTES } from "@/modules/landing/constants";
import {
  CATEGORY_PAGES,
  resolveCategoryPage,
} from "@/modules/landing/data";

interface CategoryRouteProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATEGORY_PAGES.filter((category) => category.slug !== "abayas").map(
    (category) => ({ slug: category.slug })
  );
}

export async function generateMetadata({
  params,
}: CategoryRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const category = resolveCategoryPage(slug);

  if (!category || category.slug === "abayas") {
    return {
      title: "Category | Labiso",
    };
  }

  return {
    title: `${category.label} | Labiso`,
    description: `Shop new and pre-loved ${category.label.toLowerCase()} on Labiso.`,
  };
}

export default async function CategoryRoutePage({
  params,
}: CategoryRouteProps) {
  const { slug } = await params;

  if (slug === "abayas") {
    redirect(LANDING_ROUTES.ABAYAS);
  }

  const category = resolveCategoryPage(slug);
  if (!category) {
    notFound();
  }

  return <CategoryCatalogPage key={category.slug} category={category} />;
}
