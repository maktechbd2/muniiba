import type { Metadata } from "next";
import { SignUpScreen } from "@/modules/auth";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create an account to discover and shop pre-loved modest fashion.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return <SignUpScreen />;
}
