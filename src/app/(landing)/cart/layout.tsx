import type { ReactNode } from "react";
import { Inter, Public_Sans } from "next/font/google";

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-public-sans",
});

// The landing layout has no 600 weight, which the seller name needs.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
});

export default function CartLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${publicSans.variable} ${inter.variable}`}>{children}</div>
  );
}
