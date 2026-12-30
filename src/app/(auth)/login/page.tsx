import type { Metadata } from "next";
import { LoginScreen } from "@/modules/auth";
import {
  DemoLoginScreen,
  isDemoLoginEnabled,
} from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to discover and shop pre-loved modest fashion.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return isDemoLoginEnabled(process.env.NEXT_PUBLIC_DEMO_LOGIN) ? (
    <DemoLoginScreen />
  ) : (
    <LoginScreen />
  );
}
