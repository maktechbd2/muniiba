import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div>
      <h1 className="text-xl font-semibold">Sign in to Muniiba</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Login form mounts here.
      </p>
    </div>
  );
}
