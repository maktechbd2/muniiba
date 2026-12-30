import type { ReactNode } from "react";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

// Optical sizing matches the tighter Fraunces headings in the Figma design.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces-optical",
  axes: ["SOFT", "WONK", "opsz"],
});

// Only this page uses Plus Jakarta Sans for labels and small text.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export default function ContactLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${fraunces.variable} ${jakarta.variable}`}>{children}</div>
  );
}
