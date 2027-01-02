import type { Metadata } from "next";
import { SignUpScreen } from "@/modules/auth";
import { SIGN_UP_ROUTES } from "@/modules/auth/sign-up-constants";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create an account to discover and shop pre-loved modest fashion.",
  robots: { index: false, follow: false },
};

const SELL_INTENT = "sell";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string | string[] }>;
}) {
  const { intent } = await searchParams;
  const redirectAfterSignUp =
    intent === SELL_INTENT
      ? SIGN_UP_ROUTES.AFTER_SELL_SIGN_UP
      : SIGN_UP_ROUTES.AFTER_SIGN_UP;

  return <SignUpScreen redirectAfterSignUp={redirectAfterSignUp} />;
}
