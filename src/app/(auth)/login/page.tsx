import type { Metadata } from "next";
import { LoginScreen } from "@/modules/auth";
import { Breadcrumb } from "@/shared/ui";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to discover and shop pre-loved modest fashion.",
  robots: { index: false, follow: false },
};

const LOGIN_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Log In" },
] as const;

export default function LoginPage() {
  return (
    <div className="flex w-full max-w-[440px] flex-col gap-3">
      <Breadcrumb items={LOGIN_BREADCRUMBS} />
      <LoginScreen />
    </div>
  );
}
