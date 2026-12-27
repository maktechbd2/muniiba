import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/shared/ui";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: slug.replace(/-/g, " "),
  };
}

async function CategoryContent({ params }: CategoryPageProps) {
  const { slug } = await params;
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-2xl font-semibold capitalize tracking-tight">
        Category: {slug.replace(/-/g, " ")}
      </h1>
    </section>
  );
}

export default function CategoryPage(props: CategoryPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10">
          <Skeleton className="h-8 w-48" />
        </div>
      }
    >
      <CategoryContent {...props} />
    </Suspense>
  );
}
