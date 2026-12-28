import type { ReactNode } from "react";
import { Inter } from "next/font/google";

// The landing layout has no 500 weight, which the stats card needs.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-inter",
});

export default function AboutLayout({ children }: { children: ReactNode }) {
  return <div className={inter.variable}>{children}</div>;
}
