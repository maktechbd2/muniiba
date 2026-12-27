import type { Metadata } from "next";
import { SignUpScreen } from "@/modules/auth";
import { Breadcrumb } from "@/shared/ui";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create an account to discover and shop pre-loved modest fashion.",
  robots: { index: false, follow: false },
};

const REGISTER_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Create Account" },
] as const;

export default function RegisterPage() {
  return (
    <div className="flex w-full max-w-[440px] flex-col gap-3">
      <Breadcrumb items={REGISTER_BREADCRUMBS} />
      <SignUpScreen />
    </div>
  );
}
