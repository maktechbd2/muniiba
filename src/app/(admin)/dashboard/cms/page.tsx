import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — CMS" };

export default function AdminCmsPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">CMS</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Homepage banners, static pages, and FAQ management mount here.
      </p>
    </section>
  );
}
