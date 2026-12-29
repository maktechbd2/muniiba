import type { ReactNode } from "react";
import { Playfair_Display } from "next/font/google";

// Only this page's card titles use Playfair Display.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-playfair",
});

export default function BuyerProtectionLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className={playfair.variable}>{children}</div>;
}
