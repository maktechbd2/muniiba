import type { ReactNode } from "react";
import { Fraunces } from "next/font/google";

// Optical sizing matches the tighter Fraunces headings in the Figma design.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces-optical",
  axes: ["SOFT", "WONK", "opsz"],
});

export default function FaqLayout({ children }: { children: ReactNode }) {
  return <div className={fraunces.variable}>{children}</div>;
}
