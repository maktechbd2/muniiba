import type { ReactNode } from "react";
import { Fraunces, Manrope } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
});

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main
      className={`${fraunces.variable} ${manrope.variable} flex min-h-screen w-full items-center justify-center bg-white px-4 py-8 font-[family-name:var(--font-manrope)] sm:px-6`}
    >
      {children}
    </main>
  );
}
