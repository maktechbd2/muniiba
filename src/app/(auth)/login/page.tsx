import type { Metadata } from "next";
import { LoginScreen } from "@/modules/auth";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to discover and shop pre-loved modest fashion.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginScreen />;
}
