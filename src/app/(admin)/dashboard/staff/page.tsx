import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Staff & Roles" };

export default function AdminStaffPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Staff &amp; RBAC</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Staff accounts and role permission assignments mount here.
      </p>
    </section>
  );
}
