import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify OTP",
  robots: { index: false, follow: false },
};

export default function OtpPage() {
  return (
    <div>
      <h1 className="text-xl font-semibold">Verify OTP</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Phone/email OTP verification form mounts here.
      </p>
    </div>
  );
}
